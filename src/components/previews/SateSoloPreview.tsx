import { MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { UI_TRANSLATIONS } from '../../data/translations';

const STACK_METRICS = [
  { label: 'Responsive', value: '100%' },
  { label: 'Next.js', value: 'v15 App' },
  { label: 'Motion', value: 'Framer' },
] as const;

export function SateSoloPreview() {
  const { locale } = useLanguage();
  const t = UI_TRANSLATIONS[locale].sateSoloPreview;

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-deep">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
        <span className="text-xs font-medium text-primary truncate">
          Sate Solo Landing Page
        </span>
        <span className="font-mono text-xs text-muted shrink-0">
          Next.js 15 · TS
        </span>
      </div>

      <div className="my-4 rounded-xl bg-surface border border-line p-4 grid grid-cols-12 gap-4 items-center">
        <div className="col-span-7 space-y-2.5">
          <span className="inline-block text-xs font-medium text-accent">
            {t.heritageBadge}
          </span>
          <p className="text-sm font-medium text-primary leading-snug">
            {t.headline}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-elevated border border-line text-xs text-primary">
              <MessageCircle
                className="w-4 h-4 text-muted"
                strokeWidth={1.5}
              />
              {t.orderCta}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-deep border border-line text-xs text-secondary">
              <MapPin className="w-4 h-4 text-muted" strokeWidth={1.5} />
              {t.mapsOutlet}
            </span>
          </div>
        </div>
        <div className="col-span-5 rounded-lg bg-deep border border-line p-3 space-y-2 font-mono text-xs">
          {STACK_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex items-center justify-between gap-2"
            >
              <span className="text-muted">{metric.label}</span>
              <span className="text-primary tabular-nums">{metric.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-muted pt-3 border-t border-line">
        <span>Next.js 15 · React · Tailwind</span>
        <span className="text-secondary">{t.conversionReady}</span>
      </div>
    </div>
  );
}
