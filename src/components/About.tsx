import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, MapPin, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData } from '../data/portfolio';
import { UI_TRANSLATIONS } from '../data/translations';

export function About() {
  const { locale } = useLanguage();
  const { ownerProfile } = getPortfolioData(locale);
  const t = UI_TRANSLATIONS[locale].about;
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 md:py-24 border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          <div className="lg:col-span-4 max-w-[320px] w-full mx-auto lg:mx-0">
            <div className="rounded-2xl bg-surface border border-line border-t-2 border-t-accent/60 p-4 space-y-4">
              <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-elevated border border-line">
                {!photoError ? (
                  <img
                    src={ownerProfile.photoUrl}
                    alt={t.photoAlt}
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-4 text-center">
                    <div className="w-12 h-12 rounded-xl bg-surface border border-line flex items-center justify-center">
                      <User
                        className="w-4 h-4 text-muted"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="font-mono text-xs text-muted">
                      {t.photoFallback}
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-1 px-1">
                <p className="text-sm font-medium text-primary">
                  {ownerProfile.name}
                </p>
                <p className="text-xs text-muted inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-muted" strokeWidth={1.5} />
                  <span>{ownerProfile.location}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono font-medium text-cool">
                {t.sectionLabel}
              </p>
              <h2
                id="about-heading"
                className="text-3xl font-medium tracking-[-0.02em] text-primary"
              >
                {t.heading}
              </h2>
            </div>

            <div className="space-y-4">
              {ownerProfile.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] text-secondary leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-2 space-y-3">
              <p className="text-xs font-medium text-muted">
                {t.highlightsHeading}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ownerProfile.aboutHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-surface border border-line hover:border-cool/40 transition-colors duration-150 ease-smooth p-4 space-y-1"
                  >
                    <p className="text-xs text-muted">{item.label}</p>
                    <p className="text-sm font-medium text-primary">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-primary text-ink hover:bg-white/90 h-11 px-5 rounded-lg text-sm font-medium transition-colors duration-150 ease-smooth"
              >
                <span>{t.ctaContact}</span>
                <ArrowUpRight className="w-4 h-4 text-ink" strokeWidth={1.5} />
              </a>
              <a
                href="/cv.pdf"
                download="CV-Zaky-Mubarok-Aljauhari.pdf"
                className="inline-flex items-center gap-2 bg-elevated border border-line hover:border-line-strong text-primary h-11 px-5 rounded-lg text-sm font-medium transition-colors duration-150 ease-smooth"
              >
                <Download
                  className="w-4 h-4 text-secondary"
                  strokeWidth={1.5}
                />
                <span>{t.ctaCv}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
