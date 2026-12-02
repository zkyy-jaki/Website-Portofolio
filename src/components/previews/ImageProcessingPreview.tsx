import { Camera, Sliders } from 'lucide-react';

const OPERATIONS = [
  'Histogram Eq',
  'Thresholding',
  'Edge Detect',
  'Sharpening',
  'Gaussian Blur',
  'Bilateral',
] as const;

const HISTOGRAM_BARS = [35, 60, 85, 45, 95, 70, 50, 80] as const;

export function ImageProcessingPreview() {
  return (
    <div className="h-full flex flex-col justify-between p-5 bg-deep">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Sliders className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />
          <span className="text-xs font-medium text-primary truncate">
            Digital Image Processing Lab
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-secondary shrink-0">
          <Camera className="w-4 h-4 text-muted" strokeWidth={1.5} />
          Live Webcam
        </span>
      </div>

      <div className="grid grid-cols-12 gap-3 my-4">
        <div className="col-span-7 rounded-lg bg-surface border border-line p-3 flex flex-col justify-between space-y-2.5">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Kernel pipeline</span>
            <span className="font-mono tabular-nums text-secondary">
              13 ops
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {OPERATIONS.map((operation) => (
              <span
                key={operation}
                className="px-2 py-0.5 rounded-md bg-deep border border-line text-secondary"
              >
                {operation}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-5 rounded-lg bg-surface border border-line p-3 flex flex-col justify-between">
          <span className="text-xs text-muted">Histogram</span>
          <div className="flex items-end gap-1.5 h-16 py-2">
            {HISTOGRAM_BARS.map((height, index) => (
              <div
                key={index}
                className={`flex-1 rounded-t ${
                  index === 4 ? 'bg-accent' : 'bg-elevated'
                }`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <span className="text-xs font-mono text-muted">HTML5 Canvas</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-muted pt-3 border-t border-line">
        <span>2D Convolution · Snapshot</span>
        <span className="text-secondary">WebRTC</span>
      </div>
    </div>
  );
}
