import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-luxury-black text-luxury-cream flex items-center justify-center p-8">
          <div className="max-w-2xl bg-luxury-purple-dark rounded-2xl p-8 border border-luxury-gold/20">
            <h1 className="text-3xl font-luxury font-bold text-luxury-gold mb-4">
              Something went wrong
            </h1>
            <p className="text-luxury-cream/70 mb-6">
              An error occurred while loading the application. Please check the console for more details.
            </p>
            {this.state.error && (
              <details className="bg-luxury-black/50 rounded-lg p-4 mb-4">
                <summary className="text-luxury-gold font-semibold cursor-pointer mb-2">
                  Error Details
                </summary>
                <pre className="text-sm text-luxury-cream/60 overflow-auto">
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
            <button
              onClick={() => window.location.reload()}
              className="bg-luxury-gold text-luxury-black px-6 py-3 rounded-lg font-semibold hover:bg-luxury-gold-light transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary; 