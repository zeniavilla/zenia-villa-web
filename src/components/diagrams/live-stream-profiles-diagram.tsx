import { ArrowDown, ArrowRight } from 'lucide-react';

/**
 * 3-layer profile merge for the Live Stream Automation project.
 * Layers are deep-merged in order; a later layer wins wherever it sets a value.
 * Keys and values are a simplified, illustrative example, not real configuration.
 * Layers are told apart by badge style (outline → tint → solid) to stay within the monochrome palette.
 */

type Layer = 1 | 2 | 3;

const LAYERS: { id: Layer; name: string; note: string; values: [string, string][] }[] = [
  {
    id: 1,
    name: 'Profile template',
    note: 'Shared standard · versioned on the Site Object',
    values: [
      ['ladder', '"1080p-standard"'],
      ['drm', '"all"'],
      ['ttl', '"24h"'],
      ['reconnect_timeout', '600'],
    ],
  },
  {
    id: 2,
    name: 'Live state',
    note: 'Specific to this stream',
    values: [['ttl', '"48h"']],
  },
  {
    id: 3,
    name: 'Operator overrides',
    note: 'Local exception, e.g. one venue encoder',
    values: [['reconnect_timeout', '1200']],
  },
];

const RESULT: { key: string; value: string; from: Layer }[] = [
  { key: 'ladder', value: '"1080p-standard"', from: 1 },
  { key: 'drm', value: '"all"', from: 1 },
  { key: 'ttl', value: '"48h"', from: 2 },
  { key: 'reconnect_timeout', value: '1200', from: 3 },
];

const BADGE: Record<Layer, string> = {
  1: 'border border-foreground/50 text-foreground',
  2: 'bg-foreground/15 dark:bg-foreground/25 text-foreground',
  3: 'bg-foreground text-background',
};

function Badge({ layer, className = '' }: { layer: Layer; className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-5 h-5 rounded-full font-mono text-[10px] shrink-0 ${BADGE[layer]} ${className}`}
      aria-label={`Layer ${layer}`}
    >
      {layer}
    </span>
  );
}

function Json({ rows }: { rows: { key: string; value: string; from?: Layer }[] }) {
  return (
    <pre className="font-mono text-[11px] md:text-xs leading-relaxed text-foreground overflow-x-auto">
      <span className="text-muted-foreground">{'{'}</span>
      {rows.map(row => (
        <span key={row.key} className="flex items-center gap-2 pl-4">
          <span>
            <span className="text-muted-foreground">"{row.key}": </span>
            {row.value}
          </span>
          {row.from && <Badge layer={row.from} className="ml-auto" />}
        </span>
      ))}
      <span className="text-muted-foreground">{'}'}</span>
    </pre>
  );
}

export default function LiveStreamProfilesDiagram() {
  return (
    <figure className="space-y-6">
      <div className="rounded-2xl border border-border p-5 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-4 md:gap-6 items-center">
          {/* Layers, merged top to bottom */}
          <div className="space-y-3">
            {LAYERS.map(layer => (
              <div key={layer.id} className="rounded-lg border border-border p-3 md:p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Badge layer={layer.id} />
                  <p className="text-sm text-foreground">{layer.name}</p>
                </div>
                <p className="text-xs font-light text-muted-foreground mb-2">{layer.note}</p>
                <Json rows={layer.values.map(([key, value]) => ({ key, value }))} />
              </div>
            ))}
          </div>

          {/* Merge arrow */}
          <div className="flex md:flex-col items-center justify-center gap-2 text-muted-foreground">
            <ArrowDown size={18} className="md:hidden" />
            <ArrowRight size={18} className="hidden md:block" />
            <p className="font-mono text-[10px] uppercase tracking-widest text-center md:max-w-[6rem]">
              Deep merge, later layer wins
            </p>
          </div>

          {/* Result */}
          <div className="rounded-lg border border-foreground/40 p-3 md:p-4">
            <p className="text-sm text-foreground mb-1">Applied stream config</p>
            <p className="text-xs font-light text-muted-foreground mb-2">Each value tagged with the layer it came from</p>
            <Json rows={RESULT} />
          </div>
        </div>
      </div>

      <figcaption className="text-sm font-light text-muted-foreground">
        Example values. Change the template once, and every stream picks it up; overrides stay put.
      </figcaption>
    </figure>
  );
}

/** Simplified version of the diagram for the Work page card thumbnail. */
export function LiveStreamProfilesThumbnail() {
  const bar = 'h-2 rounded-full bg-foreground/15 dark:bg-foreground/20';
  return (
    <div
      className="w-full aspect-[3/2] rounded-sm border border-border bg-muted/30 flex items-center gap-3 px-4"
      role="img"
      aria-label="Diagram: three configuration layers merged into one applied stream config"
    >
      <div className="flex-1 space-y-1.5">
        {([1, 2, 3] as Layer[]).map((layer, i) => (
          <div key={layer} className="flex items-center gap-1.5 rounded-[5px] border border-border bg-background/60 px-1.5 py-1.5">
            <Badge layer={layer} className="w-3.5 h-3.5 text-[8px]" />
            <div className={bar} style={{ width: `${70 - i * 20}%` }} />
          </div>
        ))}
      </div>
      <ArrowRight size={14} className="text-muted-foreground shrink-0" />
      <div className="flex-1 rounded-[5px] border border-foreground/40 bg-background/60 p-1.5 space-y-1.5">
        {([1, 1, 2, 3] as Layer[]).map((layer, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className={`${bar} flex-1`} />
            <Badge layer={layer} className="w-3.5 h-3.5 text-[8px]" />
          </div>
        ))}
      </div>
    </div>
  );
}
