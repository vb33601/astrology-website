import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Loading screen handler component
function AppWrapper() {
  useEffect(() => {
    // Clear the error timeout
    if (window.__jyotishLoadTimeout) {
      clearTimeout(window.__jyotishLoadTimeout);
    }
    
    // Hide loading screen with a small delay for smooth transition
    const loader = document.getElementById('loading-root');
    if (loader) {
      // Small delay to ensure React has rendered
      requestAnimationFrame(() => {
        loader.classList.add('hidden');
        // Remove from DOM after transition
        setTimeout(() => {
          if (loader.parentNode) {
            loader.parentNode.removeChild(loader);
          }
        }, 400);
      });
    }
  }, []);

  return <App />;
}

// Error boundary for the root
class RootErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, error?: Error}> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Root error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: '#0a0a0f',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          padding: '20px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '24px', marginBottom: '16px' }}>⚠️ Something went wrong</div>
          <div style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>
            Please refresh the page to try again
          </div>
          <button 
            onClick={() => window.location.reload()}
            style={{
              padding: '12px 24px',
              background: '#8b5cf6',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Import React for the error boundary
import React from 'react';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Root element not found');
}

createRoot(root).render(
  <StrictMode>
    <RootErrorBoundary>
      <AppWrapper />
    </RootErrorBoundary>
  </StrictMode>
)
