/**
 * Custom error class for throwing structured HTTP errors
 * throughout the application.
 *
 * Usage:
 *   throw new ApiError(404, 'Problem not found')
 *   throw new ApiError(400, 'Email already in use')
 */
class ApiError extends Error {
  constructor(statusCode, message, errors = []) {
    super(message)
    this.statusCode = statusCode
    this.errors = errors
    this.isOperational = true  // Distinguishes expected errors from bugs
    Error.captureStackTrace(this, this.constructor)
  }

  static badRequest(msg)    { return new ApiError(400, msg) }
  static unauthorized(msg)  { return new ApiError(401, msg || 'Unauthorized') }
  static forbidden(msg)     { return new ApiError(403, msg || 'Forbidden') }
  static notFound(msg)      { return new ApiError(404, msg || 'Not found') }
  static conflict(msg)      { return new ApiError(409, msg) }
  static internal(msg)      { return new ApiError(500, msg || 'Internal server error') }
}

module.exports = ApiError
