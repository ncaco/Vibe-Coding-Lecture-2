import React from 'react';
import type { ComponentProps } from '../../types';

interface LinkProps extends ComponentProps {
  external?: boolean;
  target?: string;
}

const Link: React.FC<LinkProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  href = '#',
  external = false,
  target,
  onClick,
  ...props
}) => {
  const baseClasses = 'font-bold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'text-primary-500 hover:text-primary-600 focus:ring-primary-500',
    secondary: 'text-secondary-600 hover:text-secondary-700 focus:ring-secondary-500',
    outline: 'text-gray-600 hover:text-gray-800 focus:ring-gray-500'
  };
  
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
  const linkTarget = external ? '_blank' : target;
  const rel = external ? 'noopener noreferrer' : undefined;
  
  return (
    <a
      href={href}
      className={classes}
      target={linkTarget}
      rel={rel}
      onClick={onClick}
      {...props}
    >
      {children}
    </a>
  );
};

export default Link;
