import { useId } from 'react';

/** Site mark: Yamaha-blue tile with a tachometer arc. Same artwork as src/app/icon.svg. */
export default function Logo({ className, title }: { className?: string; title?: string }) {
  const id = useId();
  const bg = `${id}-bg`;
  const shine = `${id}-shine`;
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a6cf0" />
          <stop offset="1" stopColor="#0b3b9e" />
        </linearGradient>
        <linearGradient id={shine} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${bg})`} />
      <rect width="64" height="64" rx="15" fill={`url(#${shine})`} />
      <path d="M18.565 48.435A19 19 0 1 1 50.815 32.355" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M50.815 37.645A19 19 0 0 1 45.435 48.435" fill="none" stroke="#ff4d5e" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M32 35L42.2 24.8" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="35" r="4.2" fill="#fff" />
    </svg>
  );
}
