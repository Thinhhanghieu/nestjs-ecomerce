import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';

const navItems = [
  { label: 'Dashboard', icon: '◉', to: '/dashboard' },
  { label: 'Products', icon: '▣', to: '/products' },
  { label: 'Orders', icon: '⊞', to: '/orders' },
  { label: 'Customers', icon: '◎', to: '/customers' },
  { label: 'Vendors', icon: '⊟', to: '/vendors' },
  { label: 'Categories', icon: '⊞', to: '/categories' },
  { label: 'Coupons', icon: '%', to: '/coupons' },
  { label: 'Settings', icon: '◈', to: '/settings' },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { logout } = useAuth();

  return (
    <aside
      style={{
        width: '240px',
        height: '100vh',
        background: 'var(--color-surface-container-low)',
        padding: '2rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
        position: 'fixed',
        left: 0,
        top: 0,
        borderRight: '1px solid var(--color-outline-variant)',
        zIndex: 200,
      }}
    >
      {/* Logo */}
      <div style={{ padding: '0 0.75rem' }}>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.1rem',
            fontWeight: 700,
            color: 'var(--color-primary)',
            letterSpacing: '-0.01em',
          }}
        >
          Digital Curator
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)', marginTop: '0.2rem' }}>
          Admin Dashboard
        </div>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1 }}>
        {navItems.map((item) => {
          const isActive =
            item.to === '/dashboard'
              ? location.pathname === '/dashboard' || location.pathname === '/'
              : location.pathname.startsWith(item.to);

          return (
            <NavLink
              key={item.label}
              to={item.to}
              style={{
                padding: '0.625rem 0.75rem',
                borderRadius: 'var(--radius-md)',
                background: isActive
                  ? 'var(--color-surface-container-lowest)'
                  : 'transparent',
                color: isActive
                  ? 'var(--color-primary)'
                  : 'var(--color-on-surface-variant)',
                fontWeight: isActive ? 600 : 400,
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-body)',
                transition: 'var(--transition-buttery)',
                boxShadow: isActive ? 'var(--shadow-ambient)' : 'none',
                textDecoration: 'none',
              }}
            >
              <span
                style={{
                  width: '20px',
                  fontSize: '0.875rem',
                  color: isActive ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </span>
              {item.label}
              {isActive && (
                <span
                  style={{
                    marginLeft: 'auto',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: 'var(--color-primary-container)',
                    boxShadow: '0 0 6px var(--color-primary-container)',
                  }}
                />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout Button */}
      <Button
        variant="danger"
        onClick={logout}
        fullWidth
        style={{
          marginTop: 'auto',
          marginBottom: '1rem',
          justifyContent: 'flex-start',
        }}
        leftIcon={<span style={{ width: '20px', display: 'flex', justifyContent: 'center' }}>🚪</span>}
      >
        Sign Out
      </Button>

      {/* Footer */}
      <div
        style={{
          padding: '0.75rem',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(166, 57, 46, 0.05)',
          fontSize: '0.7rem',
          color: 'var(--color-on-surface-variant)',
          lineHeight: 1.5,
        }}
      >
        <strong style={{ color: 'var(--color-on-surface)' }}>E-Commerce Admin</strong>
        <br />
        v1.0.0 · NestJS Backend
      </div>
    </aside>
  );
};
