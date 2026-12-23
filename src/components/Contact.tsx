'use client';

import { useEffect, useRef } from 'react';

export default function Contact() {
  const copyBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const btn = copyBtnRef.current;
    if (!btn) return;
    const original = btn.textContent?.trim();
    const handleClick = async () => {
      const email = btn.dataset.email;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = 'Copied ✓';
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    };
    btn.addEventListener('click', handleClick);
    return () => btn.removeEventListener('click', handleClick);
  }, []);

  return (
    <section className="section section--tight py-22.5" id="contact">
      <div className="wrap relative z-2">
        <div className="contact-card glass p-14 px-11 rounded-[32px] text-center mt-9 z-2" data-glass data-reveal>
          <h2 className="text-[clamp(30px,4.2vw,48px)] letter-spacing-tight" data-reveal>
            Let&apos;s build something.
          </h2>
          <p className="mt-4.5 mx-auto text-ink-2 text-[16.5px] max-w-44ch leading-[1.55]" data-reveal>
            Custom SaaS, a collaboration, or just a good question —
            my inbox is open.
          </p>

          <div className="contact__actions flex gap-2.5 justify-center mt-8.5 flex-wrap">
            <button
              ref={copyBtnRef}
              className="btn btn--solid"
              id="copyEmail"
              data-email="hello@colinklich.com"
              data-reveal
            >
              hello@colinklich.com
            </button>
            <a
              href="https://youtube.com/@colinklich"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              data-reveal
            >
              YouTube ↗
            </a>
          </div>

          <div className="socials flex gap-2 justify-center mt-7.5 flex-wrap" data-reveal>
            <a
              href="https://instagram.com/colinklich"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-ink-2 px-2 py-1 rounded-full shadow-[inset_0_0_0_1px_var(--line)] transition-all hover:text-ink hover:shadow-[inset_0_0_0_1px_rgba(10,13,22,0.2)] hover:-translate-y-[1px]"
            >
              Instagram
            </a>
            <a
              href="https://youtube.com/@colinklich"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-ink-2 px-2 py-1 rounded-full shadow-[inset_0_0_0_1px_var(--line)] transition-all hover:text-ink hover:shadow-[inset_0_0_0_1px_rgba(10,13,22,0.2)] hover:-translate-y-[1px]"
            >
              YouTube
            </a>
            <a
              href="https://github.com/colinklich"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-ink-2 px-2 py-1 rounded-full shadow-[inset_0_0_0_1px_var(--line)] transition-all hover:text-ink hover:shadow-[inset_0_0_0_1px_rgba(10,13,22,0.2)] hover:-translate-y-[1px]"
            >
              GitHub
            </a>
            <a
              href="https://alignlee.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-ink-2 px-2 py-1 rounded-full shadow-[inset_0_0_0_1px_var(--line)] transition-all hover:text-ink hover:shadow-[inset_0_0_0_1px_rgba(10,13,22,0.2)] hover:-translate-y-[1px]"
            >
              Alignlee
            </a>
            <a
              href="https://twostrokemix.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-ink-2 px-2 py-1 rounded-full shadow-[inset_0_0_0_1px_var(--line)] transition-all hover:text-ink hover:shadow-[inset_0_0_0_1px_rgba(10,13,22,0.2)] hover:-translate-y-[1px]"
            >
              twostrokemix
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
