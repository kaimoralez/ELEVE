import React from 'react';
import './Heading.css';

/**
 * Reusable Editorial Heading Component
 * 
 * @param {Object} props
 * @param {'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'} [props.as='h2'] - HTML Tag element
 * @param {'display-xl' | 'lg' | 'md' | 'sm'} [props.size='md'] - Visual heading scale
 * @param {React.ReactNode} props.children - Heading text/content
 * @param {string} [props.className] - Additional class names
 */
export function Heading({
  as: Tag = 'h2',
  size = 'md',
  children,
  className = '',
  ...restProps
}) {
  const classNames = [
    'editorial-heading',
    `editorial-heading--${size}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag className={classNames} {...restProps}>
      {children}
    </Tag>
  );
}
