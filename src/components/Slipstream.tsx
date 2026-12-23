'use client';

import { useEffect, useRef, useState } from 'react';

export default function Slipstream() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (reduceMotion) return null;

  return (
    <div
      className="slipstream fixed top-0 left-0 right-0 h-[2px] z-55 pointer-events-none opacity-0 transition-opacity duration-180"
      id="slipstream"
      aria-hidden="true"
    />
  );
}
