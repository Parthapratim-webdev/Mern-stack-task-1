import React from 'react';

const Loading = ({ message = 'Loading student records...' }) => {
  return (
    <div className="loading-container" role="status" aria-live="polite">
      <div className="spinner" />
      <p style={{ fontSize: '14px', fontWeight: 500 }}>{message}</p>
    </div>
  );
};

export default Loading;
