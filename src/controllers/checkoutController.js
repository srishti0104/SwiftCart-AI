'use strict';

/**
 * checkoutController.js
 *
 * ACID-compliant checkout using Mongoose Sessions + MongoDB Transactions.
 *
 * What the transaction guarantees:
 *  - Atomicity   : every stock decrement AND the Order insert happen together
 *                  or not at all.
 *  - Consistency : the Product.decrementStock static rejects the write when
 *                  stock < requested qty, keeping stock ≥ 0 at all times.
 *  - Isolation   : the session runs at snapshot isolation; concurrent checkouts
 *                  for the same product see the committed stock value.
 *  - Durability  : MongoDB writes to the oplog before acknowledging — the
 *                  session commit waits for that acknowledgement.
 *
 * Prerequisites:
 *  - MongoDB must be running as a replica set (even a 1-node replica set).
 *    Transactions are not supported on standalone mongod.
 *  - A standalone dev replica set can be initialised with:
 *      mongod --replSet rs0  →  mongosh --eval "rs.initiate()"
 */

const mongoose = require('mongoose');
const Product  = require('../models/Product');
const Order    = require('../models/Order');

// ─── POST /api/orders/checkout ────────────────────────────────────────────────
/**
 * Request body:
 * {
 *   cart: [{ productId: "<ObjectId>", quantity: <number> }],
 *   shippingAddress: { street, city, state, pincode, country },  // optional
 *   paymentMethod:   "cod" | "upi" | "card" | "netbanking" | "wallet",
 *   idempotencyKey:  "<uuid>"   // optional but strongly recommended
 * }
 *
 * The authenticated user's _id is injected by the protect middleware as
 * req.user._id.
 */
async function checkout(req, res) {
    const { cart, shippingAddress, paymentMethod = 'cod', idempotencyKey } = req.body;

    // ── 1. Basic input validation (outside the transaction — cheap & fast) ──
    if (!Array.isArray(cart) || cart.length === 0) {
        return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    for (const item of cart) {
        if (!item.productId || !mongoose.isValidObjectId(item.productId)) {
            return res.status(400).json({
                success: false,
                message: `Invalid productId: ${item.productId}`,
            });
        }
        const qty = Number(item.quantity);
        if (!Number.isInteger(qty) || qty < 1) {
            return res.status(400).json({
                success: false,
                message: `Invalid quantity for product ${item.productId}`,
            });
        }
    }

    // ── 2. Idempotency guard — reject duplicate submission ──────────────────
    if (idempotencyKey) {
        const existing = await Order.findOne({ idempotencyKey }).lean();
        if (existing) {
            return res.status(409).json({
                success: false,
                message: 'Duplicate request — this order was already processed',
                orderId: existing._id,
            });
        }
    }

    // ── 3. Start a Mongoose session and open the transaction ─────────────────
    const session = await mongoose.startSession();
    session.startTransaction({
        readConcern:  { level: 'snapshot' },
        writeConcern: { w: 'majority' },
    });

    try {
        // ── 4. Fetch all products in one round-trip (inside the transaction) ─
        const productIds = cart.map((i) => i.productId);
        const products   = await Product.find(
            { _id: { $in: productIds }, isActive: true },
            null,
            { session }
        ).lean();

        // Build a quick lookup map
        const productMap = new Map(products.map((p) => [p._id.toString(), p]));

        // Verify every requested product exists and is active
        for (const item of cart) {
            if (!productMap.has(item.productId.toString())) {
                throw new Error(
                    `Product ${item.productId} not found or is no longer available`
                );
            }
        }

        // ── 5. Decrement stock for each item atomically ──────────────────────
        //       Product.decrementStock throws when stock < qty, which aborts
        //       this loop and falls into the catch block → rollback.
        const orderItems = [];

        for (const item of cart) {
            const qty     = Number(item.quantity);
            const updated = await Product.decrementStock(item.productId, qty, session);

            const snapshot = productMap.get(item.productId.toString());
            orderItems.push({
                product:  updated._id,
                name:     snapshot.name,
                price:    snapshot.price,
                quantity: qty,
                subtotal: snapshot.price * qty,
            });
        }

        // ── 6. Create the Order document inside the same transaction ─────────
        const [order] = await Order.create(
            [
                {
                    user:            req.user._id,
                    items:           orderItems,
                    shippingAddress: shippingAddress || req.user.address || {},
                    paymentMethod,
                    paymentStatus:   paymentMethod === 'cod' ? 'pending' : 'paid',
                    status:          'confirmed',
                    idempotencyKey:  idempotencyKey || undefined,
                    // totalAmount is computed by the pre-validate hook on the model
                },
            ],
            { session }
        );

        // ── 7. Commit — makes all writes durable and visible to other readers ─
        await session.commitTransaction();
        session.endSession();

        // ── 8. Respond with the created order ────────────────────────────────
        return res.status(201).json({
            success:    true,
            message:    'Order placed successfully',
            orderId:    order._id,
            totalAmount: order.totalAmount,
            status:     order.status,
            items:      order.items,
        });

    } catch (err) {
        // ── 9. Rollback on ANY error — nothing is persisted ──────────────────
        await session.abortTransaction();
        session.endSession();

        console.error('❌  Checkout transaction rolled back:', err.message);

        // Distinguish "known" domain errors from unexpected ones
        const isStockError   = err.message.includes('Insufficient stock');
        const isNotFound     = err.message.includes('not found');
        const isDuplicateKey = err.code === 11000; // MongoDB duplicate key

        if (isStockError || isNotFound) {
            return res.status(409).json({ success: false, message: err.message });
        }
        if (isDuplicateKey) {
            return res.status(409).json({
                success: false,
                message: 'Duplicate order — please refresh and try again',
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Checkout failed due to an internal error. No charges were made.',
        });
    }
}

module.exports = { checkout };
