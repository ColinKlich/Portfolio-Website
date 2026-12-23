'use client';

import { useEffect, useRef, useState } from 'react';

export default function TachHUD() {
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
      className="hud fixed right-[26px] bottom-[26px] w-[92px] h-[92px] z-45 pointer-events-none opacity-0 translate-y-[8px] scale-[0.94] transition-opacity duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
      id="hud"
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full block overflow-visible">
        <path
          className="hud__arc-bg"
          d="M 14 58 A 40 40 0 0 1 86 58"
          pathLength="100"
        />
        <path
          className="hud__arc"
          id="hudArc"
          d="M 14 58 A 40 40 0 0 1 86 58"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="100"
        />
        <line
          className="hud__needle"
          id="hudNeedle"
          x1="50"
          y1="58"
          x2="50"
          y2="20"
          transform="rotate(-90 50 58)"
        />
        <circle className="hud__pivot" cx="50" cy="58" r="3.2" />
      </svg>
      <div className="hud__num absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 text-[11px] font-semibold tracking-tight text-ink-2 [font-variant-numeric:tabular-nums]" id="hudNum">
        1200
      </div>
      <div className="hud__rpm absolute left-1/2 top-[72%] -translate-x-1/2 -translate-y-1/2 text-[7.5px] font-bold tracking-wider uppercase text-ink-3" id="hudRpm">
        rpm
      </div>
      <div className="hud__gear absolute right-[-4px] bottom-[-2px] w-[22px] h-[22px] rounded-full grid place-items-center text-[10px] font-bold text-ink bg-white/72 shadow-[inset_0_0_0_1px_rgba(10,13,22,.10),0_4px_12px_-4px_rgba(11,59,158,.30)] backdrop-blur-[10px] -translate-x-1/2 -translate-y-1/2" id="hudGear">
        1
      </div>
    </div>
  );
}
