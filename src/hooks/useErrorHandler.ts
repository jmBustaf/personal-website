import { useCallback } from 'react';

interface ErrorHandlerOptions {
  onError?: (error: Error) => void;
  logError?: boolean;
}

export const useErrorHandler = (options: ErrorHandlerOptions = {}) => {
  const { onError, logError = true } = options;

  const handleError = useCallback(
    (error: Error | string, context?: string) => {
      const errorObj = typeof error === 'string' ? new Error(error) : error;

      if (logError) {
        console.error(`Error${context ? ` in ${context}` : ''}:`, errorObj);
      }

      onError?.(errorObj);
    },
    [onError, logError]
  );

  const handleAsyncError = useCallback(
    async <T>(
      asyncFn: () => Promise<T>,
      context?: string
    ): Promise<T | null> => {
      try {
        return await asyncFn();
      } catch (error) {
        handleError(error as Error, context);
        return null;
      }
    },
    [handleError]
  );

  return {
    handleError,
    handleAsyncError,
  };
};
