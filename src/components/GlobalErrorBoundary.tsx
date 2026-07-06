import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class GlobalErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-8 font-sans">
          <div className="max-w-3xl w-full bg-slate-900 border border-red-500/50 rounded-xl shadow-2xl overflow-hidden">
            <div className="bg-red-500/10 p-6 border-b border-red-500/20">
              <h1 className="text-2xl font-bold text-red-400 flex items-center">
                <svg className="w-6 h-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Fatal Application Error
              </h1>
              <p className="text-slate-400 mt-2 text-sm">The application encountered an unexpected runtime error and crashed.</p>
            </div>
            <div className="p-6 overflow-auto max-h-[60vh] scrollbar-slim">
              <h2 className="text-lg font-semibold text-slate-300 mb-2">Error Message:</h2>
              <pre className="bg-slate-950 p-4 rounded-lg text-red-300 text-sm overflow-x-auto mb-6 border border-slate-800">
                {this.state.error?.toString()}
              </pre>
              
              <h2 className="text-lg font-semibold text-slate-300 mb-2">Stack Trace:</h2>
              <pre className="bg-slate-950 p-4 rounded-lg text-slate-400 text-xs overflow-x-auto border border-slate-800 whitespace-pre-wrap">
                {this.state.errorInfo?.componentStack || this.state.error?.stack}
              </pre>
            </div>
            <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-end">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors font-medium text-sm border border-slate-700"
              >
                Reload Application
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
