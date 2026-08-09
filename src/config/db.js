'use strict';

const mongoose = require('mongoose');

const MAX_RETRIES = 5;
const RETRY_DELAY_MS = 3000;

/**
 * Connects to MongoDB with exponential-backoff retry logic.
 * Mongoose 6+ uses a connection pool by default, so this single
 * call is all that's needed — no manual pooling required.
 */
async function connectDB() {
    const uri = process.env.MONGO_URI;

    if (!uri) {
        console.error('❌  MONGO_URI is not defined in .env');
        process.exit(1);
    }

    // Mongoose connection event listeners (fire once, persist for lifetime)
    mongoose.connection.on('connected', () =>
        console.log('✅  MongoDB connected:', mongoose.connection.host)
    );
    mongoose.connection.on('disconnected', () =>
        console.warn('⚠️   MongoDB disconnected — will auto-reconnect')
    );
    mongoose.connection.on('error', (err) =>
        console.error('❌  MongoDB connection error:', err.message)
    );

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            await mongoose.connect(uri, {
                // Recommended for replica-set / transaction support
                // (Mongoose 7+ no longer needs useNewUrlParser / useUnifiedTopology)
            });
            return; // success — exit retry loop
        } catch (err) {
            console.error(
                `⚠️   MongoDB connect attempt ${attempt}/${MAX_RETRIES} failed: ${err.message}`
            );
            if (attempt === MAX_RETRIES) {
                console.error('❌  All MongoDB connection attempts exhausted. Exiting.');
                process.exit(1);
            }
            const delay = RETRY_DELAY_MS * attempt; // simple linear back-off
            console.log(`🔄  Retrying in ${delay / 1000}s…`);
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
    }
}

module.exports = connectDB;
