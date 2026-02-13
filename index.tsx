import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null; stack: string }
> {
  state = { hasError: false, error: null as Error | null, stack: '' };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error, stack: error.stack || '' };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <div style={{ padding: '2rem', color: '#fff', maxWidth: '800px', margin: '0 auto', fontFamily: 'monospace', fontSize: '12px' }}>
          <h2 style={{ color: '#e63946' }}>Something went wrong</h2>
          <pre style={{ background: '#1a1a1a', padding: '1rem', overflow: 'auto', whiteSpace: 'pre-wrap' }}>
            {this.state.error.message}
          </pre>
          {this.state.stack && (
            <>
              <h3 style={{ color: '#e63946', marginTop: '1rem' }}>Stack (find the first .tsx file):</h3>
              <pre style={{ background: '#1a1a1a', padding: '1rem', overflow: 'auto', whiteSpace: 'pre-wrap' }}>
                {this.state.stack}
              </pre>
            </>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
