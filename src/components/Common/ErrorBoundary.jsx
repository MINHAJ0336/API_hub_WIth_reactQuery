import React from 'react';
import { motion } from 'framer-motion';

const ErrorBoundary = ({ error, resetErrorBoundary }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="error-container"
      style={{
        textAlign: 'center',
        padding: '60px 20px',
        background: 'white',
        borderRadius: '20px',
        margin: '40px auto',
        maxWidth: '500px'
      }}
    >
      <div style={{ fontSize: '64px', marginBottom: '20px' }}>😵</div>
      <h2 style={{ color: '#ef4444', marginBottom: '10px' }}>Something went wrong!</h2>
      <p style={{ color: '#64748b', marginBottom: '20px' }}>
        {error?.message || 'An unexpected error occurred'}
      </p>
      <button
        onClick={resetErrorBoundary}
        className="btn btn-primary"
        style={{
          padding: '12px 24px',
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          cursor: 'pointer',
          marginTop: '20px',
          fontWeight: '600'
        }}
      >
        🔄 Try Again
      </button>
    </motion.div>
  );
};

export default ErrorBoundary;