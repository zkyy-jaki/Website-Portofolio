import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData } from '../data/portfolio';
import { UI_TRANSLATIONS } from '../data/translations';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectSpecModal } from './ProjectSpecModal';
import { ProjectTelemetryPreview } from './ProjectTelemetryPreview';

const FILTER_TABS: ProjectCategory[] = [
  'All',
  'Web & Security',
  'IoT & Automation',
  'Data & ML',
];

interface ProjectsProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
}

export function Projects({ activeCategory, onCategoryChange }: ProjectsProps) {
  const { locale } = useLanguage();
  const { ownerProfile, projects } = getPortfolioData(locale);
  const t = UI_TRANSLATIONS[locale].projects;

  const [selectedProjectId, setSelectedProjectId] = useState<
    ProjectItem['id'] | null
  >(null);

  const selectedProject =
    projects.find((project) => project.id === selectedProjectId) ?? null;

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) =>
          project.categories.includes(activeCategory)
        );

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted font-mono tabular-nums">
              {t.archivePrefix} · {filteredProjects.length} {t.ofWord}{' '}
              {projects.length} {t.systemsWord}
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-primary">
              {t.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t.filterAria}
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(tab)}
                  className={`relative overflow-hidden px-3.5 py-2 rounded-lg text-xs sm:text-sm transition-colors duration-150 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1 focus:ring-offset-canvas ${
                    isActive
                      ? 'text-ink font-medium'
                      : 'bg-surface text-secondary border border-line hover:text-primary hover:border-line-strong'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-tab-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-accent"
                    />
                  )}
                  <span className="relative z-10">{t.categoryLabels[tab]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          {filteredProjects.map((project) => {
            const hasLiveUrl = Boolean(project.liveUrl);

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-surface border border-line hover:border-line-strong transition-colors duration-150 ease-smooth p-6"
              >
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-cool">
                      {project.primaryTag}
                    </span>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-deep border border-line text-muted">
                      {project.statusBadge}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-medium text-primary leading-snug tracking-[-0.01em]">
                    {project.title}
                  </h3>

                  <p className="text-[15px] text-secondary leading-relaxed">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {project.telemetryMetrics.slice(0, 2).map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg bg-deep border border-line px-3 py-2.5"
                      >
                        <span className="text-xs text-muted block">
                          {metric.label}
                        </span>
                        <span className="font-mono text-xs text-primary font-medium mt-0.5 block">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-deep border border-line text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-accent text-ink hover:bg-accent-hover font-medium text-xs sm:text-sm h-10 px-4 rounded-lg transition-colors duration-150 ease-smooth"
                      >
                        <span>{project.liveLabel ?? t.liveDemoFallback}</span>
                        <ExternalLink
                          className="w-4 h-4 text-ink"
                          strokeWidth={1.75}
                        />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-elevated text-primary border border-line hover:border-line-strong font-medium text-xs sm:text-sm h-10 px-4 rounded-lg transition-colors duration-150 ease-smooth"
                      >
                        <Github
                          className="w-4 h-4 text-secondary"
                          strokeWidth={1.5}
                        />
                        <span>{t.githubRepo}</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className={`inline-flex items-center gap-2 font-medium text-xs sm:text-sm h-10 px-4 rounded-lg transition-colors duration-150 ease-smooth focus:outline-none focus:ring-1 focus:ring-accent ${
                        hasLiveUrl
                          ? 'bg-elevated text-primary border border-line hover:border-line-strong'
                          : 'bg-primary text-ink hover:bg-white/90'
                      }`}
                    >
                      <Layers className="w-4 h-4" strokeWidth={1.5} />
                      <span>{t.architectureSpec}</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ProjectTelemetryPreview project={project} />
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="rounded-xl bg-surface border border-line px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-secondary">
          <span>
            {t.footerSummaryPrefix}{' '}
            <span className="font-mono tabular-nums text-primary">
              {projects.length}
            </span>{' '}
            {t.footerSummarySuffix}
          </span>
          <a
            href={ownerProfile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary hover:text-accent font-medium transition-colors duration-150 ease-smooth shrink-0"
          >
            <span>{t.viewAllRepos}</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <ProjectSpecModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
