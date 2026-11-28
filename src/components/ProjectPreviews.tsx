import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { Search } from 'lucide-react';
import type { ProjectPreviewKind } from '../types';

/**
 * Small, code-drawn front-end demos for the SAMPLE projects.
 * Each sits in a tiny browser-window frame. Animations are CSS/SVG loops that
 * stop when the visitor prefers reduced motion.
 */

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

/* ── 1. Semantic search (RAG) ───────────────────────────────────────────── */

function RagSearchPreview() {
  const sources = [
    { name: 'raft-paper.pdf · p.4', score: 0.92 },
    { name: 'notes/consensus.md · §3', score: 0.87 },
    { name: 'lecture-07.txt', score: 0.71 },
  ];
  return (
    <Frame title="localhost:8000 · docsearch">
      <div className="flex items-center gap-2 rounded-md border border-rule bg-card px-3 py-2">
        <Search className="size-3.5 shrink-0 text-muted" />
        <span className="truncate text-ink">How does Raft elect a leader?</span>
        <span className="cursor-blink text-accent">▏</span>
      </div>

      <p className="mt-4 text-[10px] uppercase tracking-wider text-muted">Answer</p>
      <p className="mt-1 font-serif text-[14px] leading-snug text-ink/90">
        A follower that misses heartbeats until its election timeout becomes a candidate and requests
        votes; a majority makes it leader.
        <sup className="ml-0.5 font-mono text-accent">[1]</sup>
        <sup className="font-mono text-accent">[2]</sup>
      </p>

      <p className="mt-4 text-[10px] uppercase tracking-wider text-muted">Sources</p>
      <ul className="mt-1.5 space-y-1.5">
        {sources.map((s, i) => (
          <li key={s.name} className="grid grid-cols-[1fr_5rem_2.25rem] items-center gap-3">
            <span className="truncate text-ink/80">
              <span className="text-accent">[{i + 1}]</span> {s.name}
            </span>
            <span className="h-1.5 overflow-hidden rounded-full bg-rule">
              <span
                className="preview-bar block h-full rounded-full bg-accent"
                style={{ '--w': `${s.score * 100}%`, animationDelay: `${i * 0.15}s` } as CSSProperties}
              />
            </span>
            <span className="text-right tabular-nums text-muted">{s.score.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/* ── 2. Raft key-value cluster ──────────────────────────────────────────── */

function KvClusterPreview() {
  const reduce = useReducedMotion();
  const leader = { x: 150, y: 70 };
  const followers = [
    { id: 'n2', x: 45, y: 28 },
    { id: 'n3', x: 255, y: 28 },
    { id: 'n4', x: 45, y: 112 },
    { id: 'n5', x: 255, y: 112 },
  ];

  return (
    <Frame title="raft-kv · cluster status">
      <svg viewBox="0 0 300 140" className="block w-full" aria-hidden="true">
        {followers.map((f) => (
          <line
            key={`l-${f.id}`}
            x1={leader.x}
            y1={leader.y}
            x2={f.x}
            y2={f.y}
            stroke="var(--rule-strong)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        ))}

        {/* heartbeats travelling from the leader to each follower */}
        {!reduce &&
          followers.map((f, i) => (
            <circle key={`hb-${f.id}`} r="3" fill="var(--accent)">
              <animateMotion
                dur="1.6s"
                begin={`${i * 0.2}s`}
                repeatCount="indefinite"
                path={`M${leader.x},${leader.y} L${f.x},${f.y}`}
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.15;0.8;1"
                dur="1.6s"
                begin={`${i * 0.2}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}

        {followers.map((f) => (
          <g key={f.id}>
            <circle cx={f.x} cy={f.y} r="15" fill="var(--card)" stroke="var(--rule-strong)" />
            <text x={f.x} y={f.y + 4} textAnchor="middle" fontSize="10" fill="var(--muted)" fontFamily="var(--font-mono)">
              {f.id}
            </text>
          </g>
        ))}

        <circle cx={leader.x} cy={leader.y} r="24" fill="var(--accent)" opacity="0.12">
          {!reduce && <animate attributeName="r" values="22;28;22" dur="1.6s" repeatCount="indefinite" />}
        </circle>
        <circle cx={leader.x} cy={leader.y} r="19" fill="var(--card)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x={leader.x} y={leader.y + 4} textAnchor="middle" fontSize="10" fill="var(--accent)" fontFamily="var(--font-mono)">
          n1
        </text>
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted">
        <span>
          <span className="text-accent">●</span> leader n1
        </span>
        <span>term 7</span>
        <span>
          <span className="text-ok">4/4</span> in sync
        </span>
      </div>
      <p className="mt-2 truncate text-ink/85">
        <span className="text-accent">&gt;</span> SET user:42 &quot;pranit&quot;{' '}
        <span className="text-ok">✓ committed</span>
      </p>
    </Frame>
  );
}

/* ── 3. API gateway request log ─────────────────────────────────────────── */

function ApiGatewayPreview() {
  const rows = [
    { m: 'GET', p: '/v1/users', s: 200, t: '12ms', tag: 'auth' },
    { m: 'POST', p: '/v1/orders', s: 201, t: '48ms', tag: 'auth' },
    { m: 'GET', p: '/v1/users/42', s: 200, t: '3ms', tag: 'cache' },
    { m: 'GET', p: '/v1/search', s: 429, t: '—', tag: 'limited' },
    { m: 'GET', p: '/v1/health', s: 200, t: '1ms', tag: '' },
  ];
  const tokens = 6;

  // One coordinated loop: lines stream in one by one, the full log holds, then it clears
  // together and starts again. (Separate per-line CSS loops drifted and made lines blink out.)
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? rows.length : 0);
  useEffect(() => {
    if (reduce) return setShown(rows.length);
    let timer = 0;
    const step = (n: number) => {
      setShown(n);
      if (n < rows.length) timer = window.setTimeout(() => step(n + 1), 450);
      else timer = window.setTimeout(() => step(0), 2600); // hold the full log, then clear
    };
    timer = window.setTimeout(() => step(1), 300);
    return () => window.clearTimeout(timer);
  }, [reduce, rows.length]);

  return (
    <Frame title="gateway · live requests">
      <div className="grid grid-cols-[2.75rem_1fr_2.25rem_2.5rem] gap-x-3 border-b border-rule pb-1.5 text-[10px] uppercase tracking-wider text-muted sm:grid-cols-[2.75rem_1fr_2.25rem_2.5rem_3.5rem]">
        <span>Method</span>
        <span>Path</span>
        <span>Code</span>
        <span className="text-right">Time</span>
        <span className="hidden sm:block">Note</span>
      </div>
      <ul className="mt-1">
        {rows.map((r, i) => (
          <li
            key={r.p}
            className={`grid grid-cols-[2.75rem_1fr_2.25rem_2.5rem] gap-x-3 py-[3px] transition-[opacity,transform] duration-300 ease-out sm:grid-cols-[2.75rem_1fr_2.25rem_2.5rem_3.5rem] ${
              i < shown ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
            }`}
          >
            <span className="text-ink/70">{r.m}</span>
            <span className="truncate text-ink/90">{r.p}</span>
            <span className={r.s >= 400 ? 'text-accent' : 'text-ok'}>{r.s}</span>
            <span className="text-right tabular-nums text-muted">{r.t}</span>
            <span className={`hidden sm:block ${r.tag === 'limited' ? 'text-accent' : 'text-muted'}`}>{r.tag}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center gap-3 border-t border-rule pt-2.5 text-[11px] text-muted">
        <span>rate limit</span>
        <span className="flex gap-0.5">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={`h-2.5 w-1.5 rounded-[1px] ${i < tokens ? 'bg-accent' : 'bg-rule-strong'}`} />
          ))}
        </span>
        <span className="tabular-nums">{tokens}/8 tokens</span>
      </div>
    </Frame>
  );
}

export function ProjectPreview({ kind }: { kind: ProjectPreviewKind }) {
  switch (kind) {
    case 'rag-search':
      return <RagSearchPreview />;
    case 'kv-cluster':
      return <KvClusterPreview />;
    case 'api-gateway':
      return <ApiGatewayPreview />;
  }
}
