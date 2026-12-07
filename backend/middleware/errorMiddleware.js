/**
 * Handles requests to undefined API routes.
 */
export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

/**
 * Centralized Express error handler.
 * Maps Mongoose, MongoDB, and operational errors into safe, user-friendly JSON responses.
 */
export const errorHandler = (err, req, res, _next) => {
  let statusCode = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
  let message = err.message || 'An unexpected server error occurred.';
  let fieldErrors = err.fieldErrors || undefined;

  // Invalid MongoDB ObjectId
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 400;
    message = 'Invalid student ID format.';
  }

  // Mongoose schema validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    fieldErrors = Object.entries(err.errors).reduce((acc, [field, detail]) => {
      acc[field] = detail.message;
      return acc;
    }, {});
    message = Object.values(fieldErrors)[0] || 'Validation failed. Please check your input.';
  }

  // MongoDB duplicate key error (e.g. duplicate email or studentId)
  if (err.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(err.keyPattern || err.keyValue || {})[0];
    if (duplicateField === 'email') {
      message = 'A student with this email address already exists.';
      fieldErrors = { email: message };
    } else if (duplicateField === 'studentId') {
      message = 'A student with this Student ID already exists.';
      fieldErrors = { studentId: message };
    } else {
      message = 'A student record with duplicate unique details already exists.';
    }
  }

  // MongoDB connection / network unavailability
  if (
    err.name === 'MongooseServerSelectionError' ||
    err.name === 'MongoNetworkError' ||
    err.name === 'MongoNotConnectedError'
  ) {
    statusCode = 503;
    message = 'Database service is currently unavailable. Please try again later.';
  }

  // Avoid exposing raw internal 500 error details to clients
  if (statusCode === 500 && !err.isOperational) {
    console.error('Unhandled Server Error:', err);
    message = 'Internal server error. Please try again later.';
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(fieldErrors ? { errors: fieldErrors } : {}),
  });
};
