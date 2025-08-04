// src/components/ErrorBoundary.tsx

import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * A production-ready error boundary to catch runtime errors
 * in the component tree and display a user-friendly fallback UI.
 */
class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  /**
   * Updates the state to render fallback UI after an error is thrown.
   */
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  /**
   * Optional: Log error details to external services (e.g. Sentry, LogRocket).
   */
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('💥 ErrorBoundary caught an error:', error, errorInfo);
    // You can integrate third-party logging services here securely.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col justify-center items-center px-4 text-center text-red-600 dark:text-red-400 bg-red-50 dark:bg-gray-900 transition-colors">
          {/* Error Icon or Illustration (optional) */}
          <div className="text-6xl mb-4">😵</div>

          {/* Friendly Error Message */}
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Oops! Something went wrong.
          </h1>

          {/* Display error message only in development */}
          {process.env.NODE_ENV === 'development' && this.state.error?.message && (
            <p className="text-sm text-red-500 max-w-md">
              {this.state.error.message}
            </p>
          )}

          {/* Suggest refreshing the page */}
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full text-sm font-medium shadow-md transition"
          >
            Refresh Page
          </button>
        </div>
      );
    }

    // If no error, render children normally
    return this.props.children;
  }
}

export default ErrorBoundary;
