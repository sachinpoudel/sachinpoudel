import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Eye } from 'lucide-react';
import { PROJECTS, type Project } from '../data/projects';
import type { PageRoute } from './Navbar';
import ProjectModal from './ProjectModal';

interface ProjectsPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export default function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 bg-paper/95 md:border-x border-rule min-h-[75vh] pb-20">
      {/* Header */}
      <section className="pt-12 pb-10 md:pt-16 md:pb-12 animate-fade-up">
        <button
          type="button"
          onClick={() => onNavigate('home', 'top')}
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted hover:text-ink transition-colors mb-6"
        >
          <ArrowLeft
            size={13}
            strokeWidth={1.75}
            className="transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          <span>Back</span>
        </button>

        <div className="double-rule mb-10" aria-hidden="true" />

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-[-0.02em] text-ink leading-none">
          All{' '}
          <span className="italic font-normal text-ink-secondary">
            Projects
          </span>
        </h1>
      </section>

      {/* Projects Grid */}
      <section
        className="grid gap-6 md:grid-cols-2 animate-fade-up"
        style={{ animationDelay: '70ms' }}
      >
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between bg-surface border border-rule hover:border-rule-strong transition-colors duration-200 p-7"
          >
            <div>
              <div className="flex items-baseline justify-between gap-3 pb-4 mb-5 border-b border-rule">
                <h2 className="font-serif text-2xl sm:text-[26px] font-medium tracking-tight text-ink leading-snug">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    {project.title}
                  </a>
                </h2>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0">
                  {project.year}
                </span>
              </div>

              <p className="text-[14.5px] leading-relaxed text-ink-secondary mb-6">
                {project.description}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] px-2 py-0.5 border border-rule bg-surface-subtle/60 text-ink-secondary group-hover:text-ink transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-rule flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
                >
                  <Eye size={13} strokeWidth={1.75} />
                  <span>Details</span>
                </button>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-rule-strong bg-paper text-ink group-hover:bg-ink group-hover:text-paper transition-colors font-mono text-[11px] uppercase tracking-[0.14em]"
                >
                  <span>{project.linkLabel ?? 'Open'}</span>
                  <ArrowUpRight size={13} strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
