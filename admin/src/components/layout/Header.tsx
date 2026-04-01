import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  const headerStyle: React.CSSProperties = {
    height: '64px',
    padding: '0 var(--spacing-6)',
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
        <h2 style={{ 
          fontSize: '1.25rem', 
          color: 'var(--color-on-surface)',
          display: 'none' // Hide on very small screens, or handle better
        }} className="header-title">Overview</h2>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', position: 'relative' }}>
        <div 
          onClick={() => setShowMenu(!showMenu)}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 'var(--spacing-3)',
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 'var(--radius-lg)',
            transition: 'background 0.2s',
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--color-surface-container-low)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
        >
          {/* User Info - Hidden on very small mobile screens for responsiveness */}
          <div className="header-user-info" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ color: 'var(--color-on-surface)', fontSize: '0.875rem', fontWeight: 600 }}>
              {user?.name || 'Admin'}
            </span>
            <span style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.7rem' }}>
              {user?.email || 'admin@curator.com'}
            </span>
          </div>
          
          <img 
            src={user?.avatar} 
            alt="Profile" 
            style={{ 
              width: '36px', 
              height: '36px', 
              borderRadius: 'var(--radius-full)', 
              background: 'var(--color-surface-container-high)',
              border: '2px solid var(--color-outline-variant)'
            }} 
          />
        </div>

        {/* Dropdown Menu */}
        {showMenu && (
          <div style={{
            position: 'absolute',
            top: '50px',
            right: 0,
            background: 'var(--color-surface)',
            border: '1px solid var(--color-outline-variant)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-ambient)',
            padding: '0.5rem',
            minWidth: '200px',
            zIndex: 200,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem'
          }}>
            {/* Mobile context - show name if hidden by CSS */}
            <div className="mobile-user-details" style={{
              padding: '0.5rem',
              borderBottom: '1px solid var(--color-outline-variant)',
              marginBottom: '0.25rem',
              display: 'none' // Controlled via CSS in global.css
            }}>
              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{user?.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{user?.email}</div>
            </div>

            <Button 
              variant="ghost" 
              size="sm" 
              style={{ justifyContent: 'flex-start' }}
              onClick={() => { setShowMenu(false); /* Navigate to profile */ }}
            >
              👤 My Profile
            </Button>
            <Button 
              variant="danger" 
              size="sm" 
              leftIcon={<span>🚪</span>}
              style={{ justifyContent: 'flex-start' }}
              onClick={() => { setShowMenu(false); logout(); }}
            >
              Sign Out
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

