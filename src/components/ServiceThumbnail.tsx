import type { ComponentType } from 'react';
import { Code2, Cpu, LineChart } from 'lucide-react';
import type { ServiceId } from '../types/portfolio';

function FullStackThumbnail() {
  return (
    <div className="w-full sm:w-40 h-28 rounded-lg bg-deep border border-line p-3 flex flex-col justify-between shrink-0 overflow-hidden">
      <div className="flex items-center justify-between text-xs font-mono text-muted">
        <span>Web</span>
        <Code2 className="w-4 h-4 text-muted" strokeWidth={1.5} />
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        <div className="h-7 rounded-md bg-surface border border-line flex items-center justify-center text-xs font-mono text-primary">
          UI
        </div>
        <div className="h-7 rounded-md bg-surface border border-line flex items-center justify-center text-xs font-mono text-secondary">
          API
        </div>
        <div className="h-7 rounded-md bg-surface border border-line flex items-center justify-center text-xs font-mono text-secondary">
          DB
        </div>
      </div>
      <span className="text-xs font-mono text-muted">Next.js · TS</span>
    </div>
  );
}

function IotAutomationThumbnail() {
  return (
    <div className="w-full sm:w-40 h-28 rounded-lg bg-deep border border-line p-3 flex flex-col justify-between shrink-0 overflow-hidden">
      <div className="flex items-center justify-between text-xs font-mono text-muted">
        <span>IoT</span>
        <Cpu className="w-4 h-4 text-muted" strokeWidth={1.5} />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="rounded-md bg-surface border border-line px-2 py-1 text-center">
          <div className="text-xs font-mono tabular-nums text-primary">
            27°C
          </div>
        </div>
        <div className="rounded-md bg-surface border border-line px-2 py-1 text-center">
          <div className="text-xs font-mono tabular-nums text-secondary">
            24/7
          </div>
        </div>
      </div>
      <span className="text-xs font-mono text-muted">ESP32 · MQTT</span>
    </div>
  );
}

function DataMlThumbnail() {
  return (
    <div className="w-full sm:w-40 h-28 rounded-lg bg-deep border border-line p-3 flex flex-col justify-between shrink-0 overflow-hidden">
      <div className="flex items-center justify-between text-xs font-mono text-muted">
        <span>ML</span>
        <LineChart className="w-4 h-4 text-muted" strokeWidth={1.5} />
      </div>
      <div className="flex items-end gap-1.5 h-9 px-1">
        <div className="w-1/5 bg-elevated h-3 rounded-t" />
        <div className="w-1/5 bg-elevated h-5 rounded-t" />
        <div className="w-1/5 bg-accent h-8 rounded-t" />
        <div className="w-1/5 bg-elevated h-6 rounded-t" />
        <div className="w-1/5 bg-elevated h-9 rounded-t" />
      </div>
      <span className="text-xs font-mono text-muted">CRISP-DM</span>
    </div>
  );
}

const THUMBNAILS: Record<ServiceId, ComponentType> = {
  'fullstack-web': FullStackThumbnail,
  'iot-automation': IotAutomationThumbnail,
  'data-ml': DataMlThumbnail,
};

export function ServiceThumbnail({ serviceId }: { serviceId: ServiceId }) {
  const Thumbnail = THUMBNAILS[serviceId];
  return <Thumbnail />;
}
