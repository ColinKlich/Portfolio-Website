import { ArrowUpRight, Instagram, Play, Youtube } from 'lucide-react';
import { igTiles, site, videos } from '@/content/site';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function ContentHub() {
  return (
    <section className="section" id="content" aria-labelledby="content-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow" data-reveal>
            Content
          </p>
          <h2 id="content-title" className="h2" data-reveal>
            Tech, AI, money, and the messy bits.
          </h2>
          <p className="lede" data-reveal>
            Educational, never boring. Videos and posts about building things, understanding AI,
            and figuring out money, plus the real-life challenges behind all of it.
          </p>
        </div>

        <div className="hub">
          <div className="hub__panel glass" data-reveal>
            <div className="hub__head">
              <h3>
                <Youtube size={20} aria-hidden="true" /> YouTube
              </h3>
              <a className="text-link" href={site.links.youtube} {...ext}>
                View channel <ArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            {videos.map((v) => (
              <a key={v.title} className="vid" href={site.links.youtube} {...ext}>
                <span className="vid__thumb" data-hue={v.hue} aria-hidden="true">
                  <span className="vid__play">
                    <Play size={13} fill="currentColor" />
                  </span>
                </span>
                <span>
                  <span className="vid__t" style={{ display: 'block' }}>
                    {v.title}
                  </span>
                  <span className="vid__m" style={{ display: 'block' }}>
                    {v.meta}
                  </span>
                </span>
              </a>
            ))}
          </div>

          <div className="hub__panel glass" data-reveal>
            <div className="hub__head">
              <h3>
                <Instagram size={20} aria-hidden="true" /> Instagram
              </h3>
              <a className="text-link" href={site.links.instagram} {...ext}>
                View profile <ArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            <div className="ig">
              {igTiles.map((t) => (
                <a
                  key={t}
                  className="tile"
                  href={site.links.instagram}
                  {...ext}
                  aria-label={`${t} posts on Instagram (opens in a new tab)`}
                >
                  <span aria-hidden="true">{t}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
