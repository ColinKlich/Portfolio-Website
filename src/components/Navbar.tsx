'use client';

import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, site } from '@/content/site';
import Logo from '@/components/Logo';

type Theme = 'light' | 'dark';

export default function Navbar() {
  const [theme, setTheme] = useState<Theme | null>(null);
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);

  /* theme: the boot script in layout already applied it; mirror it into state */
  useEffect(() => {
    setTheme((document.documentElement.getAttribute('data-theme') as Theme) || 'light');
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
  };

  /* active section highlight */
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((s): s is HTMLElement => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => {
      if (window.scrollY < 200) setActive('');
    };
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, []);

  /* mobile menu: close on Escape or when resized to desktop */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 921px)');
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const isDark = theme === 'dark';

  return (
    <header className="nav-wrap">
      <nav className="nav glass" aria-label="Primary">
        <a className="brand" href="#main" onClick={() => setOpen(false)}>
          <Logo className="brand__mark" />
          {site.name}
        </a>

        <div className="nav__links">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav__link"
              aria-current={active === l.href ? 'true' : undefined}
            >
              {l.label}
            </a>
          ))}
          <a className="nav__link" href={site.resume} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
        </div>

        <div className="nav__right">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {/* render nothing until mounted to avoid an icon flash/mismatch */}
            {theme === null ? null : isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="btn btn--solid btn--sm nav__cta" href="#contact">
            Get in touch
          </a>
          <button
            type="button"
            className="icon-btn nav__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="mobile-menu glass">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href={site.resume} target="_blank" rel="noopener noreferrer">
            Résumé (PDF)
          </a>
          <a href="#contact" onClick={() => setOpen(false)}>
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}
