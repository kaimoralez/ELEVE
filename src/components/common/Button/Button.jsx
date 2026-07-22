import React from 'react';
import './Button.css';

/**
 * Reusable Button component for ELEVE Design System
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button label / content
 * @param {'primary' | 'secondary' | 'outline' | 'text'} [props.variant='primary'] - Visual style variant
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - Size variant
 * @param {boolean} [props.fullWidth=false] - Full width button
 * @param {Function} [props.onClick] - Click handler
 * @param {string} [props.className] - Additional custom CSS class
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  onClick,
  className = '',
  ...restProps
}) {
  const classNames = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full-width' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button className={classNames} onClick={onClick} {...restProps}>
      {children}
    </button>
  );
}
