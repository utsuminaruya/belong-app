import React from 'react';

type LogoSize = 'sm' | 'md' | 'lg';

export interface LogoProps {
  size?: LogoSize;
  showIcon?: boolean;
  className?: string;
}

const sizeConfig: Record<LogoSize, { text: string; icon: number; gap: string }> = {
  sm: { text: 'text-xl', icon: 22, gap: 'gap-1.5' },
  md: { text: 'text-3xl', icon: 30, gap: 'gap-2' },
  lg: { text: 'text-5xl', icon: 44, gap: 'gap-3' },
};

function LeafHomeIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Leaf shape forming a sheltering roof / home concept */}
      <path
        d="M20 4C12 4 5 11 5 20C5 24 8 28 12 30C14 26 17 22 20 18C23 22 26 26 28 30C32 28 35 24 35 20C35 11 28 4 20 4Z"
        fill="#2D6A4F"
        opacity="0.9"
      />
      {/* Inner lighter leaf highlight */}
      <path
        d="M20 10C15 10 10 15 10 22C12 20 15 17 20 14C25 17 28 20 30 22C30 15 25 10 20 10Z"
        fill="#40916C"
        opacity="0.6"
      />
      {/* Small heart / doorway at base representing warmth and belonging */}
      <path
        d="M17 30C17 27.5 18.3 25.5 20 25.5C21.7 25.5 23 27.5 23 30C23 32.5 21.7 34 20 34C18.3 34 17 32.5 17 30Z"
        fill="#F4845F"
      />
      {/* Subtle ground line */}
      <path
        d="M8 34C12 32 16 31 20 31C24 31 28 32 32 34"
        stroke="#2D6A4F"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  );
}

export default function Logo({
  size = 'md',
  showIcon = true,
  className = '',
}: LogoProps) {
  const config = sizeConfig[size];

  return (
    <div
      className={[
        'inline-flex items-center',
        config.gap,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {showIcon && <LeafHomeIcon size={config.icon} />}
      <span
        className={[
          config.text,
          'font-display font-bold tracking-tight',
          'bg-gradient-to-r from-primary to-primary-300 bg-clip-text text-transparent',
        ].join(' ')}
      >
        Belong
      </span>
    </div>
  );
}
