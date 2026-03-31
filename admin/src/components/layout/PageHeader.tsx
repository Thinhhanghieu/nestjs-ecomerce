import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, actions }) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 'var(--spacing-8)',
    }}
  >
    <div>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.75rem',
          fontWeight: 700,
          color: 'var(--color-on-surface)',
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            marginTop: '0.25rem',
            fontSize: '0.875rem',
            color: 'var(--color-on-surface-variant)',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
    {actions && <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>{actions}</div>}
  </div>
);
