const mongoose = require('mongoose')
const logger   = require('../utils/logger')

const connectDB = async () => {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables')
  }

  try {
    const conn = await mongoose.connect(uri, {
      // Mongoose 7+ uses these by default, kept for explicitness
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    })

    logger.info(`✅ MongoDB connected: ${conn.connection.host}`)

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close()
      logger.info('MongoDB connection closed due to app termination')
      process.exit(0)
    })
  } catch (err) {
    logger.error(`MongoDB connection failed: ${err.message}`)
    throw err
  }
}

module.exports = connectDB
