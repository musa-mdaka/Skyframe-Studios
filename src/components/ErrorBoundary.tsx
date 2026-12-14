import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-[#111215] flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-[#111215]/15 rounded-xl bg-[#F8F9FA] p-8">
            <p className="text-xs font-mono uppercase tracking-wider text-[#C62828] mb-2">
              Workspace Notice
            </p>
            <h2 className="text-2xl font-display font-bold tracking-tight mb-3">
              Something interrupted this view
            </h2>
            <p className="text-sm text-[#4B5058] mb-6 leading-relaxed break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="px-5 py-2.5 rounded-lg bg-[#C62828] text-white text-sm font-semibold hover:bg-[#A31C1C] transition-colors cursor-pointer"
            >
              Restore Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
