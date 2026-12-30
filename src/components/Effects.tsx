'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Scroll reveals (staggered per batch) + pointer-tracked glass highlight. */
export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let io: IntersectionObserver | undefined;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting);
          visible.forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            el.style.setProperty('--d', `${Math.min(i, 6) * 60}ms`);
            el.classList.add('in');
            io?.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      els.forEach((el) => io!.observe(el));
    }

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('.glass');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    if (fine && !reduce) document.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      io?.disconnect();
      document.removeEventListener('pointermove', onMove);
    };
  }, [pathname]);

  return null;
}
