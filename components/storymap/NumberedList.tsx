import { InlineText } from "./InlineText";

export function NumberedList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ol className={`mt-[1.1rem] flex max-w-[34rem] flex-col gap-[0.7rem] ${className}`}>
      {items.map((item, index) => (
        <li key={index} className="relative pl-[1.8rem] text-[0.98rem] text-ink">
          <span
            aria-hidden
            className="absolute left-0 top-[0.05em] flex h-[1.2rem] w-[1.2rem] items-center justify-center rounded-full bg-accent text-[0.72rem] font-bold text-bg"
          >
            {index + 1}
          </span>
          <InlineText text={item} />
        </li>
      ))}
    </ol>
  );
}
