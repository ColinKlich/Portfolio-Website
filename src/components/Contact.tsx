'use client';

import { useRef, useState } from 'react';
import { Check, Copy, Github, Instagram, Mail, Youtube } from 'lucide-react';
import { site } from '@/content/site';

const socials = [
  { href: site.links.amazon, label: 'Amazon' },
  { href: site.links.github, label: 'GitHub', icon: Github },
  { href: site.links.youtube, label: 'YouTube', icon: Youtube },
  { href: site.links.instagram, label: 'Instagram', icon: Instagram },
  { href: site.links.medium, label: 'Blog' },
  { href: site.links.alignlee, label: 'Alignlee' },
  { href: site.links.twostrokemix, label: 'twostrokemix' },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section className="section section--tight" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact glass" data-reveal>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let&apos;s build something.</h2>
          <p>A custom SaaS, a collaboration, or just a good question. My inbox is open.</p>

          <div className="contact__actions">
            <a className="btn btn--solid" href={`mailto:${site.email}`}>
              <Mail size={16} aria-hidden="true" />
              {site.email}
            </a>
            <button type="button" className="btn btn--ghost" onClick={copy}>
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>

          <ul className="socials">
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {Icon && <Icon size={16} aria-hidden="true" />}
                  {label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
