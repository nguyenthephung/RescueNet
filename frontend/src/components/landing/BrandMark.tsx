'use client';

/**
 * Citizen-inspired Radar Bracket Brand Mark for RescueNet
 */
export function BrandMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left bracket */}
      <path
        d="M10.5 7.5C7.2 9.4 5 12.5 5 16C5 19.5 7.2 22.6 10.5 24.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Right bracket */}
      <path
        d="M21.5 7.5C24.8 9.4 27 12.5 27 16C27 19.5 24.8 22.6 21.5 24.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Center beacon dot */}
      <circle cx="16" cy="16" r="3.4" fill="currentColor" />
    </svg>
  );
}
