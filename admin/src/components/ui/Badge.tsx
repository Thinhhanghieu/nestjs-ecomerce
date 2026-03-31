import React from 'react';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  withDot?: boolean;
}

const variantMap: Record<BadgeVariant, { bg: string; color: string; dot: string }> = {
  success: { bg: 'rgba(0, 107, 84, 0.1)', color: '#006b54', dot: '#006b54' },
  warning: { bg: 'rgba(255, 152, 0, 0.1)', color: '#e65100', dot: '#ff9800' },
  danger:  { bg: 'rgba(186, 26, 26, 0.1)', color: '#93000a', dot: '#ba1a1a' },
  info:    { bg: 'rgba(248, 118, 102, 0.1)', color: '#a6392e', dot: '#f87666' },
  neutral: { bg: 'var(--color-surface-container)', color: 'var(--color-on-surface-variant)', dot: '#888' },
};

export const Badge: React.FC<BadgeProps> = ({ variant = 'neutral', children, withDot = true }) => {
  const v = variantMap[variant];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        padding: '0.2rem 0.65rem',
        borderRadius: 'var(--radius-full)',
        background: v.bg,
        color: v.color,
        fontSize: '0.7rem',
        fontWeight: 600,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
      }}
    >
      {withDot && (
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: v.dot,
            boxShadow: `0 0 6px ${v.dot}`,
            flexShrink: 0,
          }}
        />
      )}
      {children}
    </span>
  );
};
