'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, site } from '@/content/site';
import Logo from '@/components/Logo';

type Theme = 'light' | 'dark';

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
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

  /* active section highlight on home page */
  useEffect(() => {
    if (!isHome) {
      setActive('');
      return;
    }
    const sections = navLinks
      .filter((l) => l.href.startsWith('#'))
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
  }, [isHome]);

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

  const resolveHref = (href: string) => {
    if (href.startsWith('#')) return isHome ? href : `/${href}`;
    return href;
  };

  const isLinkCurrent = (href: string) => {
    if (href.startsWith('#')) return isHome && active === href ? 'true' : undefined;
    return pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined;
  };

  const isDark = theme === 'dark';

  return (
    <header className="nav-wrap">
      <nav className="nav glass" aria-label="Primary">
        <Link className="brand" href={isHome ? '#main' : '/'} onClick={() => setOpen(false)}>
          <Logo className="brand__mark" />
          {site.name}
        </Link>

        <div className="nav__links">
          {navLinks.map((l) => {
            const href = resolveHref(l.href);
            const current = isLinkCurrent(l.href);
            return l.href.startsWith('#') && isHome ? (
              <a key={l.href} href={href} className="nav__link" aria-current={current}>
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={href} className="nav__link" aria-current={current}>
                {l.label}
              </Link>
            );
          })}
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
          <a className="btn btn--solid btn--sm nav__cta" href={resolveHref('#contact')}>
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
          {navLinks.map((l) => {
            const href = resolveHref(l.href);
            const current = isLinkCurrent(l.href);
            return l.href.startsWith('#') && isHome ? (
              <a
                key={l.href}
                href={href}
                aria-current={current}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.href}
                href={href}
                aria-current={current}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            );
          })}
          <a href={site.resume} target="_blank" rel="noopener noreferrer">
            Résumé (PDF)
          </a>
          <a href={resolveHref('#contact')} onClick={() => setOpen(false)}>
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}
