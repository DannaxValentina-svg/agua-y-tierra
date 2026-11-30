import type { CardItem } from "@/lib/storymap/types";

export function Card({ card }: { card: CardItem }) {
  return (
    <div className="min-w-0 rounded-[11px] border border-panel-brd bg-panel px-4 py-[0.85rem]">
      <b className="mb-[0.2rem] block font-display text-[1rem] font-semibold leading-[1.25] text-ink">
        {card.title}
      </b>
      <small className="block text-[0.88rem] leading-[1.4] text-ink/80">{card.body}</small>
    </div>
  );
}

export function CardList({ cards }: { cards: CardItem[] }) {
  return (
    <div className="flex w-full flex-none flex-col gap-[0.7rem] sm:w-[15.5rem]">
      {cards.map((card) => (
        <Card key={card.title} card={card} />
      ))}
    </div>
  );
}
