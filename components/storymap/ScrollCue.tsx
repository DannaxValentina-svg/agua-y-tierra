/** Optional words at the foot of the cover inviting the reader down the river. */
export function ScrollCue({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <div className="absolute bottom-[3.5vh] left-1/2 z-10 -translate-x-1/2 font-label text-[0.76rem] uppercase tracking-[0.18em] text-muted">
      {children}
    </div>
  );
}
