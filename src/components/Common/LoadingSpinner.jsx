import React from 'react';

const LoadingSpinner = ({ message = "Loading amazing content..." }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '400px',
      gap: '20px'
    }}>
      <div className="spinner" style={{
        width: '50px',
        height: '50px',
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #6366f1',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }}></div>
      <p style={{ color: '#64748b', fontSize: '16px' }}>{message}</p>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export const SkeletonLoader = () => {
  return (
    <div className="skeleton-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '25px'
    }}>
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="skeleton-card" style={{
          background: 'white',
          borderRadius: '20px',
          padding: '20px',
          animation: 'shimmer 2s infinite linear',
          background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
          backgroundSize: '1000px 100%'
        }}>
          <div className="skeleton-image" style={{
            width: '100%',
            height: '200px',
            background: '#e2e8f0',
            borderRadius: '12px',
            marginBottom: '15px'
          }}></div>
          <div className="skeleton-title" style={{
            width: '80%',
            height: '20px',
            background: '#e2e8f0',
            borderRadius: '5px',
            marginBottom: '10px'
          }}></div>
          <div className="skeleton-text" style={{
            width: '100%',
            height: '15px',
            background: '#e2e8f0',
            borderRadius: '5px',
            marginBottom: '8px'
          }}></div>
          <div className="skeleton-text short" style={{
            width: '60%',
            height: '15px',
            background: '#e2e8f0',
            borderRadius: '5px'
          }}></div>
        </div>
      ))}
      <style>{`
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;