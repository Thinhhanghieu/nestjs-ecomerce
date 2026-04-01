import React, { useState } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input: React.FC<InputProps> = ({ label, className, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const containerStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    marginBottom: 'var(--spacing-4)',
  };

  const labelStyle: React.CSSProperties = {
    position: 'absolute',
    left: 'var(--spacing-4)',
    top: isFocused || hasValue ? '0.25rem' : '50%',
    transform: isFocused || hasValue ? 'none' : 'translateY(-50%)',
    fontSize: isFocused || hasValue ? '0.625rem' : '0.875rem',
    color: isFocused ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
    transition: 'var(--transition-buttery)',
    pointerEvents: 'none',
    textTransform: isFocused || hasValue ? 'uppercase' : 'none',
    letterSpacing: isFocused || hasValue ? '0.05em' : 'normal',
    fontWeight: isFocused || hasValue ? 600 : 400,
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '1.25rem var(--spacing-4) 0.5rem var(--spacing-4)',
    background: isFocused ? 'var(--color-surface-container-lowest)' : 'var(--color-surface-container-low)',
    borderRadius: 'var(--radius-md)',
    border: isFocused ? '1px solid var(--color-primary)' : '1px solid transparent',
    outline: 'none',
    fontFamily: 'var(--font-body)',
    fontSize: '0.875rem',
    color: 'var(--color-on-surface)',
    transition: 'var(--transition-buttery)',
    boxShadow: isFocused ? 'var(--shadow-ambient)' : 'none',
  };

  return (
    <div style={containerStyle}>
      <label style={labelStyle}>{label}</label>
      <input
        style={inputStyle}
        className={className}
        {...props}
        onFocus={(e) => {
          setIsFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          setHasValue(!!e.target.value);
          props.onBlur?.(e);
        }}
        onChange={(e) => {
          setHasValue(!!e.target.value);
          props.onChange?.(e);
        }}
      />
    </div>
  );
};
