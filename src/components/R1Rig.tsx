'use client';

import { useEffect, useState } from 'react';

export default function R1Rig() {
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
      className="r1-rig fixed inset-0 z-[-1] pointer-events-none overflow-hidden"
      id="r1Rig"
      aria-hidden="true"
    >
      <div
        className="r1-rig__road absolute left-[10%] right-[10%] bottom-[22%] h-[2px] bg-[linear-gradient(90deg,transparent_0%_,rgba(10,13,22,.35)_20%_,rgba(10,13,22,.35)_80%_,transparent_100%)] opacity-85 mask-[linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]"
        id="r1Road"
        aria-hidden="true"
      />
      <div
        className="r1-rig__trail absolute h-[2px] rounded-full bg-[linear-gradient(90deg,rgba(30,99,232,0),rgba(77,141,255,.55)_55%,rgba(255,233,201,.65))] opacity-0 transition-opacity duration-200"
        id="r1Trail1"
        style={{ width: '190px' }}
        aria-hidden="true"
      />
      <div
        className="r1-rig__trail absolute h-[2px] rounded-full bg-[linear-gradient(90deg,rgba(30,99,232,0),rgba(77,141,255,.55)_55%,rgba(255,233,201,.65))] opacity-0 transition-opacity duration-200"
        id="r1Trail2"
        style={{ width: '120px' }}
        aria-hidden="true"
      />
      <div
        className="r1-bike-wrap absolute left-1/2 -translate-x-1/2 bottom-[20%] will-change-[transform]"
        id="r1BikeWrap"
        aria-hidden="true"
      >
        <div
          className="r1-bike w-[clamp(170px,24vw,340px)] aspect-[4/3] opacity-90"
          id="r1Bike"
          aria-label="Yamaha R1"
        />
      </div>
    </div>
  );
}
