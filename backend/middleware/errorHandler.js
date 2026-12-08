import logger from "../utils/logger.js";

// 404 handler for unknown routes
export const notFound = (req, res, next) => {
  const error = new Error(`Route not found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

// Global error-handling middleware
export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";

  // Handle Multer file size limit error (> 5 MB)
  if (err.code === "LIMIT_FILE_SIZE") {
    statusCode = 400;
    message = "File size must be 5 MB or less";
  }

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
  }

  // Handle invalid MongoDB ObjectId
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  }

  // Handle duplicate key error (e.g. unique email)
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue || {})[0] || "Field";
    message = `${field} already exists`;
  }

  logger.error(`${statusCode} - ${message} (${req.method} ${req.originalUrl})`);

  res.status(statusCode).json({
    success: false,
    message,
  });
};
