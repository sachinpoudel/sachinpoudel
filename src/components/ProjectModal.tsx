import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-paper/80 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface border border-rule-strong p-6 sm:p-9 animate-scale-in relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-rule">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted tabular-nums">
            {project.year}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-8 h-8 border border-rule hover:border-rule-strong hover:bg-ink hover:text-paper text-ink transition-colors shrink-0"
          >
            <X size={15} strokeWidth={1.75} />
          </button>
        </div>

        <div className="py-7">
          <h3
            id="project-modal-title"
            className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-tight mb-5"
          >
            {project.title}
          </h3>
          <p className="text-[15px] leading-relaxed text-ink-secondary mb-7">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="font-mono text-[11px] px-2.5 py-1 border border-rule bg-surface-subtle text-ink"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-5 border-t border-rule flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
          >
            Close
          </button>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-ink text-paper border border-ink hover:bg-paper hover:text-ink transition-colors font-mono text-[11px] uppercase tracking-[0.14em]"
          >
            <span>{project.linkLabel ?? 'Open'}</span>
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </div>
  );
}
