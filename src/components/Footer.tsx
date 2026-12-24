import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { navLinks } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#03050b] py-12">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <p className="font-display text-base font-semibold text-white">
              Designed &amp; Built by {siteConfig.name}
            </p>
            <p className="text-sm text-slate-400">
              © {siteConfig.year} {siteConfig.name}. All Rights Reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-white whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#080d1d] text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
