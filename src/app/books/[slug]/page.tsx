import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2 } from 'lucide-react';
import AmbientBackdrop from '@/components/AmbientBackdrop';
import Effects from '@/components/Effects';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { site } from '@/content/site';
import {
  AMAZON_AUTHOR_URL,
  SITE_URL,
  books,
  getBookAmazonCta,
  getBookAmazonUrl,
  getBookBySlug,
  getRelatedBooks,
  getSeriesBooks,
  serializeJsonLd,
} from '@/content/books';

export const dynamicParams = false;

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return {};

  const canonical = `/books/${book.slug}`;
  const description = `${book.premise} Read the opening excerpt and find it on Amazon.`;

  return {
    title: `${book.shortTitle} — Excerpt & Details`,
    description,
    keywords: book.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${book.title} | ${site.name}`,
      description,
      url: `${SITE_URL}${canonical}`,
      type: 'book',
      authors: [site.name],
      ...(book.isbn ? { isbn: book.isbn } : {}),
      images: [
        {
          url: book.cover,
          alt: book.coverAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${book.shortTitle} by ${site.name}`,
      description: book.excerpt,
      images: [book.cover],
    },
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

  const amazonUrl = getBookAmazonUrl(book);
  const amazonCta = getBookAmazonCta(book);
  const seriesBooks = book.series ? getSeriesBooks(book.series.id) : [];
  const prevBook =
    book.series && book.series.bookNumber > 1
      ? seriesBooks.find((b) => b.series?.bookNumber === book.series!.bookNumber - 1)
      : undefined;
  const nextBook =
    book.series && book.series.bookNumber < book.series.totalBooks
      ? seriesBooks.find((b) => b.series?.bookNumber === book.series!.bookNumber + 1)
      : undefined;
  const related = getRelatedBooks(book).slice(0, 3);
  const pageUrl = `${SITE_URL}/books/${book.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Book',
        '@id': `${pageUrl}#book`,
        name: book.title,
        alternateName: book.shortTitle,
        description: book.description.join(' '),
        image: book.cover,
        url: pageUrl,
        genre: book.genre,
        inLanguage: 'en',
        ...(book.publishedDate ? { datePublished: book.publishedDate } : {}),
        ...(book.isbn ? { isbn: book.isbn } : {}),
        ...(book.asin
          ? {
              identifier: {
                '@type': 'PropertyValue',
                propertyID: 'ASIN',
                value: book.asin,
              },
            }
          : {}),
        ...(book.series
          ? {
              position: book.series.bookNumber,
              isPartOf: {
                '@type': 'BookSeries',
                name: book.series.name,
                url: `${SITE_URL}/books#legacy-trilogy`,
              },
            }
          : {}),
        author: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#author`,
          name: site.name,
          url: `${SITE_URL}/books`,
          sameAs: [AMAZON_AUTHOR_URL],
        },
        sameAs: [amazonUrl],
        workExample: {
          '@type': 'Book',
          bookFormat: 'https://schema.org/EBook',
          url: amazonUrl,
          potentialAction: {
            '@type': 'ReadAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: amazonUrl,
            },
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Books',
            item: `${SITE_URL}/books`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: book.shortTitle,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <AmbientBackdrop />
      <Effects />

      <div className="page">
        <Navbar />
        <main id="main" tabIndex={-1} className="subpage">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
          />

          <section className="book-hero" aria-labelledby="book-title">
            <div className="wrap">
              <nav className="crumbs" aria-label="Breadcrumb" data-enter>
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/books">Books</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{book.shortTitle}</span>
              </nav>

              <div className="book-hero__grid">
                <div className="book-hero__cover" data-enter style={{ '--i': 0 } as React.CSSProperties}>
                  <img
                    src={book.cover}
                    alt={book.coverAlt}
                    width={320}
                    height={480}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>

                <div className="book-hero__info">
                  <div className="book-hero__badges" data-enter style={{ '--i': 0 } as React.CSSProperties}>
                    <span className="badge badge--inline">{book.status}</span>
                    <span className="tag">{book.genre}</span>
                    {book.series && (
                      <Link href="/books#legacy-trilogy" className="tag tag--link">
                        {book.series.name} · Book {book.series.bookNumber} of {book.series.totalBooks}
                      </Link>
                    )}
                  </div>

                  <h1
                    id="book-title"
                    className="book-hero__title"
                    data-enter
                    style={{ '--i': 1 } as React.CSSProperties}
                  >
                    {book.shortTitle}
                  </h1>

                  {book.subtitle && (
                    <p
                      className="book-hero__subtitle"
                      data-enter
                      style={{ '--i': 1 } as React.CSSProperties}
                    >
                      {book.subtitle}
                    </p>
                  )}

                  <p className="book-hero__byline" data-enter style={{ '--i': 2 } as React.CSSProperties}>
                    By <Link href="/books">{site.name}</Link>
                  </p>

                  <blockquote
                    className="book-hero__hook"
                    data-enter
                    style={{ '--i': 2 } as React.CSSProperties}
                  >
                    &ldquo;{book.excerpt}&rdquo;
                  </blockquote>

                  <div
                    className="hero__cta book-hero__cta"
                    data-enter
                    style={{ '--i': 3 } as React.CSSProperties}
                  >
                    <a
                      className="btn btn--solid"
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {amazonCta}
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <a className="btn btn--glass" href="#excerpt">
                      <BookOpen size={16} aria-hidden="true" />
                      Read excerpt
                    </a>
                    {!book.amazonUrl && (
                      <Link className="btn btn--ghost" href="/books">
                        All books
                      </Link>
                    )}
                  </div>

                  <dl className="book-facts" data-enter style={{ '--i': 4 } as React.CSSProperties}>
                    <div>
                      <dt>Length</dt>
                      <dd>{book.wordCount}</dd>
                    </div>
                    <div>
                      <dt>Structure</dt>
                      <dd>{book.chapterCount}</dd>
                    </div>
                    {book.publishedDate && (
                      <div>
                        <dt>Published</dt>
                        <dd>{book.publishedDate}</dd>
                      </div>
                    )}
                    {book.asin && (
                      <div>
                        <dt>ASIN</dt>
                        <dd>{book.asin}</dd>
                      </div>
                    )}
                    {book.isbn && (
                      <div>
                        <dt>ISBN</dt>
                        <dd>{book.isbn}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>
            </div>
          </section>

          <section className="section section--tight" aria-labelledby="about-book-title">
            <div className="wrap book-overview">
              <div className="book-overview__main glass" data-reveal>
                <p className="eyebrow">About the book</p>
                <h2 id="about-book-title" className="h2 book-h2">
                  Synopsis
                </h2>
                <div className="book-prose">
                  {book.description.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {book.forReadersOf && book.forReadersOf.length > 0 && (
                  <div className="book-comps">
                    <p className="book-comps__label">For readers of</p>
                    <ul className="tags" aria-label="Comparable books and authors">
                      {book.forReadersOf.map((comp) => (
                        <li key={comp} className="tag">
                          {comp}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {(book.highlights || book.chapters) && (
                <aside className="book-overview__side glass" data-reveal>
                  {book.highlights && (
                    <>
                      <p className="eyebrow">Highlights</p>
                      <h3 className="book-side__title">{book.highlightsHeading ?? 'What is inside'}</h3>
                      <ul className="book-highlights">
                        {book.highlights.map((item) => (
                          <li key={item.title}>
                            <CheckCircle2 size={16} aria-hidden="true" />
                            <span>
                              <strong>{item.title}:</strong> {item.body}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {book.chapters && (
                    <div className="book-toc">
                      <p className="book-comps__label">Chapters</p>
                      <ol>
                        {book.chapters.map((chapter) => (
                          <li key={chapter}>{chapter}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </aside>
              )}
            </div>
          </section>

          <section
            className="section section--tight"
            id="excerpt"
            aria-labelledby="excerpt-title"
          >
            <div className="wrap">
              <article className="excerpt-card glass" data-reveal>
                <div className="excerpt-card__head">
                  <p className="eyebrow">Free Excerpt · {book.excerptSource}</p>
                  <h2 id="excerpt-title" className="h2 book-h2">
                    {book.excerptTitle}
                  </h2>
                </div>

                <div className="excerpt-body">
                  {book.excerptParagraphs.map((paragraph, index) =>
                    paragraph === '***' ? (
                      <hr key={index} className="excerpt-break" aria-hidden="true" />
                    ) : (
                      <p key={index}>{paragraph}</p>
                    ),
                  )}
                </div>

                <div className="excerpt-cta">
                  <div>
                    <p className="excerpt-cta__kicker">Keep reading</p>
                    <p className="excerpt-cta__title">
                      Pick up <em>{book.shortTitle}</em> on Amazon.
                    </p>
                  </div>
                  <div className="excerpt-cta__buttons">
                    <a
                      className="btn btn--solid"
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {amazonCta}
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <a
                      className="btn btn--ghost"
                      href={AMAZON_AUTHOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Follow author on Amazon
                      <ArrowUpRight size={15} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {book.series && (prevBook || nextBook) && (
            <section className="section section--tight" aria-label="Series reading order">
              <div className="wrap">
                <div className="series-nav">
                  {prevBook ? (
                    <Link
                      href={`/books/${prevBook.slug}`}
                      className="series-nav__card glass lift"
                      data-reveal
                    >
                      <span className="series-nav__dir">
                        <ArrowLeft size={15} aria-hidden="true" />
                        Previous · Book {prevBook.series?.bookNumber}
                      </span>
                      <strong>{prevBook.shortTitle}</strong>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {nextBook ? (
                    <Link
                      href={`/books/${nextBook.slug}`}
                      className="series-nav__card series-nav__card--next glass lift"
                      data-reveal
                    >
                      <span className="series-nav__dir">
                        Next · Book {nextBook.series?.bookNumber}
                        <ArrowRight size={15} aria-hidden="true" />
                      </span>
                      <strong>{nextBook.shortTitle}</strong>
                    </Link>
                  ) : (
                    <div />
                  )}
                </div>
              </div>
            </section>
          )}

          <section className="section section--tight" aria-labelledby="more-books-title">
            <div className="wrap">
              <div className="sec-head sec-head--row">
                <div>
                  <p className="eyebrow" data-reveal>
                    Continue exploring
                  </p>
                  <h2 id="more-books-title" className="h2 book-h2" data-reveal>
                    More by {site.name}
                  </h2>
                </div>
                <Link className="btn btn--glass" href="/books" data-reveal>
                  All {books.length} books
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div className="series-grid">
                {related.map((other) => (
                  <article key={other.slug} className="series-card glass lift" data-reveal>
                    <Link href={`/books/${other.slug}`} className="series-card__cover">
                      <img
                        src={other.cover}
                        alt={other.coverAlt}
                        width={220}
                        height={330}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="book-card__meta">
                      <span className="badge badge--inline">
                        {other.series ? `Book ${other.series.bookNumber}` : other.genre}
                      </span>
                    </div>
                    <h3>
                      <Link href={`/books/${other.slug}`}>{other.shortTitle}</Link>
                    </h3>
                    <p className="series-card__premise">{other.excerpt}</p>
                    <div className="book-card__actions">
                      <Link className="btn btn--solid btn--sm" href={`/books/${other.slug}`}>
                        Read excerpt
                      </Link>
                      <a
                        className="btn btn--ghost btn--sm"
                        href={getBookAmazonUrl(other)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Amazon
                        <ArrowUpRight size={14} aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
