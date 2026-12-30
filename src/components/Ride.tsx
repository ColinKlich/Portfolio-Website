'use client';

import { useEffect, useRef } from 'react';

/* --------------------------------------------------------------------------
   Drivetrain model. Scroll velocity is the throttle; the bike cruises in 1st
   when you're reading and climbs through the gears when you scroll fast.
   -------------------------------------------------------------------------- */
const IDLE = 1150;
const MAX_RPM = 14000;
const RED_FROM = 12000;
const SHIFT_UP = 12200;
const SHIFT_DOWN = 5600;
const CRUISE_MPH = 14;
const TOP_MPH = 186;
/* mph at MAX_RPM per gear (index 0 unused) */
const GEAR_TOP = [0, 62, 88, 110, 132, 156, 186];
/* road pixels per mph per ms */
const PX_PER_MPH_MS = 0.0045;

/* tach geometry (viewBox 0 0 200 200) */
const CX = 100;
const CY = 100;
const R = 84;
const START = 135; // degrees, clockwise from +x
const SWEEP = 270;
const rpmToDeg = (rpm: number) => START + (Math.min(rpm, MAX_RPM) / MAX_RPM) * SWEEP;
const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [
    Number((CX + r * Math.cos(a)).toFixed(3)),
    Number((CY + r * Math.sin(a)).toFixed(3)),
  ] as const;
};
const arc = (fromDeg: number, toDeg: number, r: number) => {
  const [x1, y1] = polar(fromDeg, r);
  const [x2, y2] = polar(toDeg, r);
  const large = toDeg - fromDeg > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

const TRACK = arc(START, START + SWEEP, R);
const RED_ARC = arc(rpmToDeg(RED_FROM), START + SWEEP, R);
const LED_FROM = 9400;
const LED_STEP = 600;
const LEDS = 5;

const ticks = Array.from({ length: 29 }, (_, i) => {
  const rpm = i * 500;
  const major = i % 2 === 0;
  const deg = rpmToDeg(rpm);
  const [x1, y1] = polar(deg, major ? 70 : 73);
  const [x2, y2] = polar(deg, 77);
  return { rpm, major, x1, y1, x2, y2 };
});
const numerals = Array.from({ length: 15 }, (_, k) => {
  const [x, y] = polar(rpmToDeg(k * 1000), 60);
  return { k, x, y };
});

const smooth = (dt: number, tau: number) => 1 - Math.exp(-dt / tau);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function Ride() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const tachRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const gearRef = useRef<SVGTextElement>(null);
  const speedRef = useRef<SVGTextElement>(null);
  const rpmRef = useRef<SVGTextElement>(null);
  const ledRefs = useRef<(SVGCircleElement | null)[]>([]);
  const miniGearRef = useRef<HTMLSpanElement>(null);
  const miniFillRef = useRef<HTMLSpanElement>(null);
  const miniSpeedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const tach = tachRef.current;
    if (!scene || !tach) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;

    let raf = 0;
    let last = performance.now();
    let born = last;
    let lastY = window.scrollY;
    let vel = 0; // smoothed |px/ms|
    let speed = 0; // mph
    let prevSpeed = 0;
    let gear = 0; // 0 = neutral
    let rpm = IDLE;
    let shownRpm = IDLE;
    let dist = 0;
    let wheel = 0;
    let surge = 0;
    let pitch = 0;
    let shownGear = '';
    let shownSpeed = '';
    let shownRpmText = '';
    const readFloor = () =>
      parseFloat(getComputedStyle(scene).getPropertyValue('--scene-floor')) || 0.5;
    let floor = readFloor();
    const rider = scene.querySelector<HTMLElement>('.rider');
    let bikeW = rider?.offsetWidth ?? 400;
    const onResize = () => {
      bikeW = rider?.offsetWidth ?? bikeW;
    };
    window.addEventListener('resize', onResize, { passive: true });
    const themeObserver = new MutationObserver(() => {
      floor = readFloor();
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const setStatic = () => {
      const vw = window.innerWidth;
      scene.style.setProperty('--x', `${vw * 0.5}px`); // reduced motion: parked center
      scene.style.setProperty('--o', '1');
    };

    const writeGear = (g: number) => {
      const txt = g === 0 ? 'N' : String(g);
      if (txt !== shownGear && gearRef.current) {
        gearRef.current.textContent = txt;
        if (miniGearRef.current) miniGearRef.current.textContent = txt;
        if (shownGear !== '') {
          tach.classList.remove('is-shift');
          void tach.getBoundingClientRect();
          tach.classList.add('is-shift');
        }
        shownGear = txt;
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(64, now - last || 16);
      last = now;

      /* --- throttle from scroll ------------------------------------------ */
      const y = window.scrollY;
      const instant = Math.abs(y - lastY) / dt;
      lastY = y;
      vel += (instant - vel) * smooth(dt, 110);

      const age = now - born;
      const launch = clamp((age - 700) / 1400, 0, 1); // idle in N, then pull away
      const throttle = Math.pow(clamp(vel / 5, 0, 1), 0.85);
      const target = CRUISE_MPH * launch + throttle * (TOP_MPH - CRUISE_MPH);
      speed += (target - speed) * smooth(dt, target > speed ? 420 : 1100);

      /* --- gearbox ------------------------------------------------------- */
      if (gear === 0 && launch > 0) gear = 1;
      const rpmIn = (g: number) => IDLE + (speed / GEAR_TOP[g]) * (MAX_RPM - IDLE);
      if (gear > 0) {
        if (rpmIn(gear) > SHIFT_UP && gear < 6) gear += 1;
        else if (rpmIn(gear) < SHIFT_DOWN && gear > 1) gear -= 1;
        rpm = clamp(rpmIn(gear), IDLE, MAX_RPM - 150);
      } else {
        rpm = IDLE;
      }
      rpm += Math.sin(now / 47) * 35; // idle lope
      shownRpm += (rpm - shownRpm) * smooth(dt, 55);
      writeGear(gear);

      /* --- tach ---------------------------------------------------------- */
      const deg = rpmToDeg(shownRpm);
      needleRef.current?.setAttribute('transform', `rotate(${deg.toFixed(2)} ${CX} ${CY})`);
      if (fillRef.current) {
        fillRef.current.style.strokeDashoffset = String(100 - (shownRpm / MAX_RPM) * 100);
      }
      if (miniFillRef.current) {
        miniFillRef.current.style.transform = `scaleX(${(shownRpm / MAX_RPM).toFixed(3)})`;
      }
      const mph = String(Math.round(speed));
      if (mph !== shownSpeed && speedRef.current) {
        speedRef.current.textContent = `${mph} MPH`;
        if (miniSpeedRef.current) miniSpeedRef.current.textContent = `${mph} mph`;
        shownSpeed = mph;
      }
      const rpmText = (Math.round(shownRpm / 100) * 100).toLocaleString('en-US');
      if (rpmText !== shownRpmText && rpmRef.current) {
        rpmRef.current.textContent = `${rpmText} RPM`;
        shownRpmText = rpmText;
      }
      ledRefs.current.forEach((led, i) => {
        if (!led) return;
        led.classList.toggle('is-lit', shownRpm >= LED_FROM + i * LED_STEP);
        led.classList.toggle('is-hot', i >= LEDS - 2);
      });
      tach.classList.toggle('is-flash', shownRpm >= SHIFT_UP - 250);
      if (age > 400) tach.classList.add('is-on');

      /* --- scene --------------------------------------------------------- */
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const max = Math.max(1, root.scrollHeight - vh);
      const prog = clamp(y / max, 0, 1);
      const speed01 = speed / TOP_MPH;

      const accel = (speed - prevSpeed) / dt; // mph per ms
      prevSpeed = speed;
      surge += (clamp(speed01 * 0.06, 0, 0.06) - surge) * smooth(dt, 500);
      pitch += (clamp(-accel * 120, -2.2, 1.4) - pitch) * smooth(dt, 160);

      /* ride left→right across the page; keep the whole bike on screen */
      const minX = bikeW / 2 + 12;
      const maxX = Math.max(minX, vw - bikeW / 2 - 12);
      const x = clamp(vw * (0.5 + prog * 0.24 + surge), minX, maxX);
      dist += speed * PX_PER_MPH_MS * dt;
      wheel = (wheel + speed * dt * 0.06) % 360;
      const bob = Math.sin(now / 140) * (0.6 + speed01 * 1.4);

      /* fade the bike back once you're past the hero so copy stays legible */
      const o = 1 - clamp((y - vh * 0.35) / (vh * 0.6), 0, 1) * (1 - floor);

      const s = scene.style;
      s.setProperty('--x', `${x.toFixed(1)}px`);
      s.setProperty('--lane', `${(dist % 96).toFixed(1)}px`);
      s.setProperty('--wheel', `${wheel.toFixed(1)}deg`);
      s.setProperty('--blur', clamp((speed - 20) / 90, 0, 1).toFixed(3));
      s.setProperty('--speed', speed01.toFixed(3));
      s.setProperty('--pitch', `${pitch.toFixed(2)}deg`);
      s.setProperty('--bob', `${bob.toFixed(2)}px`);
      s.setProperty('--o', o.toFixed(3));

      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches || document.hidden) {
        if (reduce.matches) setStatic();
        return;
      }
      last = performance.now();
      lastY = window.scrollY;
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => start();
    const onMotion = () => {
      born = performance.now();
      start();
    };

    start();
    document.addEventListener('visibilitychange', onVisibility);
    reduce.addEventListener('change', onMotion);
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      reduce.removeEventListener('change', onMotion);
    };
  }, []);

  return (
    <>
      <div className="scene" ref={sceneRef} aria-hidden="true">
        <div className="ambient">
          <div className="ambient__blue" />
          <div className="ambient__beam" />
          <div className="ambient__ember" />
        </div>

        <div className="scene__stage">
          <div className="road">
            <div className="road__surface" />
            <div className="road__far" />
            <div className="road__lane" />
            <div className="road__near" />
          </div>

          <div className="rider">
            <div className="streaks">
              <span />
              <span />
              <span />
            </div>
            <div className="rider__shadow" />
            <div className="rider__body">
              <div className="rider__beam" />
              <div className="rider__tail" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="rider__img"
                src="/images/r1.webp"
                width={960}
                height={629}
                alt=""
                decoding="async"
                fetchPriority="high"
                draggable={false}
              />
              <div className="rider__wheel rider__wheel--rear" />
              <div className="rider__wheel rider__wheel--front" />
            </div>
          </div>
        </div>
      </div>

      <div className="tach" ref={tachRef} aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs>
            <linearGradient id="tachGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#0b3b9e" />
              <stop offset="70%" stopColor="#4d8dff" />
              <stop offset="100%" stopColor="#ff4d5e" />
            </linearGradient>
          </defs>

          <path className="tach__track" d={TRACK} />
          <path className="tach__red" d={RED_ARC} />
          <path className="tach__fill" d={TRACK} pathLength={100} ref={fillRef} />

          {ticks.map((t) => (
            <line
              key={t.rpm}
              className={`tach__tick${t.major ? ' tach__tick--major' : ''}${t.rpm >= RED_FROM ? ' tach__tick--red' : ''}`}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
            />
          ))}
          {numerals.map((n) => (
            <text
              key={n.k}
              className={`tach__num${n.k * 1000 >= RED_FROM ? ' tach__num--red' : ''}`}
              x={n.x}
              y={n.y}
            >
              {n.k}
            </text>
          ))}

          {Array.from({ length: LEDS }, (_, i) => (
            <circle
              key={i}
              className="tach__led"
              cx={CX - 20 + i * 10}
              cy={74}
              r={3}
              ref={(el) => {
                ledRefs.current[i] = el;
              }}
            />
          ))}

          <text className="tach__label" x={CX} y={90}>
            GEAR
          </text>
          <text className="tach__gear" x={CX} y={112} ref={gearRef}>
            N
          </text>
          <text className="tach__speed" x={CX} y={146} ref={speedRef}>
            0 MPH
          </text>
          <text className="tach__label" x={CX} y={182} ref={rpmRef}>
            1,200 RPM
          </text>

          <g ref={needleRef} transform={`rotate(${START} ${CX} ${CY})`}>
            <line className="tach__needle" x1={CX + 44} y1={CY} x2={CX + 80} y2={CY} />
          </g>
        </svg>
        <div className="tach-mini">
          <span className="tach-mini__gear" ref={miniGearRef}>
            N
          </span>
          <span className="tach-mini__bar">
            <span className="tach-mini__fill" ref={miniFillRef} style={{ display: 'block' }} />
          </span>
          <span ref={miniSpeedRef}>0 mph</span>
        </div>
      </div>
    </>
  );
}
