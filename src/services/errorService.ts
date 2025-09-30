interface ErrorReport {
  message: string;
  stack: string | undefined;
  timestamp: Date;
  userAgent: string;
  url: string;
  userId?: string;
}

class ErrorService {
  private errors: ErrorReport[] = [];
  private maxErrors = 50; // Keep only last 50 errors

  reportError(error: Error, context?: string): void {
    const errorReport: ErrorReport = {
      message: error.message,
      stack: error.stack,
      timestamp: new Date(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    };

    this.errors.unshift(errorReport);

    // Keep only the last maxErrors
    if (this.errors.length > this.maxErrors) {
      this.errors = this.errors.slice(0, this.maxErrors);
    }

    // Log to console in development
    if (process.env['NODE_ENV'] === 'development') {
      console.group('🚨 Error Report');
      console.error('Message:', error.message);
      console.error('Context:', context);
      console.error('Stack:', error.stack);
      console.error('Timestamp:', errorReport.timestamp);
      console.groupEnd();
    }

    // In production, you would send this to your error monitoring service
    // this.sendToMonitoringService(errorReport);
  }

  getErrors(): ErrorReport[] {
    return [...this.errors];
  }

  clearErrors(): void {
    this.errors = [];
  }

  getLastError(): ErrorReport | null {
    return this.errors[0] || null;
  }
}

export const errorService = new ErrorService();
