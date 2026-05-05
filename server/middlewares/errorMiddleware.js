const logger = require('../utils/logger')

/**
 * Centralized error handling middleware.
 * Must be the LAST middleware registered in index.js.
 */
const errorMiddleware = (err, req, res, next) => {
  // Default values
  let statusCode = err.statusCode || 500
  let message    = err.message    || 'Internal Server Error'

  // ─── Mongoose validation error ───────────────────────────────────────────
  if (err.name === 'ValidationError') {
    statusCode = 400
    const fields = Object.values(err.errors).map(e => e.message)
    message = fields.join('. ')
  }

  // ─── Mongoose duplicate key ──────────────────────────────────────────────
  if (err.code === 11000) {
    statusCode = 409
    const field = Object.keys(err.keyValue)[0]
    message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`
  }

  // ─── Mongoose CastError (invalid ObjectId) ───────────────────────────────
  if (err.name === 'CastError') {
    statusCode = 400
    message = `Invalid ${err.path}: ${err.value}`
  }

  // ─── JWT errors ──────────────────────────────────────────────────────────
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401
    message = 'Invalid token. Please log in again.'
  }
  if (err.name === 'TokenExpiredError') {
    statusCode = 401
    message = 'Token expired. Please log in again.'
  }

  // ─── Log the error (suppress stack in test env) ──────────────────────────
  if (process.env.NODE_ENV !== 'test') {
    if (statusCode >= 500) {
      logger.error(err.stack || err.message)
    } else {
      logger.warn(`${statusCode} - ${message} - ${req.originalUrl} - ${req.method} - ${req.ip}`)
    }
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Only expose stack trace in development
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}

module.exports = errorMiddleware
