import { Cpu } from 'lucide-react';

const RACK_ROWS = [
  {
    row: 'Row A',
    distance: '12 cm',
    fill: '82%',
    barClass: 'bg-primary/80',
    status: 'Optimal',
  },
  {
    row: 'Row B',
    distance: '29 cm',
    fill: '54%',
    barClass: 'bg-accent',
    status: 'Medium',
  },
  {
    row: 'Row C',
    distance: '52 cm',
    fill: '18%',
    barClass: 'bg-negative',
    status: 'Low',
  },
] as const;

const TELEMETRY_READOUTS = [
  { label: 'DHT11', value: '27.4°C / 62%' },
  { label: 'MQ2', value: '142 ppm' },
  { label: 'Backend', value: 'Prisma · SQLite' },
] as const;

export function SmartRackPreview() {
  return (
    <div className="h-full flex flex-col justify-between p-5 bg-deep">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Cpu className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />
          <span className="text-xs font-medium text-primary truncate">
            ESP32 Smart Rack Telemetry
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-secondary shrink-0">
          <span
            className="w-2 h-2 rounded-full bg-positive"
            aria-hidden="true"
          />
          ndgl.cloud
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 my-4">
        {RACK_ROWS.map((tier) => (
          <div
            key={tier.row}
            className="rounded-lg bg-surface border border-line p-3 space-y-2"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-primary">{tier.row}</span>
              <span className="font-mono tabular-nums text-muted">
                {tier.fill}
              </span>
            </div>
            <div className="w-full bg-elevated h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${tier.barClass}`}
                style={{ width: tier.fill }}
              />
            </div>
            <div className="flex items-center justify-between text-xs font-mono tabular-nums text-muted">
              <span>{tier.distance}</span>
              <span>{tier.status}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 pt-3 border-t border-line">
        {TELEMETRY_READOUTS.map((item) => (
          <div
            key={item.label}
            className="rounded-lg bg-surface border border-line px-3 py-2"
          >
            <span className="text-xs text-muted block">{item.label}</span>
            <span className="font-mono tabular-nums text-xs text-primary font-medium mt-0.5 block">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
