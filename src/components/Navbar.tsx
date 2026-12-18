import { useEffect, useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/projects';

export type PageRoute = 'home' | 'projects';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export default function Navbar({
  darkMode,
  setDarkMode,
  currentPage,
  onNavigate,
}: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 12);
      setScrollProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentPage]);

  const handleNav = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
        scrolled
          ? 'bg-paper/95 backdrop-blur-md border-rule'
          : 'bg-paper/80 backdrop-blur-sm border-rule/70'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-[72px]">
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home', 'top')}
            className="group flex items-center gap-3 text-left focus-visible:outline-none"
            aria-label="Go to home"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 border border-rule-strong font-serif text-sm font-semibold tracking-tight text-ink transition-colors duration-200 group-hover:bg-ink group-hover:text-paper">
              {PROFILE.monogram}
            </span>
            <span className="font-serif text-[18px] font-medium tracking-tight text-ink">
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop navigation */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Primary navigation"
          >
            <button
              type="button"
              onClick={() => handleNav('home', 'top')}
              data-active={currentPage === 'home'}
              className={`editorial-link font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                currentPage === 'home'
                  ? 'text-ink font-medium'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => handleNav('projects')}
              data-active={currentPage === 'projects'}
              className={`editorial-link font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                currentPage === 'projects'
                  ? 'text-ink font-medium'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Projects
            </button>

            <button
              type="button"
              onClick={() => handleNav('home', 'connect')}
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted hover:text-ink transition-colors"
            >
              Connect
            </button>

            <span className="h-4 w-px bg-rule" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={
                darkMode ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-2 px-3 py-1.5 border border-rule hover:border-rule-strong bg-surface hover:bg-ink hover:text-paper text-ink transition-all duration-200 font-mono text-[11px] uppercase tracking-[0.14em]"
            >
              {darkMode ? (
                <>
                  <Sun size={13} strokeWidth={1.75} />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon size={13} strokeWidth={1.75} />
                  <span>Dark</span>
                </>
              )}
            </button>
          </nav>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={
                darkMode ? 'Switch to light mode' : 'Switch to dark mode'
              }
              className="inline-flex items-center justify-center w-9 h-9 border border-rule hover:border-rule-strong bg-surface text-ink transition-colors"
            >
              {darkMode ? (
                <Sun size={15} strokeWidth={1.75} />
              ) : (
                <Moon size={15} strokeWidth={1.75} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-9 h-9 border border-rule hover:border-rule-strong bg-surface text-ink transition-colors"
            >
              {mobileOpen ? (
                <X size={16} strokeWidth={1.75} />
              ) : (
                <Menu size={16} strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-rule bg-paper animate-fade-in">
          <div className="max-w-5xl mx-auto px-6 py-3 flex flex-col divide-y divide-rule">
            <button
              type="button"
              onClick={() => handleNav('home', 'top')}
              className={`py-3.5 text-left font-mono text-xs uppercase tracking-[0.16em] ${
                currentPage === 'home' ? 'text-ink font-medium' : 'text-ink-muted'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('projects')}
              className={`py-3.5 text-left font-mono text-xs uppercase tracking-[0.16em] ${
                currentPage === 'projects'
                  ? 'text-ink font-medium'
                  : 'text-ink-muted'
              }`}
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'connect')}
              className="py-3.5 text-left font-mono text-xs uppercase tracking-[0.16em] text-ink-muted"
            >
              Connect
            </button>
          </div>
        </div>
      )}

      {/* Scroll progress indicator */}
      <div
        className="absolute bottom-[-1px] left-0 h-[1.5px] bg-ink transition-[width] duration-75 ease-out pointer-events-none"
        style={{ width: `${scrollProgress * 100}%` }}
        aria-hidden="true"
      />
    </header>
  );
}
