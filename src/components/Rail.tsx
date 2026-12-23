'use client';

import { useEffect, useRef, useState } from 'react';

export default function Rail() {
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
      className="rail fixed left-[30px] top-[100px] bottom-[100px] w-[2px] z-40 pointer-events-none"
      id="rail"
      aria-hidden="true"
    >
      <div
        className="rail__road absolute inset-0 bg-[repeating-linear-gradient(180deg,rgba(10,13,22,.16)_0_10px,transparent_10px_22px)] rounded-full mask-[linear-gradient(180deg,transparent,#000_8%,#000_92%,transparent)]"
      />
      <div className="rail__ticks absolute inset-0" id="railTicks" />
      <div
        className="rail__bike absolute left-1/2 top-[calc(var(--p)_*(100%-28px))] w-[44px] -translate-x-1/2 -translate-y-1/2 transform-center rotate-[90deg] -webkit-mask-[radial-gradient(ellipse_90%_84%_at_50%_50%,#000_68%,transparent_100%)] mask-[radial-gradient(ellipse_90%_84%_at_50%_50%,#000_68%,transparent_100%)] drop-shadow-[0_2px_6px_rgba(11,59,158,.30)] transition-transform duration-220"
        id="railBike"
        aria-hidden="true"
      />
    </div>
  );
}
