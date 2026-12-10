import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
const SPIN_FRAME_MS = 80;
const SPIN_MS = 700; // spin a little while, then show OK

/**
 * A minimal boot-status mark: a short spinner, then a lavender "[ OK ]".
 * Decorative only (hidden from screen readers). Reduced motion shows OK straight away.
 */
export function BootLine({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [ok, setOk] = useState(!!reduce);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const spin = window.setInterval(() => setFrame((f) => (f + 1) % SPINNER.length), SPIN_FRAME_MS);
    const done = window.setTimeout(() => {
      window.clearInterval(spin);
      setOk(true);
    }, SPIN_MS);
    return () => {
      window.clearInterval(spin);
      window.clearTimeout(done);
    };
  }, [reduce]);

  return (
    <p aria-hidden="true" className={className}>
      <span className="text-muted">[</span>
      <span className={`inline-block w-[4ch] text-center ${ok ? 'font-medium text-accent' : 'text-accent'}`}>
        {ok ? 'OK' : SPINNER[frame]}
      </span>
      <span className="text-muted">]</span>
    </p>
  );
}
