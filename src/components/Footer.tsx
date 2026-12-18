import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-rule bg-paper mt-auto">
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            className="inline-flex items-center justify-center w-8 h-8 border border-rule-strong font-serif text-xs font-semibold text-ink hover:bg-ink hover:text-paper transition-colors"
            aria-label="Back to home"
          >
            {PROFILE.monogram}
          </button>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('home', 'top')}
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink border border-rule px-3 py-1.5 hover:border-rule-strong hover:bg-ink hover:text-paper transition-colors"
            >
              <span>Top</span>
              <ArrowUp size={12} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
