export function ScrollCue({ children }: { children?: string }) {
  return (
    <div className="absolute bottom-[3.5vh] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-label text-[0.76rem] uppercase tracking-[0.18em] text-muted">
      {children}
      <span
        aria-hidden
        className="h-8 w-px bg-gradient-to-b from-accent to-transparent motion-safe:animate-[pour_2.2s_ease-in-out_infinite]"
      />
    </div>
  );
}
