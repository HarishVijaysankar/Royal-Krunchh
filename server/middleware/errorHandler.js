const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  console.error(`[Error] ${req.method} ${req.originalUrl}:`, err);

  // Mongoose Bad ObjectId (CastError)
  if (err.name === 'CastError') {
    const message = `Resource not found with id: ${err.value}`;
    return res.status(404).json({
      success: false,
      message,
      errors: [message],
    });
  }

  // Mongoose Duplicate Key Error (E11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    const message = `Duplicate value entered for ${field}. Please use another value.`;
    return res.status(400).json({
      success: false,
      message,
      errors: [message],
    });
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((val) => val.message);
    const message = 'Validation failed: ' + errors.join(', ');
    return res.status(400).json({
      success: false,
      message,
      errors,
    });
  }

  // JsonWebTokenError
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid token, authorization denied',
      errors: ['Invalid token'],
    });
  }

  // TokenExpiredError
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token has expired, please log in again',
      errors: ['Token expired'],
    });
  }

  // Default server error (do not leak internals in production)
  const status = error.statusCode || 500;
  const message =
    status < 500 || process.env.NODE_ENV !== 'production'
      ? error.message || 'Internal Server Error'
      : 'Internal Server Error';
  res.status(status).json({ success: false, message, errors: [message] });
};

module.exports = errorHandler;
