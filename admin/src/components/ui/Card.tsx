import React from 'react';

interface CardProps {
  children: React.ReactNode;
  padding?: string;
  className?: string;
  style?: React.CSSProperties;
  floating?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  padding = 'var(--spacing-6)', 
  className, 
  style,
  floating = false
}) => {
  const cardStyle: React.CSSProperties = {
    background: 'var(--color-surface-container-lowest)',
    borderRadius: 'var(--radius-lg)',
    padding: padding,
    boxShadow: floating ? 'var(--shadow-ambient)' : 'none',
    transition: 'var(--transition-buttery)',
    border: '1px solid var(--color-outline-variant)',
    ...style
  };

  return (
    <div 
      className={`card ${className || ''}`} 
      style={cardStyle}
    >
      {children}
    </div>
  );
};
