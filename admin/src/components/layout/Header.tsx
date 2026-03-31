import React from 'react';

export const Header: React.FC = () => {
  const headerStyle: React.CSSProperties = {
    height: '64px',
    padding: '0 var(--spacing-8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--color-outline-variant)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  };

  return (
    <header style={headerStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
        <h2 style={{ fontSize: '1.25rem', color: 'var(--color-on-surface)' }}>Overview</h2>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-6)' }}>
        <div style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>
          Welcome, Admin
        </div>
        <div style={{ 
          width: '32px', 
          height: '32px', 
          borderRadius: 'var(--radius-full)', 
          background: 'var(--color-surface-container-high)' 
        }} />
      </div>
    </header>
  );
};
