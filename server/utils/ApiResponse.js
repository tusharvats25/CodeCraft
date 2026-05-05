/**
 * Standardised API response helper.
 * All controllers should use res.success() / res.fail() via this class,
 * or just res.status(n).json(ApiResponse.ok(data)).
 */
class ApiResponse {
  static ok(data = null, message = 'Success') {
    return { success: true, message, data }
  }

  static created(data = null, message = 'Created successfully') {
    return { success: true, message, data }
  }

  static paginated(data, pagination) {
    return {
      success: true,
      data,
      pagination,
    }
  }
}

module.exports = ApiResponse
