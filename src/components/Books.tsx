import { ArrowUpRight } from 'lucide-react';
import { books, site } from '@/content/site';

export default function Books() {
  return (
    <section className="section" id="books" aria-labelledby="books-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="eyebrow" data-reveal>
              Writing
            </p>
            <h2 id="books-title" className="h2" data-reveal>
              Books.
            </h2>
            <p className="lede" data-reveal>
              Long-form is where the ideas get room to breathe. Published work lives on Amazon; here&apos;s
              what&apos;s on the desk now.
            </p>
          </div>
          <a
            className="btn btn--glass"
            href={site.links.amazon}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
          >
            Amazon author page
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <div className="books">
          {books.map((b) => (
            <article key={b.title} className="book glass lift" data-reveal>
              {b.cover && (
                <div className="book__cover" data-reveal>
                  <img
                    src={b.cover}
                    alt={b.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}
              <span className="badge">{b.status}</span>
              <h3>{b.title}</h3>
              <p className="book__premise">{b.premise}</p>
              <blockquote>&ldquo;{b.excerpt}&rdquo;</blockquote>
              <div className="progress">
                <div
                  className="progress__track"
                  role="progressbar"
                  aria-label={`${b.title} progress`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={b.progress}
                >
                  <div className="progress__fill" style={{ width: `${b.progress}%` }} />
                </div>
                <div className="progress__meta">
                  <span>{b.progressLabel}</span>
                  <span>{b.progress}%</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
