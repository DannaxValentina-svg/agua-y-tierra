export function Timeline({ items }: { items: string[] }) {
  return (
    <div className="mt-[1.2rem] flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-panel-brd bg-agua-2/10 px-[0.8em] py-[0.3em] text-[0.82rem] text-ink"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
