'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useTransform } from 'framer-motion';

// Since framer-motion isn't installed, we'll implement scroll reveal manually
export default function ScrollReveal({ children }: { children: React.ReactNode }) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const FIRE = [0, 0.5, 0.833, 1];

    const setupReveals = (scope: HTMLElement) => {
      const reveals = scope.querySelectorAll<HTMLElement>('[data-reveal]');
      reveals.forEach((el, i) => {
        const delay = Math.round(i * 55 + FIRE[i % 4] * 70);
        el.style.setProperty('--d', `${delay}ms`);
      });
    };

    // Setup delays for all reveal elements
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el, i) => {
      const delay = Math.round(i * 55 + FIRE[i % 4] * 70);
      el.style.setProperty('--d', `${delay}ms`);
    });

    if (reduceMotion) {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        el.classList.add('in');
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      io.observe(el);
    });

    return () => io.disconnect();
  }, [reduceMotion]);

  return <>{children}</>;
}
