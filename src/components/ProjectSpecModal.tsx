import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS } from '../data/translations';
import type { ProjectItem } from '../types/portfolio';

interface ProjectSpecModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectSpecModal({ project, onClose }: ProjectSpecModalProps) {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].modal;

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-surface border border-line-strong overflow-hidden text-primary"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-deep border-b border-line flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-secondary">
            <span className="tabular-nums text-muted">{project.indexCode}</span>
            <span className="text-line-strong">·</span>
            <span>{t.headerSuffix}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="p-1.5 rounded-lg bg-surface border border-line hover:border-line-strong text-muted hover:text-primary transition-colors duration-150 ease-smooth focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted">
              {project.primaryTag}
            </p>
            <h3
              id="modal-project-title"
              className="text-2xl font-medium tracking-[-0.02em] text-primary"
            >
              {project.title}
            </h3>
            <p className="text-[15px] text-secondary leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.telemetryMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg bg-deep border border-line p-3"
              >
                <span className="text-xs text-muted block">{metric.label}</span>
                <span className="font-mono text-xs font-medium text-primary mt-1 block">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-medium text-muted">
              {t.highlightsHeading}
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-secondary leading-relaxed"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-muted mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-medium text-muted">
              {t.verifiedStackHeading}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-deep border border-line text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-deep border-t border-line flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-ink hover:bg-white/90 font-medium text-xs sm:text-sm h-9 px-4 rounded-lg transition-colors duration-150 ease-smooth"
              >
                <span>{project.liveLabel ?? t.liveDemoFallback}</span>
                <ExternalLink
                  className="w-4 h-4 text-ink"
                  strokeWidth={1.5}
                />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-elevated text-primary border border-line hover:border-line-strong font-medium text-xs sm:text-sm h-9 px-4 rounded-lg transition-colors duration-150 ease-smooth"
              >
                <Github
                  className="w-4 h-4 text-secondary"
                  strokeWidth={1.5}
                />
                <span>{t.githubRepo}</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-xs text-muted hover:text-primary transition-colors duration-150 ease-smooth"
          >
            <kbd className="px-1.5 py-0.5 rounded bg-elevated border border-line text-xs font-mono text-secondary">
              Esc
            </kbd>
            <span>{t.escHint}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
