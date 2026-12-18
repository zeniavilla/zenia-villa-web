import type { CSSProperties, ReactNode } from 'react';

/**
 * Before/after timeline for the Ingest Pipeline project.
 * Built from HTML + Tailwind so it follows the theme (light/dark) and stays crisp.
 *
 * Before: four steps, each in its own write token session (open → write → commit),
 * each followed by a commit/publish confirmation wait.
 * After: the same four steps inside one write token session with a single commit.
 * Object creation and permission transactions are identical in both, shown muted at the start.
 */

const WAIT_STYLE: CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(135deg, color-mix(in oklch, var(--muted-foreground) 35%, transparent) 0 1px, transparent 1px 6px)',
};

const TRANSCODE_STYLE: CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(90deg, color-mix(in oklch, var(--muted-foreground) 25%, transparent) 0 2px, transparent 2px 8px)',
};

const STATS = [
  { value: '4 → 1', label: 'commits per ingest' },
  { value: '~65%', label: 'estimated gas savings per ingest' },
  { value: '~$240k/yr', label: 'estimated savings for a 1,000-asset/month customer' },
];

const STEP = 'h-11 rounded-md flex items-center justify-center text-center font-mono text-[11px] leading-tight px-1';
const STEP_FILL = 'bg-foreground/[0.07] dark:bg-foreground/10 text-foreground';
const SESSION_BORDER = 'border border-foreground/40';

function Box({ width, className, style, children }: { width: string; className: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div className={`${STEP} ${className}`} style={{ width, ...style }}>
      {children}
    </div>
  );
}

function Wait({ width }: { width: string }) {
  return <Box width={width} className="border border-dashed border-muted-foreground/40" style={WAIT_STYLE} />;
}

function Setup() {
  return (
    <>
      <Box width="8%" className="border border-border text-muted-foreground">
        Create
      </Box>
      <Wait width="4%" />
    </>
  );
}

function Transcode({ width }: { width: string }) {
  return (
    <Box width={width} className="border border-dotted border-muted-foreground/50 text-muted-foreground" style={TRANSCODE_STYLE}>
      <span className="bg-background px-1 rounded-sm">Transcode ≈</span>
    </Box>
  );
}

function RowLabel({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex items-baseline justify-between mb-3">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{title}</p>
      <p className="font-mono text-xs text-muted-foreground">{detail}</p>
    </div>
  );
}

function LegendItem({ swatch, style, children }: { swatch: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`inline-block w-5 h-3 rounded-sm shrink-0 ${swatch}`} style={style} />
      {children}
    </span>
  );
}

export default function IngestPipelineDiagram() {
  return (
    <figure className="space-y-8">
      <div className="rounded-2xl border border-border p-5 md:p-8 overflow-x-auto">
        <div className="min-w-[640px] space-y-8">
          {/* Before: each step is its own write session followed by a commit wait */}
          <div>
            <RowLabel title="Before · 4 commits" detail="a write token per step" />
            <div className="flex gap-1.5">
              <Setup />
              <Box width="10%" className={`${STEP_FILL} ${SESSION_BORDER}`}>Master</Box>
              <Wait width="6%" />
              <Box width="10%" className={`${STEP_FILL} ${SESSION_BORDER}`}>Create mez</Box>
              <Wait width="6%" />
              <Box width="10%" className={`${STEP_FILL} ${SESSION_BORDER}`}>Start jobs</Box>
              <Wait width="6%" />
              <Transcode width="18%" />
              <Box width="10%" className={`${STEP_FILL} ${SESSION_BORDER}`}>Finalize</Box>
              <Wait width="6%" />
            </div>
          </div>

          {/* After: the same steps inside one write session, one commit at the end */}
          <div>
            <RowLabel title="After · 1 commit" detail="one write token session" />
            <div className="flex gap-1.5">
              <Setup />
              <div className={`flex gap-1.5 p-1 -my-1 rounded-lg ${SESSION_BORDER}`} style={{ width: '62%' }}>
                <Box width="16%" className={STEP_FILL}>Master</Box>
                <Box width="16%" className={STEP_FILL}>Create mez</Box>
                <Box width="16%" className={STEP_FILL}>Start jobs</Box>
                <Transcode width="30%" />
                <Box width="16%" className={STEP_FILL}>Finalize</Box>
              </div>
              <Wait width="6%" />
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-muted-foreground font-light">
            <LegendItem swatch={`bg-foreground/[0.07] dark:bg-foreground/10 ${SESSION_BORDER}`}>
              Write token session (open → write → commit)
            </LegendItem>
            <LegendItem swatch="border border-dashed border-muted-foreground/40" style={WAIT_STYLE}>
              Commit &amp; publish confirmation
            </LegendItem>
            <LegendItem swatch="border border-dotted border-muted-foreground/50" style={TRANSCODE_STYLE}>
              Transcode (much longer, not to scale)
            </LegendItem>
            <LegendItem swatch="border border-border">
              Object creation &amp; permissions (same in both)
            </LegendItem>
          </div>
        </div>
      </div>

      {/* Stats */}
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
        {STATS.map(stat => (
          <div key={stat.label} className="border-l-2 border-border pl-4">
            <dt className="sr-only">{stat.label}</dt>
            <dd className="text-xl md:text-2xl font-light text-foreground">{stat.value}</dd>
            <dd className="text-sm font-light text-muted-foreground mt-1">{stat.label}</dd>
          </div>
        ))}
      </dl>
      <p className="-mt-4 text-xs font-light text-muted-foreground">
        Cost figures are estimates based on projected gas prices.
      </p>

      <figcaption className="text-sm font-light text-muted-foreground">
        Same upload, before and after. The win is fewer round-trips to the chain, not faster transcoding.
      </figcaption>
    </figure>
  );
}

/** Simplified, label-light version of the diagram for the Work page card thumbnail. */
export function IngestPipelineThumbnail() {
  const block = 'h-4 rounded-[3px] bg-foreground/15 dark:bg-foreground/20';
  const wait = 'h-4 rounded-[3px] border border-dashed border-muted-foreground/50';
  return (
    <div
      className="w-full aspect-[3/2] rounded-sm border border-border bg-muted/30 flex flex-col justify-center gap-4 px-4"
      role="img"
      aria-label="Diagram: four separate commits before, one write session with a single commit after"
    >
      <div>
        <p className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground mb-1.5">Before</p>
        <div className="flex gap-1">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className="flex gap-1 w-1/4">
              <div className={`${block} w-3/5`} />
              <div className={`${wait} w-2/5`} style={WAIT_STYLE} />
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground mb-1.5">After</p>
        <div className="flex gap-1">
          <div className="flex gap-1 p-0.5 -my-0.5 rounded-[5px] border border-foreground/40 w-[55%]">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className={`${block} w-1/4`} />
            ))}
          </div>
          <div className={`${wait} w-[10%]`} style={WAIT_STYLE} />
        </div>
      </div>
    </div>
  );
}
