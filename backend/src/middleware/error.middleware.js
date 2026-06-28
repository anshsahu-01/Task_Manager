export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const handleCastError = () => new AppError('Invalid task id', 400);

const handleDuplicateKeyError = () => new AppError('Task already exists', 409);

const handleValidationError = (error) => {
  const message = Object.values(error.errors)
    .map((entry) => entry.message)
    .join('. ');

  return new AppError(message, 400);
};

export const errorHandler = (error, _req, res, _next) => {
  let processedError = error;

  if (error.name === 'CastError') {
    processedError = handleCastError();
  }

  if (error.code === 11000) {
    processedError = handleDuplicateKeyError();
  }

  if (error.name === 'ValidationError') {
    processedError = handleValidationError(error);
  }

  const statusCode = processedError.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: processedError.message || 'Internal server error',
  });
};
