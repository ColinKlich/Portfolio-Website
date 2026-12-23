'use client';

import { useEffect } from 'react';

export default function Footer() {
  useEffect(() => {
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toString();
    }
  }, []);

  return (
    <footer className="py-12 pb-14 border-t border-line-2 mt-10 relative z-2">
      <div className="wrap foot flex flex-col md:flex-row items-center justify-between gap-5 flex-wrap text-sm text-ink-3">
        <div className="flex flex-col md:flex-row items-center justify-between w-full md:w-auto gap-2">
          <span>
            Designed and Developed by{' '}
            <strong className="text-ink font-semibold">Colin Klich</strong>
          </span>
          <span>© <span id="year">{new Date().getFullYear()}</span> CK</span>
        </div>
        <span>Built from scratch. No template.</span>
      </div>
    </footer>
  );
}
