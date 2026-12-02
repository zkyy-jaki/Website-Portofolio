import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useLanguage, type Locale } from '../context/LanguageContext';
import { getPortfolioData } from '../data/portfolio';
import { UI_TRANSLATIONS } from '../data/translations';
import { useActiveSection } from '../hooks/useActiveSection';
import { MagneticButton } from './MagneticButton';
import { ScrollProgressRail } from './ScrollProgressRail';

const NAV_ITEMS = [
  { id: 'home', href: '#home' },
  { id: 'about', href: '#about' },
  { id: 'services', href: '#services' },
  { id: 'projects', href: '#projects' },
  { id: 'contact', href: '#contact' },
] as const;

const SECTION_IDS = NAV_ITEMS.map((link) => link.id);
const LOCALES: Locale[] = ['id', 'en'];

function LanguageSwitcher({
  locale,
  onSelect,
  ariaLabel,
  fullWidth = false,
}: {
  locale: Locale;
  onSelect: (next: Locale) => void;
  ariaLabel: string;
  fullWidth?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-0.5 rounded-lg bg-surface border border-line p-1 ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      {LOCALES.map((item) => {
        const isActive = locale === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => onSelect(item)}
            aria-pressed={isActive}
            className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors duration-150 ease-smooth focus:outline-none focus:ring-1 focus:ring-accent ${
              fullWidth ? 'flex-1' : ''
            } ${
              isActive
                ? 'bg-elevated text-primary font-medium'
                : 'text-muted hover:text-primary'
            }`}
          >
            {item.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const { ownerProfile } = getPortfolioData(locale);
  const t = UI_TRANSLATIONS[locale].nav;

  const { activeSection, setActiveSection } = useActiveSection(SECTION_IDS);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <ScrollProgressRail />
      <header className="sticky top-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="inline-flex items-center gap-1.5 font-medium text-base tracking-tight text-primary hover:text-white transition-colors duration-150 ease-smooth focus:outline-none focus:ring-1 focus:ring-accent rounded-md px-1"
            aria-label={`${ownerProfile.brand} ${t.links.home}`}
          >
            <span>{ownerProfile.brand}</span>
            <span
              className="w-1.5 h-1.5 rounded-full bg-cool"
              aria-hidden="true"
            />
          </a>

          <nav
            aria-label={t.primaryNavAria}
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 ease-smooth focus:outline-none focus:ring-1 focus:ring-accent ${
                    isActive
                      ? 'text-primary'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-elevated border border-line-strong -z-10"
                    />
                  )}
                  <span className="relative z-10">{t.links[link.id]}</span>
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher
              locale={locale}
              onSelect={setLocale}
              ariaLabel={t.switcherAria}
            />
            <MagneticButton strength={4}>
              <a
                href="/cv.pdf"
                download="CV-Zaky-Mubarok-Aljauhari.pdf"
                className="inline-flex items-center gap-2 bg-accent text-ink hover:bg-accent-hover h-9 px-4 rounded-lg text-sm font-medium transition-colors duration-150 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-canvas"
              >
                <Download className="w-4 h-4 text-ink" strokeWidth={1.75} />
                <span>{t.downloadCv}</span>
              </a>
            </MagneticButton>
          </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface border border-line text-primary hover:border-line-strong transition-colors duration-150 ease-smooth focus:outline-none focus:ring-1 focus:ring-accent"
          aria-label={mobileMenuOpen ? t.closeMenuAria : t.openMenuAria}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="w-4 h-4 text-primary" strokeWidth={1.5} />
          ) : (
            <Menu className="w-4 h-4 text-primary" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-line px-4 pt-3 pb-5 space-y-3">
          <nav
            aria-label={t.mobileNavAria}
            className="flex flex-col space-y-1"
          >
            {NAV_ITEMS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ease-smooth ${
                    isActive
                      ? 'bg-elevated text-primary'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {t.links[link.id]}
                </a>
              );
            })}
          </nav>
          <LanguageSwitcher
            locale={locale}
            onSelect={setLocale}
            ariaLabel={t.switcherAria}
            fullWidth
          />
            <a
              href="/cv.pdf"
              download="CV-Zaky-Mubarok-Aljauhari.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-accent text-ink hover:bg-accent-hover h-10 px-4 rounded-lg text-sm font-medium transition-colors duration-150 ease-smooth"
            >
              <Download className="w-4 h-4 text-ink" strokeWidth={1.75} />
              <span>{t.downloadCv}</span>
            </a>
          </div>
        )}
      </header>
    </>
  );
}
