'use client';

import { useEffect, useState } from 'react';

export default function Ambient() {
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
    <div className="ambient fixed inset-0 z-[-2] overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="ambient__blue absolute top-[-32vh] right-[-18vw] w-[min(1150px,120vw)] h-[min(1150px,120vw)] bg-[radial-gradient(circle_at_50%_50%,rgba(77,141,255,.50)_0%,rgba(30,99,232,.26)_30%,rgba(30,99,232,.08)_52%,rgba(30,99,232,0)_70%)] blur-[30px] will-change-[transform] animate-drift"
      />
      <div
        className="ambient__beam absolute top-[-20vh] left-[16vw] w-[72vw] h-[105vh] bg-[linear-gradient(102deg,rgba(255,233,201,.32)_0%,rgba(255,233,201,.11)_38%,rgba(255,233,201,0)_66%)] rotate-[-7deg] blur-[46px] will-change-[transform,opacity] animate-breathe"
      />
      <div
        className="ambient__ember absolute bottom-[-38vh] left-[-22vw] w-[min(900px,110vw)] h-[min(900px,110vw)] bg-[radial-gradient(circle_at_50%_50%,rgba(224,40,60,.20)_0%,rgba(224,40,60,.08)_34%,rgba(224,40,60,0)_68%)] blur-[34px] will-change-[transform] animate-drift"
        style={{ animationDirection: 'alternate-reverse', animationDuration: '36s' }}
      />
    </div>
  );
}
