import { useEffect, useState } from 'react';
import Navbar, { type PageRoute } from './components/Navbar';
import HomePage from './components/HomePage';
import ProjectsPage from './components/ProjectsPage';
import Footer from './components/Footer';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

function App() {
  const [darkMode, setDarkMode] = useState<boolean>(getInitialTheme);
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleNavigate = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);

    if (sectionId && sectionId !== 'top') {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink transition-colors duration-300 relative">
      {/* Subtle architectural grid texture behind the editorial sheet */}
      <div
        className="fixed inset-0 editorial-grid-bg opacity-45 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          currentPage={currentPage}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          {currentPage === 'home' ? (
            <HomePage onNavigate={handleNavigate} />
          ) : (
            <ProjectsPage onNavigate={handleNavigate} />
          )}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}

export default App;
