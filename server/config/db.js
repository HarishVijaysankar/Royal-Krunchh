const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
    if (!mongoUri) {
      console.error('[MongoDB] MONGODB_URI is not set; API will run without a database.');
      return null;
    }
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`[MongoDB] Connected: ${conn.connection.host}/${conn.connection.name}`);

    mongoose.connection.on('error', (err) => {
      console.error(`[MongoDB] Runtime connection error: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('[MongoDB] Disconnected from database');
    });

    // Graceful shutdown handling
    process.on('SIGINT', async () => {
      try {
        await mongoose.connection.close();
        console.log('[MongoDB] Connection closed through app termination (SIGINT)');
        process.exit(0);
      } catch (err) {
        console.error('[MongoDB] Error during disconnection:', err);
        process.exit(1);
      }
    });

    process.on('SIGTERM', async () => {
      try {
        await mongoose.connection.close();
        console.log('[MongoDB] Connection closed through app termination (SIGTERM)');
        process.exit(0);
      } catch (err) {
        console.error('[MongoDB] Error during disconnection:', err);
        process.exit(1);
      }
    });

    return conn;
  } catch (error) {
    // Keep the process up so /api/health can report the database problem
    // instead of the whole service crash-looping silently.
    console.error(`[MongoDB] Connection Failed: ${error.message}`);
    return null;
  }
};

module.exports = connectDB;
