import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { books, getBookAmazonCta, getBookAmazonUrl } from '@/content/books';
import { site } from '@/content/site';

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
              Long-form is where the ideas get room to breathe. Read an opening excerpt from any
              book here, or head straight to Amazon.
            </p>
          </div>
          <div className="sec-head__actions" data-reveal>
            <Link className="btn btn--solid" href="/books">
              All {books.length} books
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              className="btn btn--glass"
              href={site.links.amazon}
              target="_blank"
              rel="noopener noreferrer"
            >
              Amazon author page
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="books">
          {books.map((b) => (
            <article key={b.slug} className="book glass lift" data-reveal>
              <Link href={`/books/${b.slug}`} className="book__cover">
                <img
                  src={b.cover}
                  alt={b.coverAlt}
                  width={180}
                  height={270}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <div className="book-card__meta">
                <span className="badge badge--inline">
                  {b.series ? `${b.series.name} · Book ${b.series.bookNumber}` : b.genre}
                </span>
                <span className="book-card__stat">{b.wordCount}</span>
              </div>
              <h3>
                <Link href={`/books/${b.slug}`}>{b.shortTitle}</Link>
              </h3>
              {b.subtitle && !b.series && <p className="book-card__sub">{b.subtitle}</p>}
              <p className="book__premise">{b.premise}</p>
              <blockquote>&ldquo;{b.excerpt}&rdquo;</blockquote>
              <div className="book-card__actions">
                <Link className="btn btn--solid btn--sm" href={`/books/${b.slug}`}>
                  <BookOpen size={15} aria-hidden="true" />
                  Read excerpt
                </Link>
                <a
                  className="btn btn--ghost btn--sm"
                  href={getBookAmazonUrl(b)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {getBookAmazonCta(b)}
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
