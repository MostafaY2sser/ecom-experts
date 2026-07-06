import axios from 'axios';

export type AppErrorType =
  | 'network'
  | 'timeout'
  | 'auth'
  | 'forbidden'
  | 'notFound'
  | 'validation'
  | 'server'
  | 'unknown';

export class AppError extends Error {
  public status?: number;
  public type: AppErrorType;
  public errors?: Record<string, string[]>;
  public raw: unknown;

  constructor(
    message: string,
    type: AppErrorType,
    status?: number,
    errors?: Record<string, string[]>,
    raw?: unknown
  ) {
    super(message);
    this.name = 'AppError';
    this.type = type;
    this.status = status;
    this.errors = errors;
    this.raw = raw;

    // Fix prototype chain for ES5 compatibility when extending built-in classes
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

/**
 * Standardizes any error (AxiosError, JS Error, string, etc.) into an AppError.
 */
export function parseError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  // Handle Axios Errors
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const responseData = error.response?.data as Record<string, unknown> | undefined;

    // Timeout
    if (error.code === 'ECONNABORTED' || error.message.toLowerCase().includes('timeout')) {
      return new AppError(
        'Request timed out. The server took too long to respond.',
        'timeout',
        status,
        undefined,
        error
      );
    }

    // Network error / Offline / Server down (no response received)
    if (!error.response) {
      return new AppError(
        'No internet connection or server is unreachable. Please check your network and try again.',
        'network',
        undefined,
        undefined,
        error
      );
    }

    // Map common HTTP Status Codes
    switch (status) {
      case 401:
        return new AppError(
          responseData?.message as string || 'Session expired. Please log in again.',
          'auth',
          status,
          undefined,
          error
        );

      case 403:
        return new AppError(
          responseData?.message as string || 'You do not have permission to perform this action.',
          'forbidden',
          status,
          undefined,
          error
        );

      case 404:
        return new AppError(
          responseData?.message as string || 'The requested resource could not be found.',
          'notFound',
          status,
          undefined,
          error
        );

      case 422: {
        const validationErrors = responseData?.errors as Record<string, string[]> | undefined;
        return new AppError(
          responseData?.message as string || 'Validation failed. Please check the highlighted inputs.',
          'validation',
          status,
          validationErrors,
          error
        );
      }

      case 500:
      case 502:
      case 503:
      case 504:
        return new AppError(
          responseData?.message as string || 'An internal server error occurred. Please try again later.',
          'server',
          status,
          undefined,
          error
        );

      default:
        return new AppError(
          responseData?.message as string || error.message || 'An error occurred while processing your request.',
          'unknown',
          status,
          undefined,
          error
        );
    }
  }

  // Handle standard JS Errors
  if (error instanceof Error) {
    return new AppError(error.message, 'unknown', undefined, undefined, error);
  }

  // Handle String Errors
  if (typeof error === 'string') {
    return new AppError(error, 'unknown', undefined, undefined, error);
  }

  // Catch-all fallback
  return new AppError(
    'An unexpected error occurred.',
    'unknown',
    undefined,
    undefined,
    error
  );
}
