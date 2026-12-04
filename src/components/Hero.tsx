import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { OWNER_PROFILE, getPortfolioData } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { UI_TRANSLATIONS } from '../data/translations';
import { ArchitectureStack3D } from './ArchitectureStack3D';
import { MagneticButton } from './MagneticButton';

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { locale } = useLanguage();
  const { ownerProfile } = getPortfolioData(locale);
  const t = UI_TRANSLATIONS[locale].hero;
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { staggerChildren: 0.06, delayChildren: 0.04 },
    },
  };

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.42, ease: REVEAL_EASE },
    },
  };

  const socialLinks = [
    {
      href: OWNER_PROFILE.githubUrl,
      label: `${t.githubLabelPrefix} ${ownerProfile.name}`,
      Icon: Github,
      external: true,
    },
    {
      href: OWNER_PROFILE.linkedinUrl,
      label: `${t.linkedinLabelPrefix} ${ownerProfile.name}`,
      Icon: Linkedin,
      external: true,
    },
    {
      href: `mailto:${OWNER_PROFILE.email}`,
      label: `${t.emailLabelPrefix} ${ownerProfile.name}`,
      Icon: Mail,
      external: false,
    },
  ] as const;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0b0e14]/45 py-16 md:py-24 border-b border-line"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, #f1f3f5 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          opacity: 0.035,
          maskImage: 'radial-gradient(ellipse 75% 70% at 50% 45%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 50% 45%, #000 35%, transparent 100%)',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="border-l-2 border-cool pl-3.5 space-y-0.5"
            >
              <p className="text-[14px] text-primary font-medium leading-snug">
                {ownerProfile.name}
              </p>
              <p className="text-[13px] text-secondary leading-relaxed">
                {ownerProfile.affiliation}
              </p>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.03em] font-medium text-primary"
            >
              {t.headline}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-[15px] text-secondary leading-relaxed max-w-xl"
            >
              {ownerProfile.bio}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <MagneticButton strength={6}>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-accent text-ink hover:bg-accent-hover h-11 px-5 rounded-lg text-sm font-medium transition-colors duration-150 ease-smooth focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-canvas"
                >
                  <span>{t.exploreProjects}</span>
                  <ArrowUpRight className="w-4 h-4 text-ink" strokeWidth={1.75} />
                </a>
              </MagneticButton>
              <MagneticButton strength={4}>
                <a
                  href={ownerProfile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-elevated border border-line hover:border-cool/50 text-primary h-11 px-5 rounded-lg text-sm font-medium transition-colors duration-150 ease-smooth focus:outline-none focus:ring-2 focus:ring-cool focus:ring-offset-2 focus:ring-offset-canvas"
                >
                  <Github className="w-4 h-4 text-cool" strokeWidth={1.5} />
                  <span>{t.githubButton}</span>
                </a>
              </MagneticButton>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 pt-4 border-t border-line"
            >
              <div className="flex items-center gap-4">
                {socialLinks.map(({ href, label, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    className="text-muted hover:text-accent transition-colors duration-150 ease-smooth focus:outline-none focus:ring-1 focus:ring-accent rounded"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
              <span className="text-line-strong" aria-hidden="true">
                |
              </span>
              <span className="font-mono text-[13px] text-muted">
                {ownerProfile.email}
              </span>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-5">
            <ArchitectureStack3D />
          </div>
        </div>
      </div>
    </section>
  );
}
