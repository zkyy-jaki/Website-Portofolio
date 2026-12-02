import type { KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Database, Layers, Radio } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData } from '../data/portfolio';
import { UI_TRANSLATIONS } from '../data/translations';
import type { ProjectCategory, TechStackCategory } from '../types/portfolio';
import { ServiceThumbnail } from './ServiceThumbnail';

interface ServicesToolsProps {
  onSelectCategory?: (category: ProjectCategory) => void;
}

const CATEGORY_ICONS: Record<TechStackCategory['id'], JSX.Element> = {
  frontend: <Layers className="w-4 h-4 text-accent" strokeWidth={1.5} />,
  backend: <Database className="w-4 h-4 text-primary" strokeWidth={1.5} />,
  'data-iot': <Radio className="w-4 h-4 text-cool" strokeWidth={1.5} />,
};

export function ServicesTools({ onSelectCategory }: ServicesToolsProps) {
  const { locale } = useLanguage();
  const { ownerProfile, projects, serviceItems, techStackCategories } =
    getPortfolioData(locale);
  const t = UI_TRANSLATIONS[locale].services;

  const handleSelectService = (category: ProjectCategory) => {
    onSelectCategory?.(category);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCardKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
    category: ProjectCategory
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSelectService(category);
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-muted">
                {t.coreCapabilities}
              </p>
              <span className="font-mono tabular-nums text-xs text-muted">
                {projects.length} {t.verifiedBuilds}
              </span>
            </div>

            {serviceItems.map((service) => (
              <div
                key={service.id}
                onClick={() => handleSelectService(service.filterTarget)}
                onKeyDown={(e) => handleCardKeyDown(e, service.filterTarget)}
                role="button"
                tabIndex={0}
                aria-label={`${t.filterByAriaPrefix} ${service.title}`}
                className="group cursor-pointer rounded-xl bg-surface border border-line hover:border-accent/40 p-5 transition-colors duration-150 ease-smooth flex flex-col sm:flex-row items-start sm:items-center gap-5 focus:outline-none focus:ring-1 focus:ring-accent"
              >
                <ServiceThumbnail serviceId={service.id} />

                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-medium text-primary group-hover:text-accent transition-colors duration-150 ease-smooth">
                      {service.title}
                    </h3>
                    <span className="font-mono tabular-nums text-xs text-cool shrink-0 transition-transform duration-150 ease-smooth group-hover:translate-x-0.5">
                      {service.projectsCompleted}
                    </span>
                  </div>
                  <p className="text-sm text-secondary leading-relaxed">
                    {service.summary}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {service.metricsLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <h2 className="text-3xl font-medium tracking-[-0.02em] text-primary">
                {t.serviceHeading}
              </h2>
              <p className="text-[15px] text-secondary leading-relaxed">
                {ownerProfile.serviceOverview}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-medium tracking-[-0.02em] text-primary">
                  {t.toolsHeading}
                </h2>
                <span className="font-mono tabular-nums text-xs text-muted">
                  {techStackCategories.length} {t.domainsLabel}
                </span>
              </div>

              <div className="space-y-4">
                {techStackCategories.map((category) => (
                  <div
                    key={category.id}
                    className="rounded-xl bg-surface border border-line p-5 space-y-3"
                  >
                    <div className="flex items-center gap-2 pb-2.5 border-b border-line">
                      {CATEGORY_ICONS[category.id]}
                      <h3 className="text-sm font-medium text-primary">
                        {category.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((tool) => (
                        <div
                          key={tool.name}
                          title={`${tool.name} — ${tool.role}`}
                          className="inline-flex items-center gap-2 bg-deep border border-line hover:border-cool/40 transition-colors duration-150 ease-smooth rounded-md px-3 py-1.5 text-xs text-primary"
                        >
                          <span className="font-medium">{tool.name}</span>
                          <span className="text-muted font-mono">
                            {tool.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
