import Link from 'next/link';
import { site } from '@/content/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot">
        <span>
          © {new Date().getFullYear()} {site.name}. Designed and built from scratch.
        </span>
        <nav className="foot__links" aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/books">Books</Link>
          <a href={site.links.amazon} target="_blank" rel="noopener noreferrer">
            Amazon
          </a>
          <a href="#main">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  );
}
