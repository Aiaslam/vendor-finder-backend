import { Request, Response, NextFunction } from 'express';
import { isErrorWithMessage } from '../utils/errorUtl/errorutls';

interface ErrorResponse {
  success: false;
  error: {
    message: string;
    code?: string;
    details?: any;
  };
}

export const errorHandler = (
  err: Error | unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error caught by global error handler:', err);

  // Handle known error types
  if (isErrorWithMessage(err)) {
    const statusCode = (err as any).statusCode || 400;
    const response: ErrorResponse = {
      success: false,
      error: {
        message: err.message,
        code: (err as any).code || 'ERROR',
      },
    };

    // Add details in development
    if (process.env.NODE_ENV === 'development') {
      response.error.details = err;
    }

    res.status(statusCode).json(response);
    return;
  }

  // Handle Mongoose validation errors
  if (err && typeof err === 'object' && 'name' in err) {
    if ((err as any).name === 'ValidationError') {
      const mongooseError = err as any;
      const errors = Object.values(mongooseError.errors || {}).map((e: any) => e.message);
      res.status(400).json({
        success: false,
        error: {
          message: 'Validation error',
          code: 'VALIDATION_ERROR',
          details: errors,
        },
      });
      return;
    }

    // Handle Mongoose cast errors
    if ((err as any).name === 'CastError') {
      res.status(400).json({
        success: false,
        error: {
          message: 'Invalid ID format',
          code: 'INVALID_ID',
        },
      });
      return;
    }
  }

  // Handle unknown errors
  res.status(500).json({
    success: false,
    error: {
      message: process.env.NODE_ENV === 'production' 
        ? 'Internal server error' 
        : (err instanceof Error ? err.message : 'Unknown error occurred'),
      code: 'INTERNAL_SERVER_ERROR',
    },
  });
};

// 404 handler
export const notFoundHandler = (req: Request, res: Response, next: NextFunction): void => {
  res.status(404).json({
    success: false,
    error: {
      message: `Route ${req.originalUrl} not found`,
      code: 'NOT_FOUND',
    },
  });
};

