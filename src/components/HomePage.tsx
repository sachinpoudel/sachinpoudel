import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Eye,
} from 'lucide-react';
import {
  CONNECT_LINKS,
  PROFILE,
  PROJECTS,
  type Project,
} from '../data/projects';
import type { PageRoute } from './Navbar';
import ProjectModal from './ProjectModal';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [copied, setCopied] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      id="top"
      className="max-w-5xl mx-auto px-6 md:px-10 bg-paper/95 md:border-x border-rule"
    >
      {/* Hero */}
      <section className="pt-16 pb-16 md:pt-24 md:pb-24 animate-fade-up">
        <div className="double-rule mb-12 md:mb-16" aria-hidden="true" />

        <div className="grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h1 className="font-serif text-[clamp(3.25rem,8vw,5.75rem)] leading-[0.95] tracking-[-0.025em] text-ink font-medium mb-8">
              Sachin{' '}
              <span className="italic font-normal text-ink-secondary">
                Paudel
              </span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-ink-secondary max-w-xl mb-10">
              {PROFILE.bioSecondary}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-2.5 px-6 py-3 bg-ink text-paper border border-ink hover:bg-paper hover:text-ink transition-colors duration-200 font-mono text-[11px] uppercase tracking-[0.16em]"
              >
                <span>Projects</span>
                <ArrowRight
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
              <a
                href="#connect"
                className="inline-flex items-center gap-2 px-6 py-3 bg-surface text-ink border border-rule hover:border-rule-strong transition-colors duration-200 font-mono text-[11px] uppercase tracking-[0.16em]"
              >
                <span>Connect</span>
              </a>
            </div>
          </div>

          <aside className="md:col-span-4 border-t md:border-t-0 md:border-l border-rule pt-8 md:pt-0 md:pl-8">
            <dl className="divide-y divide-rule border-y border-rule text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  Education
                </dt>
                <dd className="text-ink font-medium text-right">BSc.CSIT</dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  Focus
                </dt>
                <dd className="text-ink font-medium text-right">Backend Development</dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  Stack
                </dt>
                <dd className="text-ink font-medium text-right">.Net</dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  Projects
                </dt>
                <dd className="font-mono text-ink tabular-nums">
                  {String(PROJECTS.length).padStart(2, '0')}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="py-16 md:py-20 border-t border-rule scroll-mt-20 animate-fade-up"
        style={{ animationDelay: '60ms' }}
      >
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-3xl font-medium tracking-tight text-ink">
              About
            </h2>
          </div>

          <div className="md:col-span-8">
            <p className="drop-cap text-lg sm:text-[19px] leading-[1.75] text-ink">
              {PROFILE.bioLead}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section
        id="projects"
        className="py-16 md:py-20 border-t border-rule scroll-mt-20 animate-fade-up"
        style={{ animationDelay: '120ms' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink">
            Featured Projects
          </h2>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink editorial-link self-start sm:self-auto"
          >
            <span>View All</span>
            <ArrowRight
              size={13}
              strokeWidth={1.75}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </button>
        </div>

        <div className="divide-y divide-rule border-y border-rule">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="group py-8 md:py-10 grid gap-6 md:grid-cols-12 items-start transition-colors duration-200 hover:bg-surface-subtle/60 px-2 -mx-2 sm:px-4 sm:-mx-4"
            >
              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline gap-4 mb-3">
                  <h3 className="font-serif text-2xl sm:text-[26px] font-medium tracking-tight text-ink">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {project.year}
                  </span>
                </div>

                <p className="text-[15px] leading-relaxed text-ink-secondary mb-5 max-w-2xl">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] px-2 py-0.5 border border-rule text-ink-muted group-hover:border-ink/30 group-hover:text-ink transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-3 flex md:justify-end items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-rule bg-surface text-ink hover:border-rule-strong transition-colors font-mono text-[10px] uppercase tracking-[0.14em]"
                >
                  <Eye size={12} strokeWidth={1.75} />
                  <span>Details</span>
                </button>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title}`}
                  className="inline-flex items-center justify-center w-9 h-9 border border-rule-strong bg-surface text-ink group-hover:bg-ink group-hover:text-paper transition-colors duration-200"
                >
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Connect */}
      <section
        id="connect"
        className="py-16 md:py-20 border-t border-rule scroll-mt-20 animate-fade-up"
        style={{ animationDelay: '180ms' }}
      >
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink">
              Connect
            </h2>
          </div>

          <div className="md:col-span-8">
            <div className="divide-y divide-rule border-y border-rule">
              {CONNECT_LINKS.map((item) => {
                const isEmail = item.label === 'Email';
                return (
                  <div
                    key={item.label}
                    className="group py-5 flex items-center justify-between gap-4 transition-colors duration-200 hover:bg-surface-subtle/60 px-2 -mx-2 sm:px-4 sm:-mx-4"
                  >
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="font-serif text-2xl font-medium text-ink editorial-link"
                    >
                      {item.label}
                    </a>

                    <div className="flex items-center gap-2 shrink-0">
                      {isEmail && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 px-3 py-2 border border-rule bg-surface text-ink hover:border-rule-strong transition-colors font-mono text-[10px] uppercase tracking-[0.14em]"
                          aria-label="Copy email address"
                        >
                          {copied ? (
                            <>
                              <Check size={12} strokeWidth={2} />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} strokeWidth={1.75} />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        aria-label={`Open ${item.label}`}
                        className="inline-flex items-center justify-center w-9 h-9 border border-rule-strong bg-surface text-ink group-hover:bg-ink group-hover:text-paper transition-colors duration-200"
                      >
                        <ArrowUpRight size={15} strokeWidth={1.75} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
