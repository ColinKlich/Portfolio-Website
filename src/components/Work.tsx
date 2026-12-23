'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { featured, projects } from '@/content/site';

const INITIAL = 6;

export default function Work() {
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? projects : projects.slice(0, INITIAL);

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow" data-reveal>
            Side projects
          </p>
          <h2 id="work-title" className="h2" data-reveal>
            Things I&apos;ve shipped.
          </h2>
          <p className="lede" data-reveal>
            Two live products, a dozen archived projects, and whatever I&apos;m breaking at the
            moment.
          </p>
        </div>

        <div className="featured">
          {featured.map((f) => (
            <article key={f.name} className="feature glass lift" data-reveal>
              <p className="feature__kicker">{f.kicker}</p>
              <h3>{f.name}</h3>
              <p>{f.description}</p>
              <div className="feature__foot">
                <ul className="tags" aria-label="Built with">
                  {f.tags.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
                <a className="btn btn--solid" href={f.href} target="_blank" rel="noopener noreferrer">
                  {f.cta}
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="archive">
          <div className="sec-head">
            <p className="eyebrow" data-reveal>
              Archive
            </p>
            <h2 className="h2" data-reveal>
              Projects from the archives.
            </h2>
            <p className="lede" data-reveal>
              Earlier builds across security, AI, full-stack web, and machine learning. Some have
              live demos; most are open source.
            </p>
          </div>

          <div className="projects" id="archive-list">
            {list.map((p, i) => (
              <article
                key={p.title}
                className="project glass lift"
                {...(i < INITIAL ? { 'data-reveal': '' } : {})}
              >
                <div className="project__media">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 360px"
                  />
                </div>
                <div className="project__body">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <ul className="tags" aria-label="Built with">
                    {p.tags.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="project__links">
                    <a
                      className="btn btn--ghost btn--sm"
                      href={p.ghLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} source on GitHub (opens in a new tab)`}
                    >
                      <Github size={15} aria-hidden="true" />
                      Code
                    </a>
                    {p.demoLink && (
                      <a
                        className="btn btn--glass btn--sm"
                        href={p.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} live demo (opens in a new tab)`}
                      >
                        Demo
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {projects.length > INITIAL && (
            <div className="archive__more">
              <button
                type="button"
                className="btn btn--glass"
                aria-expanded={showAll}
                aria-controls="archive-list"
                onClick={() => setShowAll((s) => !s)}
              >
                {showAll ? 'Show fewer' : `Show all ${projects.length} projects`}
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  style={{ transform: showAll ? 'rotate(180deg)' : undefined, transition: 'transform .25s' }}
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
