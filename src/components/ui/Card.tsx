'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface CardProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export default function Card({
  children,
  header,
  footer,
  hover = false,
  padding = 'md',
  className = '',
  onClick,
}: CardProps) {
  const baseClasses = [
    'bg-white rounded-2xl shadow-md overflow-hidden',
    'transition-all duration-200',
    onClick ? 'cursor-pointer' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (hover) {
    return (
      <motion.div
        className={baseClasses}
        onClick={onClick}
        whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(45, 106, 79, 0.12)' }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {header && (
          <div className="px-6 py-4 border-b border-gray-100">{header}</div>
        )}
        <div className={paddingClasses[padding]}>{children}</div>
        {footer && (
          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50">
            {footer}
          </div>
        )}
      </motion.div>
    );
  }

  return (
    <div className={baseClasses} onClick={onClick}>
      {header && (
        <div className="px-6 py-4 border-b border-gray-100">{header}</div>
      )}
      <div className={paddingClasses[padding]}>{children}</div>
      {footer && (
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50">
          {footer}
        </div>
      )}
    </div>
  );
}
