import React from 'react';

// Presenter (Dumb Component) - purely visual
export const HelloDisplay = ({ message, loading, onAction }) => (
  <div style={{
    padding: '40px',
    fontFamily: 'sans-serif',
    textAlign: 'center',
    backgroundColor: '#f4f4f9',
    borderRadius: '8px',
    margin: '20px'
  }}>
    <h1 style={{ color: '#333' }}>Scrappy Dashboard</h1>
    <p>Status: Initializing RIBs-ready architecture...</p>
    <button
      onClick={onAction}
      disabled={loading}
      style={{
        padding: '10px 20px',
        fontSize: '16px',
        cursor: 'pointer',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '4px'
      }}
    >
      {loading ? 'Connecting...' : 'Run Hello Scrappy'}
    </button>
    {message && (
      <div style={{ marginTop: '20px', fontWeight: 'bold', color: '#28a745' }}>
        Result: {message}
      </div>
    )}
  </div>
);
