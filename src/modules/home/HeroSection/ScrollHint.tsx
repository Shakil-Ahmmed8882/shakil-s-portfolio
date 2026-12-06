export const ScrollHint = () => (
  <div aria-hidden="true" className="pointer-events-none absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 select-none flex-col items-center gap-2 text-muted-foreground/50 sm:flex">
    <span className="relative block h-9 w-5 rounded-full border border-current">
      <span className="scroll-hint-dot absolute left-1/2 top-1.5 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
    </span>
    <span className="font-mono text-[9px] uppercase tracking-[.2em]">Scroll</span>
  </div>
);
