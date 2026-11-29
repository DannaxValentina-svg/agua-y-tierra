import { InlineText } from "./InlineText";

/**
 * An ordered list with a custom marker: a numbered circle by default, or a
 * plain water drop (`marker="drop"`, pointing up) with no number.
 */
export function NumberedList({
  items,
  className = "",
  marker = "number",
}: {
  items: string[];
  className?: string;
  marker?: "number" | "drop";
}) {
  return (
    <ol className={`mt-[1.1rem] flex max-w-[34rem] flex-col gap-[0.7rem] ${className}`}>
      {items.map((item, index) => (
        <li key={index} className="relative pl-[1.8rem] text-[0.98rem] text-ink">
          {marker === "drop" ? (
            <span
              aria-hidden
              data-marker="drop"
              className="absolute left-[0.3rem] top-[0.5em] h-[0.7rem] w-[0.7rem] rotate-45 rounded-[0_50%_50%_50%] bg-accent"
            />
          ) : (
            <span
              aria-hidden
              className="absolute left-0 top-[0.05em] flex h-[1.2rem] w-[1.2rem] items-center justify-center rounded-full bg-accent text-[0.72rem] font-bold text-bg"
            >
              {index + 1}
            </span>
          )}
          <InlineText text={item} />
        </li>
      ))}
    </ol>
  );
}
