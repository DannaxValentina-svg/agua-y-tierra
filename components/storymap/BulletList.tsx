import type { BulletItem } from "@/lib/storymap/types";

export function BulletList({ items }: { items: BulletItem[] }) {
  return (
    <ul className="mt-[1.1rem] flex max-w-[34rem] flex-col gap-[0.7rem]">
      {items.map((item) => (
        <li key={item.title ?? item.body} className="relative mb-[0.45rem] pl-[1.1rem]">
          <span
            aria-hidden
            className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-tierra"
          />
          {item.title && <b className="text-ink">{item.title}</b>} {item.body}
        </li>
      ))}
    </ul>
  );
}
