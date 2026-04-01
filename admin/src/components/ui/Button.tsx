import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  loading?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  loading = false,
  children,
  className,
  style,
  disabled,
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    borderRadius: 'var(--radius-xl)',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    transition: 'var(--transition-buttery)',
    fontSize: size === 'sm' ? '0.75rem' : size === 'lg' ? '1rem' : '0.875rem',
    padding:
      size === 'sm'
        ? '0.5rem 1rem'
        : size === 'lg'
        ? '0.875rem 2rem'
        : '0.625rem 1.5rem',
    cursor: loading || disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    width: fullWidth ? '100%' : 'auto',
    opacity: loading || disabled ? 0.7 : 1,
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      background: 'var(--gradient-primary)',
      color: 'var(--color-on-primary)',
      boxShadow: 'var(--shadow-ambient)',
    },
    secondary: {
      background: 'var(--color-surface-container-high)',
      color: 'var(--color-on-surface)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--color-on-surface)',
    },
    danger: {
      background: '#ffdad6',
      color: '#93000a',
    },
  };

  return (
    <button
      style={{ ...baseStyle, ...variants[variant], ...style }}
      className={`btn-${variant} ${className || ''}`}
      disabled={loading || disabled}
      onMouseOver={(e) => {
        if (loading || disabled) return;
        (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)';
        if (variant === 'primary') {
          (e.currentTarget as HTMLElement).style.boxShadow =
            '0px 16px 40px rgba(21, 28, 39, 0.10)';
        }
      }}
      onMouseOut={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
        if (variant === 'primary') {
          (e.currentTarget as HTMLElement).style.boxShadow =
            'var(--shadow-ambient)';
        }
      }}
      {...props}
    >
      {loading ? (
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="spinner" style={{ 
            width: '16px', 
            height: '16px', 
            border: '2px solid rgba(255,255,255,0.3)', 
            borderTopColor: 'white', 
            borderRadius: '50%', 
            animation: 'spin 1s linear infinite' 
          }} />
          {children}
        </span>
      ) : (
        <>
          {leftIcon && <span style={{ display: 'flex', alignItems: 'center' }}>{leftIcon}</span>}
          {children}
        </>
      )}
    </button>
  );
};
