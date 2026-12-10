import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import type { ProjectPreviewKind } from '../types';

/**
 * Small, code-drawn animated demos, one per project. Each replays a real result from that
 * project's README in a tiny browser-window frame. With reduced motion they show the final state.
 */

const FIRE = '#fb7185';
const MONO = 'var(--font-mono)';

export function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border border-rule bg-paper shadow-[0_8px_30px_-12px_rgb(0_0_0/0.35)]">
      <div className="flex items-center gap-1.5 border-b border-rule bg-card px-3 py-2">
        <span className="size-2.5 rounded-full bg-rule-strong" />
        <span className="size-2.5 rounded-full bg-rule-strong" />
        <span className="size-2.5 rounded-full bg-rule-strong" />
        <span className="ml-2 truncate font-mono text-[11px] text-muted">{title}</span>
      </div>
      <div className="p-4 font-mono text-[12px] leading-relaxed text-ink/85 sm:p-5">{children}</div>
    </div>
  );
}

/** Default playback speed for demo timelines: each step lasts this share of its listed time. Lower = faster. */
const STEP_SCALE = 0.7;

/** True while the demo is properly on screen; set by ProjectPreview. */
const PlayingContext = createContext(true);

/**
 * Steps through a looping timeline (one duration per step, in ms) and returns the current step.
 * Holds at the first step until the demo is properly in view, then plays from the start;
 * scrolling away resets it, so it always starts fresh when you reach it.
 */
function useTimeline(durations: number[], scale = STEP_SCALE): number {
  const reduce = useReducedMotion();
  const playing = useContext(PlayingContext);
  const key = durations.join(',');
  const [step, setStep] = useState(reduce ? durations.length - 1 : 0);

  useEffect(() => {
    const steps = key.split(',').map(Number);
    if (reduce) {
      setStep(steps.length - 1);
      return;
    }
    setStep(0);
    if (!playing) return;
    let i = 0;
    let timer = 0;
    const next = () => {
      timer = window.setTimeout(() => {
        i = (i + 1) % steps.length;
        setStep(i);
        next();
      }, steps[i] * scale);
    };
    next();
    return () => window.clearTimeout(timer);
  }, [key, reduce, playing, scale]);

  return step;
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-[10px] uppercase tracking-wider text-muted">{children}</p>;
}

/* ── 1. Butterfly Effect: one changed constant ripples out, then the proof ── */

function GraphEdge({
  from,
  to,
  lit,
  delay = 0,
  spark,
}: {
  from: [number, number];
  to: [number, number];
  lit: boolean;
  delay?: number;
  spark?: boolean;
}) {
  const d = `M${from[0]},${from[1]} C${from[0] + 16},${from[1]} ${to[0] - 16},${to[1]} ${to[0]},${to[1]}`;
  return (
    <g>
      <path d={d} fill="none" stroke="var(--rule-strong)" strokeWidth="1" strokeDasharray="2 3" />
      {/* the line draws itself from the change outwards */}
      <path
        d={d}
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        pathLength={1}
        strokeDasharray="1"
        style={{
          strokeDashoffset: lit ? 0 : 1,
          transition: lit ? `stroke-dashoffset 700ms ease-out ${delay}ms` : 'none',
        }}
      />
      {/* a bright spark runs ahead along it */}
      {spark && (
        <path
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.6"
          strokeLinecap="round"
          pathLength={1}
          className="edge-spark"
          style={{ animationDelay: `${delay}ms` }}
        />
      )}
    </g>
  );
}

function GraphNode({
  x,
  y,
  w,
  label,
  active,
  delay = 0,
  dim,
  status,
  showStatus,
  halo,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  active: boolean;
  delay?: number;
  dim?: boolean;
  status?: string;
  showStatus?: boolean;
  halo?: boolean;
}) {
  const proven = status === 'PROVEN' && showStatus;
  const ease = `${delay}ms`;
  return (
    <g style={{ transition: `opacity 300ms ${ease}` }} opacity={dim ? 0.4 : 1}>
      {halo && (
        <rect
          x={x - 3}
          y={y - 3}
          width={w + 6}
          height={26}
          rx={6}
          fill="none"
          stroke="var(--accent)"
          className="node-halo"
        />
      )}
      <rect
        x={x}
        y={y}
        width={w}
        height={20}
        rx={4}
        fill={proven ? 'color-mix(in oklab, var(--accent) 18%, var(--card))' : 'var(--card)'}
        stroke={active ? 'var(--accent)' : 'var(--rule-strong)'}
        style={{
          transition: `stroke 300ms ${ease}, fill 400ms ${ease}, filter 400ms ${ease}`,
          filter: proven ? 'drop-shadow(0 0 4px rgb(196 181 253 / 0.45))' : 'none',
        }}
      />
      <text
        x={x + 7}
        y={y + 13.5}
        fontSize="9"
        fontFamily={MONO}
        fill={active ? 'var(--ink)' : 'var(--muted)'}
        style={{ transition: `fill 300ms ${ease}` }}
      >
        {label}
      </text>
      {status && (
        <text
          x={x + w - 6}
          y={y + 13}
          textAnchor="end"
          fontSize="6.5"
          fontFamily={MONO}
          fill={status === 'PROVEN' ? 'var(--accent)' : 'var(--muted)'}
          opacity={showStatus ? 1 : 0}
          style={{ transition: showStatus ? `opacity 300ms ${ease}` : 'none' }}
        >
          {status}
        </text>
      )}
    </g>
  );
}

const BUTTERFLY_PARTS = [
  { name: 'cart', y: 4, status: 'PROVEN' },
  { name: 'order', y: 33, status: 'PROVEN' },
  { name: 'invoice', y: 62, status: 'PROVEN' },
  { name: 'refund', y: 91, status: 'POSSIBLE' },
  { name: 'search', y: 120, status: 'NO PATH' },
];

function ButterflyPreview() {
  // diff · trace · spread · five proof repeats · result
  const step = useTimeline([1200, 1000, 1300, 380, 380, 380, 380, 380, 3800], 0.7);
  const traced = step >= 1;
  const spread = step >= 2;
  const repeats = step >= 3 ? Math.min(step - 2, 5) : 0;
  const proved = step >= 8;

  const src = { x: 4, y: 62, w: 92 };
  const fn = { x: 118, y: 62, w: 80 };
  const partX = 226;
  const partW = 90;
  const reachable = BUTTERFLY_PARTS.filter((p) => p.status !== 'NO PATH');

  let status: ReactNode;
  if (proved) {
    status = (
      <>
        total <span className="text-muted">$10.31</span> → <span className="text-accent">$10.30</span>
        <span className="text-muted"> · tax $0.36 → $0.35</span>
      </>
    );
  } else if (repeats > 0) {
    status = (
      <span className="flex items-center gap-2">
        <span className="text-muted">proving old vs new</span>
        <span className="flex gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className={`size-2 rounded-[2px] transition-colors duration-200 ${i < repeats ? 'bg-accent' : 'bg-rule-strong'}`}
            />
          ))}
        </span>
        <span className="tabular-nums text-ink/80">{repeats}/5 differ</span>
      </span>
    );
  } else if (spread) {
    status = <span className="text-muted">reach: 4 parts, 1 with no known path</span>;
  } else if (traced) {
    status = <span className="text-muted">tracing ROUNDING_POINT → roundCents()</span>;
  } else {
    status = <span className="text-muted">semantic diff: behavior changed</span>;
  }

  return (
    <Frame title="butterfly analyze main my-branch">
      <div className="mb-3 space-y-0.5">
        <p className="text-muted">
          - ROUNDING_POINT = 0.5
        </p>
        <p
          className={`-mx-1.5 rounded px-1.5 transition-colors duration-500 ${
            step === 0 ? 'bg-accent/15' : 'bg-transparent'
          }`}
        >
          <span className="text-accent">+</span> ROUNDING_POINT = <span className="text-accent">0.49</span>
        </p>
      </div>

      <svg viewBox="-4 -4 328 152" className="block w-full overflow-visible" aria-hidden="true">
        <GraphEdge
          key="e0"
          from={[src.x + src.w, src.y + 10]}
          to={[fn.x, fn.y + 10]}
          lit={traced}
          spark={step === 1}
        />
        {reachable.map((p, i) => (
          <GraphEdge
            key={p.name}
            from={[fn.x + fn.w, fn.y + 10]}
            to={[partX, p.y + 10]}
            lit={spread}
            delay={i * 140}
            spark={step === 2}
          />
        ))}
        <GraphNode x={src.x} y={src.y} w={src.w} label="ROUNDING_POINT" active halo={step <= 1} />
        <GraphNode x={fn.x} y={fn.y} w={fn.w} label="roundCents()" active={traced} delay={traced ? 500 : 0} />
        {BUTTERFLY_PARTS.map((p, i) => {
          const reached = spread && p.status !== 'NO PATH';
          return (
            <GraphNode
              key={p.name}
              x={partX}
              y={p.y}
              w={partW}
              label={p.name}
              active={reached}
              delay={reached ? 550 + i * 140 : 0}
              dim={p.status === 'NO PATH' && spread}
              status={p.status}
              showStatus={proved}
            />
          );
        })}
      </svg>

      <p className="mt-3 h-5 truncate">{status}</p>
    </Frame>
  );
}

/* ── 2. Secure Company Assistant: access revoked mid-answer, the stream stops ── */

const GATE = { x: 150, y: 60 };
const DOCS = [
  { name: 'finance', y: 14 },
  { name: 'wiki', y: 49 },
  { name: 'hr', y: 84 },
];
const docEdge = (y: number) => `M248,${y + 11} C214,${y + 11} 196,${GATE.y} ${GATE.x + 16},${GATE.y}`;
const glow = 'drop-shadow(0 0 3px rgb(196 181 253 / 0.75))';

function Lock({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 2},${y - 1} v-1.6 a2,2 0 0 1 4,0 v1.6`} fill="none" stroke="var(--muted)" strokeWidth="1.1" />
      <rect x={x - 3.5} y={y - 1} width={7} height={5.5} rx={1} fill="var(--muted)" />
    </g>
  );
}

/** A small "✕" where a connection is cut. */
function Cut({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" style={{ filter: glow }}>
      <path d={`M${x - 3},${y - 3} L${x + 3},${y + 3} M${x + 3},${y - 3} L${x - 3},${y + 3}`} />
    </g>
  );
}

/** Animated flowing dashes along a path, in the direction the path is drawn. */
function Flow({ d }: { d: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="var(--accent)"
      strokeWidth="1.8"
      strokeLinecap="round"
      pathLength={1}
      className="flow-dash"
      style={{ filter: glow }}
    />
  );
}

function SecureAssistantPreview() {
  // ask · policy check · answer streams (3 chunks) · finance revoked mid-answer · leak scoreboard
  const step = useTimeline([900, 900, 600, 600, 600, 1200, 3400], 0.95);
  const chunks = ['EU refunds in Q3 came to', ' €48,200 across 312', ' orders [1], mostly'];
  const asking = step === 0;
  const checked = step >= 1;
  const streaming = step >= 2 && step <= 4;
  const revoked = step >= 5;
  const stats = step >= 6;
  const shown = step >= 2 ? Math.min(step - 1, 3) : 0;
  const leaks = [
    { label: 'plain RAG', n: 125 },
    { label: 'stale sync', n: 73 },
    { label: 'this project', n: 0 },
  ];

  const docState = (name: string) => {
    if (!checked) return 'idle';
    if (name === 'hr' || (name === 'finance' && revoked)) return 'locked';
    return 'ok';
  };

  return (
    <Frame title="assistant · signed in as bob">
      <svg viewBox="0 0 320 112" className="w-full" role="img" aria-label="bob asks: What were EU refunds in Q3?">
        {/* bob's question */}
        <rect x={4} y={5} width={150} height={21} rx={10.5} fill="var(--card)" stroke="var(--rule-strong)" />
        <path d="M24,26 L29,32 L33,26" fill="var(--card)" stroke="var(--rule-strong)" />
        <rect x={23} y={24.5} width={11} height={2} fill="var(--card)" />
        <text x={79} y={15.5} textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontFamily={MONO} fill="var(--ink)">
          <tspan fill="var(--accent)">?</tspan> What were EU refunds in Q3?
        </text>

        {/* connections */}
        <path d={`M45,${GATE.y} L${GATE.x - 14},${GATE.y}`} stroke="var(--rule-strong)" strokeDasharray="2 3" />
        {DOCS.map((d) => (
          <path
            key={d.name}
            d={docEdge(d.y)}
            fill="none"
            stroke="var(--rule-strong)"
            strokeDasharray="2 3"
            opacity={docState(d.name) === 'locked' ? 0.45 : 1}
            style={{ transition: 'opacity 300ms' }}
          />
        ))}

        {/* the question travels to the policy check */}
        {asking && <Flow d={`M45,${GATE.y} L${GATE.x - 14},${GATE.y}`} />}
        {/* allowed documents stream through the check into bob's answer */}
        {streaming && (
          <>
            <Flow d={docEdge(DOCS[0].y)} />
            <Flow d={docEdge(DOCS[1].y)} />
            <Flow d={`M${GATE.x - 14},${GATE.y} L45,${GATE.y}`} />
          </>
        )}
        {checked && <Cut x={205} y={77.5} />}
        {revoked && <Cut x={205} y={42.5} />}

        {/* bob */}
        <circle cx={30} cy={GATE.y} r={14} fill="var(--card)" stroke="var(--accent)" strokeOpacity="0.7" />
        <circle cx={30} cy={GATE.y - 4} r={3.6} fill="var(--accent)" />
        <path d={`M23,${GATE.y + 8} a7,6.5 0 0 1 14,0`} fill="var(--accent)" />
        <text x={30} y={GATE.y + 27} textAnchor="middle" fontSize="8" fontFamily={MONO} fill="var(--muted)">
          bob
        </text>

        {/* the policy check */}
        {(step === 1 || step === 5) && (
          <circle cx={GATE.x} cy={GATE.y} r={23} fill="none" stroke="var(--accent)" className="node-halo" />
        )}
        <path
          d={`M150,42 L165,47.5 L165,60 C165,70 158,76.5 150,79.5 C142,76.5 135,70 135,60 L135,47.5 Z`}
          fill="color-mix(in oklab, var(--accent) 22%, var(--card))"
          stroke="var(--accent)"
          strokeWidth="1.2"
          style={{ filter: streaming || revoked ? glow : 'none', transition: 'filter 300ms' }}
        />
        <circle cx={GATE.x} cy={57} r={3} fill="var(--paper)" />
        <rect x={GATE.x - 1.2} y={58.5} width={2.4} height={7} rx={1} fill="var(--paper)" />
        <text x={GATE.x} y={96} textAnchor="middle" fontSize="8" fontFamily={MONO} fill="var(--muted)">
          policy
        </text>
        <text
          x={GATE.x + 12}
          y={37}
          textAnchor="middle"
          fontSize="7.5"
          fontFamily={MONO}
          fill="var(--accent)"
          opacity={revoked ? 1 : 0}
          style={{ transition: 'opacity 300ms' }}
        >
          finance revoked
        </text>

        {/* documents */}
        {DOCS.map((d) => {
          const state = docState(d.name);
          return (
            <g key={d.name} opacity={state === 'locked' ? 0.55 : 1} style={{ transition: 'opacity 300ms' }}>
              <rect
                x={248}
                y={d.y}
                width={64}
                height={22}
                rx={4}
                fill="var(--card)"
                stroke={state === 'ok' ? 'var(--accent)' : 'var(--rule-strong)'}
                style={{ transition: 'stroke 300ms' }}
              />
              <text x={256} y={d.y + 14.5} fontSize="9" fontFamily={MONO} fill={state === 'ok' ? 'var(--ink)' : 'var(--muted)'}>
                {d.name}
              </text>
              {state === 'ok' && (
                <text x={303} y={d.y + 14.5} textAnchor="middle" fontSize="9" fill="var(--accent)">
                  ✓
                </text>
              )}
              {state === 'locked' && <Lock x={303} y={d.y + 11} />}
            </g>
          );
        })}
        {/* the moment access is revoked */}
        {revoked && !stats && (
          <rect x={244} y={10} width={72} height={30} rx={6} fill="var(--accent)" className="shutter-flash" />
        )}
      </svg>

      <p className="mt-1 min-h-[2.75em] font-serif text-[14px] leading-snug text-ink/90">
        {chunks.slice(0, shown).join('')}
        {streaming && <span className="cursor-blink text-accent">▏</span>}
        {revoked && (
          <span className="ml-1.5 whitespace-nowrap font-mono text-[11px] text-accent">■ stream stopped</span>
        )}
      </p>

      <div className="mt-2">
        <Label>Questions with a leak, of 150</Label>
      </div>
      <ul className="mt-1.5 space-y-1.5">
        {leaks.map((l) => (
          <li key={l.label} className="grid grid-cols-[6rem_1fr_2rem] items-center gap-3">
            <span className="truncate text-ink/80">{l.label}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-rule">
              <span
                className="block h-full rounded-full"
                style={{
                  width: stats ? `${(l.n / 150) * 100}%` : 0,
                  background: 'var(--accent)',
                  transition: stats ? 'width 800ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
                }}
              />
            </span>
            <span
              className={`text-right tabular-nums ${l.n === 0 ? 'font-semibold text-accent' : 'text-muted'}`}
              style={l.n === 0 && stats ? { textShadow: '0 0 8px rgb(196 181 253 / 0.8)' } : undefined}
            >
              {stats ? l.n : '·'}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/* ── 3. Codebase City: a commit goes out, one building catches fire, replay confirms ── */

const CITY = [
  [34, 52, 28, 44],
  [22, 40, 58, 30],
  [46, 26, 36, 20],
];
const BURNING = { gx: 2, gy: 1 };

function iso(gx: number, gy: number, z: number): [number, number] {
  return [160 + (gx - gy) * 24, 58 + (gx + gy) * 13 - z];
}
const points = (...ps: [number, number][]) => ps.map((p) => p.join(',')).join(' ');

function CityBuilding({ gx, gy, h, burning }: { gx: number; gy: number; h: number; burning: boolean }) {
  const s = 0.72;
  const x0 = gx + 0.14;
  const y0 = gy + 0.14;
  const x1 = x0 + s;
  const y1 = y0 + s;
  const tint = (base: string, pct: number) => (burning ? `color-mix(in oklab, ${FIRE} ${pct}%, ${base})` : base);

  const windows: ReactNode[] = [];
  for (let z = 7, level = 0; z < h - 4; z += 8, level++) {
    [0.3, 0.7].forEach((f, col) => {
      [
        { face: 0, p: iso(x0 + s * f, y1, z) },
        { face: 1, p: iso(x1, y0 + s * f, z) },
      ].forEach(({ face, p }) => {
        const seed = gx * 31 + gy * 17 + level * 7 + col * 3 + face * 11;
        if (seed % 3 === 0) return;
        windows.push(
          <rect
            key={`${level}-${col}-${face}`}
            x={p[0] - 1.4}
            y={p[1] - 2}
            width={2.8}
            height={3}
            fill={burning ? FIRE : 'var(--accent)'}
            className={burning ? 'fire-pulse' : 'city-window'}
            style={{ animationDelay: `${(seed % 7) * 0.45}s` }}
          />,
        );
      });
    });
  }

  const faceStyle = { transition: 'fill 400ms' };
  return (
    <g>
      <polygon
        points={points(iso(x0, y1, 0), iso(x1, y1, 0), iso(x1, y1, h), iso(x0, y1, h))}
        style={{ ...faceStyle, fill: tint('var(--card)', 30) }}
        stroke="var(--rule-strong)"
        strokeWidth="0.5"
      />
      <polygon
        points={points(iso(x1, y0, 0), iso(x1, y1, 0), iso(x1, y1, h), iso(x1, y0, h))}
        style={{ ...faceStyle, fill: tint('#121116', 22) }}
        stroke="var(--rule-strong)"
        strokeWidth="0.5"
      />
      <polygon
        points={points(iso(x0, y0, h), iso(x1, y0, h), iso(x1, y1, h), iso(x0, y1, h))}
        style={{ ...faceStyle, fill: tint('var(--soft)', 55) }}
        stroke="var(--rule-strong)"
        strokeWidth="0.5"
      />
      {windows}
    </g>
  );
}

function CodebaseCityPreview() {
  const step = useTimeline([1500, 1000, 1500, 3400], 0.6);
  const deployed = step >= 1;
  const burning = step >= 2;
  const confirmed = step >= 3;

  const buildings = CITY.flatMap((row, gy) => row.map((h, gx) => ({ gx, gy, h }))).sort(
    (a, b) => a.gx + a.gy - (b.gx + b.gy),
  );

  return (
    <Frame title="codebase city · demo shop">
      <p className="flex items-center gap-2 text-[11px]">
        <span className="text-muted">checkout</span>
        <span className={`tabular-nums transition-colors ${burning ? '' : 'text-ok'}`} style={burning ? { color: FIRE } : {}}>
          {burning ? '9.8% errors ↑' : '0.4% errors'}
        </span>
        <span className={`ml-auto transition-opacity duration-300 ${deployed ? 'opacity-100' : 'opacity-0'}`}>
          <span className="text-accent">●</span> deploy a3f9c1
        </span>
      </p>

      <svg viewBox="52 14 240 136" className="mt-1 block w-full" aria-hidden="true">
        {buildings.map((b) => (
          <CityBuilding
            key={`${b.gx}-${b.gy}`}
            {...b}
            burning={burning && b.gx === BURNING.gx && b.gy === BURNING.gy}
          />
        ))}
      </svg>

      <p className={`mt-2 truncate transition-opacity duration-300 ${confirmed ? 'opacity-100' : 'opacity-0'}`}>
        <span style={{ color: FIRE }}>CONFIRMED</span>
        <span className="text-muted"> · a3f9c1 fails 5/5, parent passes</span>
      </p>
    </Frame>
  );
}

/* ── 4. LLM Gateway: 1,000 requests at once, budget for exactly 100 ── */

/** Counts from `from` up to `to` (ease-out) once `active` turns on; shows `to` with reduced motion. */
function useCountUp(from: number, to: number, active: boolean, ms: number): number {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(from);
  useLayoutEffect(() => {
    if (reduce) {
      setValue(to);
      return;
    }
    // While inactive, hold the last value (so a fading label doesn't jump back to the start).
    if (!active) return;
    setValue(from);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min((now - t0) / ms, 1);
      setValue(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from, to, active, ms, reduce]);
  return value;
}

const OVERRUN_MS = 2200;

function LlmGatewayPreview() {
  const step = useTimeline([600, ...Array<number>(10).fill(170), 1300, 4600]);
  const p = Math.min(step, 10) / 10;
  const succeeded = Math.round(100 * p);
  const rejected = Math.round(900 * p);
  const naive = step >= 11;
  const over = useCountUp(1, 6.02, naive, OVERRUN_MS);
  const LIMIT = 60; // where the budget line sits on the bars, in %
  // The red overrun grows in lockstep with the "× over" counter.
  const overrun = naive ? ((over - 1) / (6.02 - 1)) * (100 - LIMIT) : 0;

  return (
    <Frame title="gateway · team budget">
      <div className="flex justify-between text-[11px] text-muted">
        <span>1,000 requests at once</span>
        <span>budget: 100</span>
      </div>

      <div className="mt-4 grid grid-cols-[4.5rem_1fr] items-center gap-x-3 gap-y-3">
        <span className="text-ink/80">gateway</span>
        <span className="relative h-2.5 rounded-sm bg-rule">
          <span
            className="block h-full rounded-sm bg-accent"
            style={{ width: `${p * LIMIT}%`, transition: step === 0 ? 'none' : 'width 170ms linear' }}
          />
          <span className="absolute -inset-y-1 w-px bg-ink/60" style={{ left: `${LIMIT}%` }} />
        </span>

        <span className="text-ink/80 transition-colors duration-300" style={naive ? { color: FIRE } : undefined}>
          naive
        </span>
        <span className="relative h-2.5 rounded-sm bg-rule">
          {/* keeps pace with the gateway up to the budget… */}
          <span
            className="absolute inset-y-0 left-0 rounded-l-sm bg-ink/35"
            style={{ width: `${p * LIMIT}%`, transition: step === 0 ? 'none' : 'width 170ms linear' }}
          />
          {/* …then blows straight through it */}
          <span
            className="overrun-stripes absolute inset-y-0 rounded-r-sm"
            style={{
              left: `${LIMIT}%`,
              width: `${overrun}%`,
              backgroundColor: FIRE,
              boxShadow: naive ? '0 0 12px rgb(251 113 133 / 0.55)' : 'none',
              transition: naive ? 'box-shadow 400ms' : 'none',
            }}
          >
            {naive && (
              <span
                className="absolute -inset-y-0.5 -right-0.5 w-1 rounded-full bg-white/90"
                style={{ boxShadow: `0 0 8px 1px ${FIRE}` }}
              />
            )}
          </span>
          <span
            className="absolute -inset-y-1 w-px transition-colors duration-300"
            style={{ left: `${LIMIT}%`, background: naive ? FIRE : 'color-mix(in oklab, var(--ink) 60%, transparent)' }}
          />
          {naive && (
            <span
              className="breach-flash absolute top-1/2 size-5 rounded-full border-2"
              style={{ left: `${LIMIT}%`, borderColor: FIRE }}
            />
          )}
        </span>
      </div>

      <p className="mt-4 tabular-nums">
        <span className="text-ok">{succeeded}</span> <span className="text-muted">succeeded ·</span> {rejected}{' '}
        <span className="text-muted">rejected</span>
      </p>
      <p className="mt-1 truncate">
        <span className={`transition-opacity duration-300 ${naive ? 'opacity-100' : 'opacity-0'}`}>
          <span className="text-muted">naive check:</span>{' '}
          <span className="tabular-nums" style={{ color: FIRE }}>
            {over.toFixed(2)}× over
          </span>
          <span className="text-muted"> · gateway exact 20/20 runs</span>
        </span>
      </p>
    </Frame>
  );
}

/* ── 5. ToolSight: sensors + an occasional photo decide when to change a cutting tool ── */

const WAVE = (() => {
  const w = 300;
  const parts: string[] = [];
  for (let x = 0; x <= w * 2; x += 3) {
    const t = (x / w) * Math.PI * 2;
    const y = 11 + Math.sin(t * 9) * 3.6 + Math.sin(t * 23) * 2.4 + Math.sin(t * 47) * 1.3;
    parts.push(`${x === 0 ? 'M' : 'L'}${x},${y.toFixed(2)}`);
  }
  return parts.join(' ');
})();

const TOOL_STEPS = [
  { cut: 40, wear: 82, band: 38, decision: 'keep cutting', tone: 'ok' },
  { cut: 74, wear: 140, band: 46, decision: 'take a photo', tone: 'accent' },
  { cut: 74, wear: 150, band: 18, decision: 'keep cutting', tone: 'ok' },
  { cut: 112, wear: 214, band: 22, decision: 'change the tool', tone: 'fire' },
] as const;

function ToolSightPreview() {
  const step = useTimeline([1500, 1100, 1300, 3200], 1.1);
  const now = TOOL_STEPS[step];
  const seen = [{ cut: 0, wear: 12, band: 10 }, ...TOOL_STEPS.slice(0, step + 1)];

  const X = (cut: number) => 14 + (cut / 120) * 280;
  const Y = (wear: number) => 96 - (wear / 260) * 88;
  const line = seen.map((s, i) => `${i ? 'L' : 'M'}${X(s.cut)},${Y(s.wear)}`).join(' ');
  const band = [
    ...seen.map((s) => `${X(s.cut)},${Y(s.wear + s.band)}`),
    ...[...seen].reverse().map((s) => `${X(s.cut)},${Y(s.wear - s.band)}`),
  ].join(' ');
  const toneColor = now.tone === 'fire' ? FIRE : now.tone === 'ok' ? 'var(--ok)' : 'var(--accent)';

  return (
    <Frame title="toolsight · tool 12">
      <div className="flex items-center gap-3 text-[11px]">
        <span className="tabular-nums text-muted">cut {now.cut}</span>
        <span className="tabular-nums text-ink/80">
          {now.wear} ± {now.band} µm
        </span>
        <span
          className="ml-auto rounded border px-2 py-0.5 transition-colors"
          style={{ color: toneColor, borderColor: `color-mix(in oklab, ${toneColor} 45%, transparent)` }}
        >
          {now.decision}
        </span>
      </div>

      <svg viewBox="0 0 300 22" preserveAspectRatio="none" className="mt-3 block h-6 w-full" aria-hidden="true">
        <g className="wave-scroll">
          <path d={WAVE} fill="none" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1" />
        </g>
      </svg>

      <div className="relative mt-2">
        <svg viewBox="0 0 300 104" className="block w-full" aria-hidden="true">
          <line x1="14" x2="294" y1={Y(200)} y2={Y(200)} stroke={FIRE} strokeOpacity="0.6" strokeDasharray="3 3" />
          <text x="292" y={Y(200) - 3} textAnchor="end" fontSize="7" fontFamily={MONO} fill={FIRE}>
            limit
          </text>
          <line x1="14" x2="294" y1="96" y2="96" stroke="var(--rule-strong)" />
          <polygon points={band} fill="var(--accent)" fillOpacity="0.14" />
          <path d={line} fill="none" stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx={X(now.cut)} cy={Y(now.wear)} r="3" fill="var(--accent)" />
          <text x="14" y="103.5" fontSize="6.5" fontFamily={MONO} fill="var(--muted)">
            cut 0
          </text>
          <text x="294" y="103.5" textAnchor="end" fontSize="6.5" fontFamily={MONO} fill="var(--muted)">
            120
          </text>
        </svg>
        {step === 1 && <span key="flash" className="shutter-flash pointer-events-none absolute inset-0 rounded bg-ink" />}
      </div>

      <p className="mt-2 truncate">
        <span className="text-muted">unseen tools:</span> beats cut count by 34 µm
      </p>
    </Frame>
  );
}

function PreviewFor({ kind }: { kind: ProjectPreviewKind }) {
  switch (kind) {
    case 'butterfly-effect':
      return <ButterflyPreview />;
    case 'secure-assistant':
      return <SecureAssistantPreview />;
    case 'codebase-city':
      return <CodebaseCityPreview />;
    case 'llm-gateway':
      return <LlmGatewayPreview />;
    case 'toolsight':
      return <ToolSightPreview />;
  }
}

/** Plays a project's demo only while at least 60% of it is on screen. */
export function ProjectPreview({ kind }: { kind: ProjectPreviewKind }) {
  const ref = useRef<HTMLDivElement>(null);
  const playing = useInView(ref, { amount: 0.6 });
  return (
    <div ref={ref}>
      <PlayingContext.Provider value={playing}>
        <PreviewFor kind={kind} />
      </PlayingContext.Provider>
    </div>
  );
}
