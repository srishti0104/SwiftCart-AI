'use strict';

/**
 * seedProducts.js
 *
 * Seeds MongoDB with the 1 000-product catalogue from products.js.
 * Safe to run multiple times — uses upsert on legacyId.
 *
 * Usage:
 *   node src/scripts/seedProducts.js
 *   node src/scripts/seedProducts.js --wipe    (drops collection first)
 */

require('dotenv').config();

const mongoose   = require('mongoose');
const Product    = require('../models/Product');
const rawProducts = require('../../products');   // legacy flat array

const WIPE = process.argv.includes('--wipe');

async function seed() {
    const uri = process.env.MONGO_URI;
    if (!uri) {
        console.error('❌  MONGO_URI not set in .env');
        process.exit(1);
    }

    console.log('🔌  Connecting to MongoDB…');
    await mongoose.connect(uri);
    console.log('✅  Connected:', mongoose.connection.host);

    if (WIPE) {
        await Product.deleteMany({});
        console.log('🗑️   Existing products wiped.');
    }

    // Build bulk upsert operations — legacyId is the stable identifier
    const operations = rawProducts.map((p) => ({
        updateOne: {
            filter: { legacyId: p.id },
            update: {
                $setOnInsert: { legacyId: p.id },   // only set on first insert
                $set: {
                    name:  p.name,
                    price: p.price,
                    stock: p.stock,
                    tags:  p.tags  || '',
                    image: p.image || '',
                },
            },
            upsert: true,
        },
    }));

    console.log(`📦  Upserting ${operations.length} products…`);
    const result = await Product.bulkWrite(operations, { ordered: false });

    console.log(`✅  Seed complete:`);
    console.log(`    Inserted : ${result.upsertedCount}`);
    console.log(`    Modified : ${result.modifiedCount}`);
    console.log(`    Matched  : ${result.matchedCount}`);

    await mongoose.disconnect();
    console.log('🔌  Disconnected. Seed finished.');
}

seed().catch((err) => {
    console.error('❌  Seed failed:', err.message);
    mongoose.disconnect().finally(() => process.exit(1));
});
