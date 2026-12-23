'use client';

import { useEffect, useRef, useState } from 'react';

export default function AnimationController() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      ['r1Rig', 'rail', 'hud', 'slipstream'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      return;
    }

    /* ============================================================
       1. THEME — already handled by inline script in layout
       ============================================================ */

    /* ============================================================
       2. CROSSPLANE STAGGER — handled by ScrollReveal component
       ============================================================ */

    /* ============================================================
       3. SCROLL REVEALS — handled by ScrollReveal component
       ============================================================ */

    /* ============================================================
       4. SPECULAR HIGHLIGHT on glass elements
       ============================================================ */
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canHover && !reduceMotion) {
      document.querySelectorAll<HTMLElement>('[data-glass]').forEach((el) => {
        const moveHandler = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty(
            '--mx',
            `${((e.clientX - r.left) / r.width) * 100}%`
          );
          el.style.setProperty(
            '--my',
            `${((e.clientY - r.top) / r.height) * 100}%`
          );
        };
        el.addEventListener('pointermove', moveHandler);
        return () => el.removeEventListener('pointermove', moveHandler);
      });
    }

    /* ============================================================
       5. NAV SCROLL STATE
       ============================================================ */
    const nav = document.querySelector('.nav');
    let lastY = window.scrollY;
    const scrollHandler = () => {
      const y = window.scrollY;
      if (nav) {
        if (y > 12 && lastY <= 12) nav.classList.add('is-scrolled');
        if (y <= 12 && lastY > 12) nav.classList.remove('is-scrolled');
      }
      lastY = y;
    };
    window.addEventListener('scroll', scrollHandler, { passive: true });

    /* ============================================================
       6. COPY EMAIL
       ============================================================ */
    const copyBtn = document.getElementById('copyEmail') as HTMLButtonElement | null;
    if (copyBtn) {
      const original = copyBtn.textContent?.trim();
      const handleCopy = async () => {
        const email = copyBtn.dataset.email;
        if (!email) return;
        try {
          await navigator.clipboard.writeText(email);
          copyBtn.textContent = 'Copied ✓';
          setTimeout(() => {
            copyBtn.textContent = original;
          }, 1600);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      };
      copyBtn.addEventListener('click', handleCopy);
      return () => copyBtn.removeEventListener('click', handleCopy);
    }

    /* ============================================================
       7. YEAR
       ============================================================ */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

    /* ============================================================
       8. THE RIDE — bike + rail + tach + lean
       ============================================================ */
    const rig = document.getElementById('r1Rig');
    const bikeWrap = document.getElementById('r1BikeWrap');
    const bike = document.getElementById('r1Bike');
    const r1Road = document.getElementById('r1Road');
    const r1Trail1 = document.getElementById('r1Trail1');
    const r1Trail2 = document.getElementById('r1Trail2');

    const rail = document.getElementById('rail');
    const railBike = document.getElementById('railBike');
    const ticksEl = document.getElementById('railTicks');
    const hud = document.getElementById('hud');
    const hudArc = document.getElementById('hudArc') as SVGPathElement | null;
    const hudNeedle = document.getElementById('hudNeedle') as SVGLineElement | null;
    const hudNum = document.getElementById('hudNum');
    const hudGear = document.getElementById('hudGear');
    const slip = document.getElementById('slipstream');
    const sections = [...document.querySelectorAll<HTMLElement>('main section')];

    const MAX_RPM = 13500;
    const REDLINE = 12000;
    const IDLE = 1200;

    let lastScroll = window.scrollY;
    let smoothVel = 0;
    let currentGear = 1;
    let running = true;

    /* rail ticks */
    function buildTicks() {
      if (!ticksEl) return;
      ticksEl.innerHTML = '';
      const max = document.documentElement.scrollHeight - innerHeight;
      sections.forEach((sec) => {
        const t = max > 0 ? sec.offsetTop / max : 0;
        const tick = document.createElement('span');
        tick.className = 'rail__tick';
        tick.style.setProperty('--t', t.toFixed(4));
        tick.dataset.label = sec.id || '';
        tick.dataset.pos = t.toFixed(4);
        ticksEl.appendChild(tick);
      });
    }

    /* lean section headers */
    function updateLean() {
      const vh = innerHeight;
      sections.forEach((s) => {
        const r = s.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const p = (center - vh / 2) / vh;
        const lean = Math.max(-1, Math.min(1, -p * 1.4));
        s.style.setProperty('--lean', lean.toFixed(3));
      });
    }

    /* position the bike based on scroll progress */
    function positionBike(prog: number, vel: number) {
      const vw = innerWidth;
      const vh = innerHeight;
      const bikeW =
        bike?.offsetWidth || Math.min(340, Math.max(170, vw * 0.24));
      const bikeH = bikeW * 0.75; /* aspect 4/3 */

      // Horizontal drive: starts left-of-center, advances right as you scroll
      const xBase = vw * 0.18 + prog * vw * 0.55;
      // Vertical: lower middle of the page
      const yBase = vh * 0.80 - bikeH * 0.5;

      if (bikeWrap) {
        bikeWrap.style.left = `${Math.max(
          -bikeW * 0.25,
          Math.min(vw - bikeW * 0.75, xBase)
        )}px`;
        bikeWrap.style.top = `${yBase}px`;
      }

      if (r1Road) {
        r1Road.style.top = `${(yBase + bikeH * 0.10).toFixed(1)}px`;
      }

      // Speed trails behind the bike (to the left, since bike faces right)
      const tailX =
        Math.max(-bikeW * 0.25, Math.min(vw - bikeW * 0.75, xBase)) -
        bikeW * 0.05;
      if (r1Trail1) {
        r1Trail1.style.left = `${Math.max(0, tailX - 190)}px`;
        r1Trail1.style.top = `${(yBase + bikeH * 0.45).toFixed(1)}px`;
      }
      if (r1Trail2) {
        r1Trail2.style.left = `${Math.max(0, tailX - 120)}px`;
        r1Trail2.style.top = `${(yBase + bikeH * 0.60).toFixed(1)}px`;
      }

      return { xBase, yBase, bikeW, bikeH };
    }

    function frame() {
      if (!running) return;

      const y = window.scrollY;
      const v = Math.abs(y - lastScroll);
      lastScroll = y;
      smoothVel += (v - smoothVel) * 0.14;

      const max = document.documentElement.scrollHeight - innerHeight;
      const prog = max > 0 ? Math.min(1, y / max) : 0;

      /* tach */
      const rpm = Math.min(MAX_RPM, IDLE + smoothVel * 185);
      const pct = rpm / MAX_RPM;

      if (hudArc) hudArc.style.strokeDashoffset = String(100 * (1 - pct));
      if (hudNeedle)
        hudNeedle.setAttribute(
          'transform',
          `rotate(${-90 + pct * 180} 50 58)`
        );
      if (hudNum) hudNum.textContent = String(Math.round(rpm / 100) * 100);

      const isHot = rpm > REDLINE || smoothVel > 30;
      if (hud) hud.classList.toggle('is-redline', rpm > REDLINE);
      if (rig) rig.classList.toggle('is-fast', isHot);

      /* gears */
      const gear = Math.min(6, Math.floor(prog * 6) + 1);
      if (gear !== currentGear && hud) {
        currentGear = gear;
        if (hudGear) hudGear.textContent = String(gear);
        hud.classList.remove('is-shift');
        void hud.offsetWidth;
        hud.classList.add('is-shift');
      }

      /* spin speed scales with velocity */
      const spinDur = Math.max(
        0.16,
        0.72 - Math.min(1, smoothVel / 55) * 0.52
      );
      document.documentElement.style.setProperty(
        '--spin-dur',
        spinDur.toFixed(2) + 's'
      );

      /* bike */
      const pos = positionBike(prog, smoothVel);

      /* trails react to velocity */
      const trailOpacity = Math.min(1, smoothVel / 36) * 0.85;
      if (r1Trail1) r1Trail1.style.opacity = String(trailOpacity);
      if (r1Trail2)
        r1Trail2.style.opacity = String(trailOpacity * 0.65);

      /* rail */
      if (rail) rail.style.setProperty('--p', prog.toFixed(4));
      if (rail) rail.classList.toggle('is-fast', smoothVel > 28);

      /* slipstream — top speed bar */
      if (slip)
        slip.style.opacity = String(Math.min(1, smoothVel / 42) * 0.9);

      /* HUD live */
      if (hud && y > 120) hud.classList.add('is-live');

      /* ticks */
      if (ticksEl) {
        ticksEl.querySelectorAll<HTMLElement>('.rail__tick').forEach((t) => {
          const tp = parseFloat(t.dataset.pos || '0');
          t.classList.toggle('is-near', Math.abs(tp - prog) < 0.09);
        });
      }

      updateLean();

      requestAnimationFrame(frame);
    }

    function boot() {
      buildTicks();
      updateLean();
      positionBike(0, 0);
      requestAnimationFrame(frame);
    }

    boot();

    let resizeT: number;
    const resizeHandler = () => {
      clearTimeout(resizeT);
      resizeT = window.setTimeout(() => {
        buildTicks();
        const max = document.documentElement.scrollHeight - innerHeight;
        const prog = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        positionBike(prog, 0);
      }, 160);
    };
    window.addEventListener('resize', resizeHandler);

    const visHandler = () => {
      running = !document.hidden;
      if (running) {
        lastScroll = window.scrollY;
        requestAnimationFrame(frame);
      }
    };
    document.addEventListener('visibilitychange', visHandler);

    return () => {
      window.removeEventListener('scroll', scrollHandler);
      window.removeEventListener('resize', resizeHandler);
      document.removeEventListener('visibilitychange', visHandler);
      cancelAnimationFrame(0);
    };
  }, [reduceMotion]);

  return null;
}
