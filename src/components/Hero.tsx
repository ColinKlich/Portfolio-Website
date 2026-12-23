import { ArrowUpRight, Briefcase, Fuel, Users } from 'lucide-react';
import { site } from '@/content/site';

const rows = [
  {
    href: site.links.alignlee,
    name: 'Alignlee.com',
    meta: 'Free planning poker',
    icon: Users,
    external: true,
  },
  {
    href: site.links.twostrokemix,
    name: 'twostrokemix.org',
    meta: '2-stroke oil mix calculator',
    icon: Fuel,
    external: true,
  },
  {
    href: '#saas',
    name: 'Custom SaaS',
    meta: 'Open for the right client',
    icon: Briefcase,
    external: false,
    red: true,
  },
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div>
          <p className="eyebrow" data-enter style={{ "--i": 0 } as React.CSSProperties}>
            Software engineer · Writer · Creator
          </p>
          <h1 id="hero-title" className="hero__title" data-enter style={{ "--i": 1 } as React.CSSProperties}>
            I build software, write books, and make <em>content that&apos;s actually fun.</em>
          </h1>
          <p className="hero__sub" data-enter style={{ "--i": 2 } as React.CSSProperties}>
            Tech, personal finance, and small-engine tools: the building, the money, and the messy
            parts in between. Currently shipping Alignlee and twostrokemix.
          </p>
          <div className="hero__cta" data-enter style={{ "--i": 3 } as React.CSSProperties}>
            <a className="btn btn--solid" href="#work">
              See my work
            </a>
            <a className="btn btn--glass" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <aside className="status glass" aria-label="Currently building" data-enter style={{ "--i": 4 } as React.CSSProperties}>
          <div className="status__label">
            <span>Currently building</span>
            <span className="live">Live</span>
          </div>
          {rows.map(({ href, name, meta, icon: Icon, external, red }) => (
            <a
              key={name}
              className="status__row"
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className={`status__icon${red ? ' status__icon--red' : ''}`} aria-hidden="true">
                <Icon size={18} />
              </span>
              <span>
                <span className="status__name">{name}</span>
                <span className="status__meta">{meta}</span>
              </span>
              <ArrowUpRight className="status__arrow" size={18} aria-hidden="true" />
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          ))}
        </aside>
      </div>
    </section>
  );
}
