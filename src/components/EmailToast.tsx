import { useEffect } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Check, X } from 'lucide-react';

/**
 * Popup shown after the dock's Email button copies the address.
 * `mailto:` links do nothing on computers without a default mail app,
 * so this offers Gmail and Outlook web compose instead.
 */
export function EmailToast({
  email,
  open,
  copied,
  onClose,
}: {
  email: string;
  open: boolean;
  /** false if the clipboard was unavailable: the address is still shown to copy by hand */
  copied: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(onClose, 6000);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  // Web compose links work in any browser — no desktop mail app needed.
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(email)}`;

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-40 flex justify-center px-4">
      <AnimatePresence>
        {open && (
          <m.div
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-auto flex max-w-full flex-col gap-2 rounded-xl border border-rule bg-card px-4 py-3 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.45)] sm:flex-row sm:items-center sm:gap-4"
          >
            <p className="flex min-w-0 items-center gap-2 font-mono text-[0.8125rem] text-ink">
              {copied && <Check className="size-4 shrink-0 text-ok" />}
              <span className="shrink-0">{copied ? 'Email copied' : 'Email'}</span>
              <span className="truncate select-all text-muted">{email}</span>
            </p>
            <div className="flex items-center gap-2">
              <a
                href={gmail}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-ink px-2.5 py-1 font-mono text-xs font-medium text-paper transition-colors hover:bg-ink/85 focus-ring"
              >
                Open in Gmail ↗
              </a>
              <a
                href={outlook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-rule px-2.5 py-1 font-mono text-xs font-medium text-ink transition-colors hover:bg-soft focus-ring"
              >
                Outlook ↗
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="ml-1 rounded-md p-1 text-muted transition-colors hover:bg-soft hover:text-ink focus-ring"
              >
                <X className="size-3.5" />
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
