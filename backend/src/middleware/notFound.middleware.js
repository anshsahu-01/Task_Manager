import { AppError } from './error.middleware.js';

export const notFound = (_req, _res, next) => {
  next(new AppError('Route not found', 404));
};
