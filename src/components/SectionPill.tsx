/** The small filled label used to introduce Projects, between two fading rules. */
export function SectionPill({ children }: { children: string }) {
  return (
    <div className="flex w-full items-center">
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-rule-strong via-95% to-transparent"
      />
      <span className="z-10 rounded-xl border border-ink bg-ink px-4 py-1 font-mono text-sm font-medium text-paper">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-rule-strong via-95% to-transparent"
      />
    </div>
  );
}
