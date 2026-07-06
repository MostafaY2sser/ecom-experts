import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertOctagon, RotateCw, Home, ChevronRight, ChevronDown } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  showDetails: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    showDetails: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error, showDetails: false };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = '/';
  };

  private toggleDetails = () => {
    this.setState((prev) => ({ showDetails: !prev }));
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col items-center justify-center p-6 transition-colors duration-300 font-sans">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl space-y-6 relative overflow-hidden">
            {/* Decorative colored blobs */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-rose-500/5 blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-32 w-32 rounded-full bg-indigo-500/5 blur-2xl pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="p-4 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                <AlertOctagon className="h-8 w-8" />
              </div>
              <div className="text-center sm:text-left space-y-2">
                <h1 className="text-2xl font-black text-slate-950 dark:text-white tracking-tight">
                  Oops, something went wrong!
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  An unexpected application error has occurred. This could be due to a rendering mismatch or unhandled script execution.
                </p>
              </div>
            </div>

            {/* Error Message Details Accordion */}
            {this.state.error && (
              <div className="border border-slate-100 dark:border-slate-800/80 rounded-2xl overflow-hidden bg-slate-50/50 dark:bg-slate-950/20">
                <button
                  onClick={this.toggleDetails}
                  className="w-full px-5 py-3.5 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-950/40 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    {this.state.showDetails ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    <span>Diagnostic Logs</span>
                  </span>
                  <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono">
                    {this.state.error.name}
                  </span>
                </button>

                {this.state.showDetails && (
                  <div className="p-5 border-t border-slate-100 dark:border-slate-800/60 font-mono text-xs text-rose-600 dark:text-rose-400 bg-slate-100/30 dark:bg-slate-950/30 overflow-x-auto max-h-60 whitespace-pre-wrap select-all">
                    {this.state.error.message}
                    {this.state.error.stack && (
                      <div className="mt-3 text-[10px] text-slate-500 dark:text-slate-500">
                        {this.state.error.stack}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
              <button
                className="w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer"
                onClick={this.handleGoHome}
              >
                <Home className="h-4 w-4" />
                <span>Return Home</span>
              </button>
              
              <button
                className="w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer"
                onClick={this.handleReload}
              >
                <RotateCw className="h-4 w-4" />
                <span>Reload Page</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
