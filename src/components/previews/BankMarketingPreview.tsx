import { BarChart3 } from 'lucide-react';

const CRISP_DM_PHASES = [
  '1. Business',
  '2. Data',
  '3. Prep',
  '4. Model',
  '5. Eval',
  '6. Deploy',
] as const;

const ML_SUMMARY_CARDS = [
  { label: 'Target', value: 'Term Deposit' },
  { label: 'Engine', value: 'Scikit-Learn' },
  { label: 'Metrics', value: 'ROC-AUC · F1' },
] as const;

export function BankMarketingPreview() {
  return (
    <div className="h-full flex flex-col justify-between p-5 bg-deep">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <BarChart3
            className="w-4 h-4 text-muted shrink-0"
            strokeWidth={1.5}
          />
          <span className="text-xs font-medium text-primary truncate">
            Bank Marketing Predictive ML
          </span>
        </div>
        <span className="font-mono text-xs text-muted shrink-0">
          CRISP-DM
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 my-4 font-mono text-xs">
        {CRISP_DM_PHASES.map((phase, index) => (
          <div
            key={phase}
            className={`rounded-md px-2.5 py-2 text-center border ${
              index === 3
                ? 'bg-surface border-accent/60 text-accent font-medium'
                : 'bg-surface border-line text-secondary'
            }`}
          >
            {phase}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 pt-3 border-t border-line">
        {ML_SUMMARY_CARDS.map((card) => (
          <div
            key={card.label}
            className="rounded-lg bg-surface border border-line px-3 py-2"
          >
            <span className="text-xs text-muted block">{card.label}</span>
            <span className="font-mono text-xs font-medium text-primary mt-0.5 block">
              {card.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
