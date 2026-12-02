import React from 'react';

export const GoldenBrushUnderline: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 28"
    fill="none"
    aria-hidden="true"
    preserveAspectRatio="none"
    className={className}
  >
    <path
      d="M8 17C52 8 104 6 154 9C194 11 228 8 252 14C226 22 184 22 132 21C82 20 34 24 8 17Z"
      fill="#F4BD33"
      fillOpacity="0.42"
    />
    <path
      d="M22 14C78 10 142 12 238 11"
      stroke="#E6A31B"
      strokeWidth="3"
      strokeLinecap="round"
      strokeOpacity="0.35"
    />
  </svg>
);

export const BlossomAccent: React.FC<{ className?: string; variant?: 'pink' | 'marigold' }> = ({
  className = 'w-5 h-5',
  variant = 'pink',
}) => {
  const petalColor = variant === 'pink' ? '#EFA8C6' : '#F4BC2E';
  const centerColor = variant === 'pink' ? '#F3B429' : '#DF7D1D';
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <g opacity="0.92">
        <ellipse cx="16" cy="7.5" rx="4.2" ry="5.5" fill={petalColor} />
        <ellipse cx="23.5" cy="13" rx="5.2" ry="4" transform="rotate(20 23.5 13)" fill={petalColor} />
        <ellipse cx="21" cy="22.5" rx="4.3" ry="5.4" transform="rotate(-24 21 22.5)" fill={petalColor} />
        <ellipse cx="11" cy="22.5" rx="4.3" ry="5.4" transform="rotate(24 11 22.5)" fill={petalColor} />
        <ellipse cx="8.5" cy="13" rx="5.2" ry="4" transform="rotate(-20 8.5 13)" fill={petalColor} />
        <circle cx="16" cy="15.5" r="3.4" fill={centerColor} />
      </g>
    </svg>
  );
};

export const BotanicalCornerSprig: React.FC<{ className?: string; mirror?: boolean }> = ({
  className = '',
  mirror = false,
}) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    aria-hidden="true"
    className={`${className} ${mirror ? '-scale-x-100' : ''}`}
  >
    {/* Leaves */}
    <path
      d="M16 14C24 28 24 48 18 70"
      stroke="#78AF39"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeOpacity="0.65"
    />
    <ellipse cx="11" cy="34" rx="5.5" ry="9" transform="rotate(-28 11 34)" fill="#88BE45" fillOpacity="0.55" />
    <ellipse cx="25" cy="42" rx="5" ry="8.5" transform="rotate(24 25 42)" fill="#76AC36" fillOpacity="0.5" />
    <ellipse cx="12" cy="56" rx="4.5" ry="7.5" transform="rotate(-20 12 56)" fill="#88BE45" fillOpacity="0.45" />

    {/* Soft hydrangea cluster */}
    <circle cx="24" cy="18" r="9" fill="#9D76CF" fillOpacity="0.48" />
    <circle cx="16" cy="15" r="5" fill="#B593E0" fillOpacity="0.55" />
    <circle cx="28" cy="13" r="4.5" fill="#8B63BE" fillOpacity="0.45" />
    <circle cx="22" cy="24" r="5" fill="#B593E0" fillOpacity="0.5" />

    {/* Little blossom */}
    <circle cx="27" cy="54" r="3.2" fill="#EFA8C6" fillOpacity="0.7" />
    <circle cx="27" cy="54" r="1.2" fill="#F4BC2E" />
  </svg>
);
