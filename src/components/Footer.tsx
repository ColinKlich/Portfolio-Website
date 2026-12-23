import { site } from '@/content/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot">
        <span>
          © {new Date().getFullYear()} {site.name}. Designed and built from scratch.
        </span>
        <a href="#main">Back to top ↑</a>
      </div>
    </footer>
  );
}
