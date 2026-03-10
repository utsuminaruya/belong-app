'use client';

import React, { useState } from 'react';

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
  xl: 'w-20 h-20 text-2xl',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Generate a consistent background color class from a name string
const bgColors = [
  'bg-primary text-white',
  'bg-secondary text-white',
  'bg-primary-300 text-white',
  'bg-secondary-300 text-white',
  'bg-accent text-dark',
  'bg-primary-700 text-white',
  'bg-secondary-500 text-white',
];

function getColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return bgColors[Math.abs(hash) % bgColors.length];
}

export default function Avatar({
  src,
  alt,
  name = '',
  size = 'md',
  className = '',
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = src && !imgError;
  const initials = name ? getInitials(name) : '?';
  const colorClass = name ? getColorFromName(name) : 'bg-gray-200 text-gray-500';

  return (
    <div
      className={[
        'relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0',
        'ring-2 ring-white',
        sizeClasses[size],
        !showImage ? colorClass : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="img"
      aria-label={alt || name || 'User avatar'}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt || name || 'User avatar'}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="font-semibold select-none leading-none">
          {initials}
        </span>
      )}
    </div>
  );
}
