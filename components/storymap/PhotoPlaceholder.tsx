export function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div
      className="mt-6 flex aspect-video max-h-[24svh] w-full items-center justify-center rounded-xl border border-dashed border-panel-brd bg-sand p-4 text-center text-[0.85rem] text-muted"
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, transparent 0 12px, rgba(31,107,122,0.06) 12px 24px)",
      }}
    >
      {label}
    </div>
  );
}
