export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="flex size-4 items-center justify-center rounded-[5px] bg-accent" aria-hidden>
        <span className="size-1.5 rounded-[2px] bg-white/90" />
      </span>
      <span className="font-display text-lg font-bold tracking-[0.14em] text-ink">AVINYA</span>
    </span>
  );
}
