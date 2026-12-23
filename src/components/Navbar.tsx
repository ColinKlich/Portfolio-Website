'use client';

import { useEffect, useState, useRef } from 'react';
import { Sun, Moon, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#books', label: 'Books' },
  { href: '#content', label: 'Content' },
  { href: '#saas', label: 'SaaS' },
  { href: '#about', label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const themeToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    themeToggleRef.current?.setAttribute(
      'aria-label',
      next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
    themeToggleRef.current?.setAttribute('aria-pressed', next === 'dark');
    try {
      localStorage.setItem('theme', next);
    } catch {}
  };

  return (
    <div className="sticky top-0 z-50 pb-3">
      <nav
        ref={navRef}
        className={`glass mx-auto max-w-[1120px] flex items-center gap-4.5 px-6 py-2.25 rounded-full transition-all duration-300 ${
          scrolled ? 'shadow-nav-scrolled' : ''
        }`}
      >
        <Link href="#top" className="brand">
          Colin Klich
        </Link>
        <div className="nav__links ml-auto hidden md:flex gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-medium text-ink-2 px-3 py-1.75 rounded-full transition-colors hover:text-ink hover:bg-white/55"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/ColinKlichResume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-ink-2 px-3 py-1.75 rounded-full transition-colors hover:text-ink hover:bg-white/55"
          >
            Resume
          </a>
          <a
            href="https://medium.com/@colinklich23"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-ink-2 px-3 py-1.75 rounded-full transition-colors hover:text-ink hover:bg-white/55"
          >
            Blog
          </a>
        </div>
        <div className="nav__right flex items-center gap-2 ml-2">
          <button
            ref={themeToggleRef}
            className="w-9 h-9 rounded-full grid place-items-center border-none cursor-pointer font-swan text-ink transition-all duration-300 hover:-translate-y-[1px] active:scale-94"
            onClick={toggleTheme}
            aria-label="Switch to dark mode"
            aria-pressed="false"
            title="Toggle theme"
          >
            <svg
              className="icon-sun hidden w-4 h-4"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
            <svg
              className="icon-moon w-4 h-4"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
          <Link
            href="#contact"
            className="btn btn--solid btn--sm"
          >
            Get in touch
          </Link>
        </div>
      </nav>
    </div>
  );
}
