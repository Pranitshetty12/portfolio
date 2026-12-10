import { useEffect, useRef, useState, type ReactElement } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '../lib/utils';

/**
 * A shaded graphite pixel-art robot drawn from a character map, with lavender
 * lights and a faint lavender outline so it stands out on the dark page.
 *   h = highlight   b = body   d = shadow   s = screen   m = mouth
 *   a = antenna light   c = chest light
 *   L = left arm   D = right arm (down)   U = right arm (raised, used for waving)
 * The eyes are drawn separately so they can follow the pointer.
 */
const ROBOT = [
  '......a......',
  '......h......',
  '..hhhhhhhhh..',
  '..bsssssssd..',
  '..bsssssssd..',
  '..bsssssssd..',
  '..bssmmmssd.U',
  '..bbbbbbbbd.U',
  '....dbbbd...U',
  '.LhhhhhhhhdD.',
  '.L.bbcbbbd.D.',
  '...dd...dd...',
];

// Graphite robot with pixel shading: h = top highlight, b = body, d = shadow side,
// s = dark screen, c = lavender chest light. A faint lavender outline lifts it off the page.
const BODY = '#2b2933';
const COLORS: Record<string, string> = {
  h: '#45414f',
  b: BODY,
  d: '#1a1920',
  s: '#0b0a0f',
  m: 'color-mix(in oklab, var(--accent) 55%, #0b0a0f)',
  a: 'var(--accent)',
  c: 'var(--accent)',
  L: BODY,
  D: BODY,
  U: BODY,
};
const OUTLINE_COLOR = 'rgb(196 181 253 / 0.28)';
const OUTLINE = ['1px 0', '-1px 0', '0 1px', '0 -1px']
  .map((offset) => `drop-shadow(${offset} 0 ${OUTLINE_COLOR})`)
  .join(' ');

const GROUPS: Record<string, string> = { a: 'pet-antenna', D: 'arm-down', U: 'arm-up' };

const MESSAGES = ['hello, world', 'beep boop', '200 OK', 'npm run dev'];

function RobotSvg({ scale, look }: { scale: number; look: number }) {
  const width = ROBOT[0].length;
  const height = ROBOT.length;
  const groups: Record<string, ReactElement[]> = {};

  ROBOT.forEach((row, y) =>
    Array.from(row).forEach((char, x) => {
      const fill = COLORS[char];
      if (!fill) return;
      const group = GROUPS[char] ?? '';
      (groups[group] ??= []).push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />);
    }),
  );

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width * scale}
      height={height * scale}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="block"
      style={{ filter: OUTLINE }}
    >
      {Object.entries(groups).map(([className, rects]) => (
        <g key={className || 'base'} className={className || undefined}>
          {rects}
        </g>
      ))}
      {/* eyes: shifted left/right to look toward the pointer, and they blink */}
      <g transform={`translate(${look} 0)`} style={{ transition: 'transform 160ms ease-out' }}>
        <g className="pet-blink" style={{ filter: 'drop-shadow(0 0 0.6px var(--accent))' }}>
          <rect x={4} y={4} width={1} height={1} fill="var(--accent)" />
          <rect x={8} y={4} width={1} height={1} fill="var(--accent)" />
        </g>
      </g>
    </svg>
  );
}

/** The robot pet: bobs, blinks, watches the pointer, and hops + waves + talks when poked. */
export function RobotPet({ scale = 3, className }: { scale?: number; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const [look, setLook] = useState(0);
  const [hops, setHops] = useState(0);
  const [talking, setTalking] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  // Eyes follow the pointer horizontally (mouse/trackpad only, not with reduced motion).
  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const dx = e.clientX - (rect.left + rect.width / 2);
        setLook(Math.abs(dx) < 40 ? 0 : dx < 0 ? -1 : 1);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reduce]);

  // Hide the speech bubble again after a moment.
  useEffect(() => {
    if (!talking) return;
    const t = window.setTimeout(() => setTalking(false), 1800);
    return () => window.clearTimeout(t);
  }, [talking, hops]);

  const poke = () => {
    if (talking) setMessageIndex((i) => (i + 1) % MESSAGES.length);
    setHops((n) => n + 1);
    setTalking(true);
  };

  const message = MESSAGES[messageIndex];

  return (
    <button
      ref={ref}
      type="button"
      aria-label={`Robot says ${message}`}
      onClick={poke}
      onMouseEnter={poke}
      className={cn('pointer-events-auto absolute z-20 cursor-pointer focus-ring', className)}
    >
      <span className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2">
        <span
          aria-live="polite"
          className={cn(
            'block whitespace-nowrap rounded-md bg-ink px-2 py-1 font-mono text-[11px] leading-none text-paper',
            'transition-[opacity,transform] duration-150 ease-[var(--ease-out)]',
            talking ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0',
          )}
        >
          {talking ? message : ''}
        </span>
      </span>

      <span className="pet-bob block">
        <span key={hops} className={cn('block', hops > 0 && 'pet-hop', talking && 'pet-waving')}>
          <RobotSvg scale={scale} look={look} />
        </span>
      </span>
    </button>
  );
}
