import type { MapColumn, TwoMapsSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { InlineText } from "../InlineText";

/**
 * The tag over each column: the same drop on both sides (it is the same
 * water), told apart only by color, tierra for agua-recurso and agua for
 * agua-vida.
 */
export function WaterTag({ text, side }: { text: string; side: "left" | "right" }) {
  const resource = side === "left";
  return (
    <p
      className={`mb-2 flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.16em] ${
        resource ? "text-tierra sm:flex-row-reverse" : "text-accent"
      }`}
    >
      <span
        aria-hidden
        className={`h-[11px] w-[11px] flex-none rotate-45 rounded-[50%_50%_50%_0] ${
          resource ? "bg-tierra" : "bg-accent"
        }`}
      />
      {text}
    </p>
  );
}

function Column({ column, side }: { column: MapColumn; side: "left" | "right" }) {
  const resource = side === "left";
  return (
    <Panel
      className={`w-full ${resource ? "sm:text-right" : ""}`}
      maxWidthClassName="max-w-none"
    >
      {column.tag && <WaterTag text={column.tag} side={side} />}
      <h3 className="font-display text-[clamp(1.25rem,2.6vw,1.6rem)] font-semibold leading-[1.15]">
        {column.title}
      </h3>
      <ul className="mt-3 flex flex-col gap-2">
        {column.items.map((item) => (
          <li
            key={item}
            className={`text-[0.9rem] leading-[1.5] text-ink ${
              resource
                ? "border-l-[3px] border-tierra pl-3 sm:border-l-0 sm:border-r-[3px] sm:pl-0 sm:pr-3"
                : "border-l-[3px] border-accent pl-3"
            }`}
          >
            <InlineText text={item} />
          </li>
        ))}
      </ul>
      {column.authors && (
        <p className="mt-3 font-display text-[0.86rem] italic text-muted">{column.authors}</p>
      )}
    </Panel>
  );
}

/**
 * Two orders over the same river: a header on top, then one column on each
 * bank with an empty channel between them where the background river shows
 * through. On phones the columns stack.
 */
export function TwoMapsSection({ content }: { content: TwoMapsSectionContent }) {
  const [left, right] = content.columns;
  return (
    <Section center>
      <Panel className="mx-auto w-full sm:py-6" maxWidthClassName="max-w-[44rem]">
        <Eyebrow line={false} justify="center">
          {content.eyebrow}
        </Eyebrow>
        <h2 className="font-display text-[clamp(1.9rem,4.8vw,3.3rem)] font-semibold leading-[1.06] text-balance">
          {content.title}
        </h2>
      </Panel>
      <div className="mt-4 grid w-full gap-4 text-left sm:grid-cols-[1fr_clamp(1rem,4%,2.5rem)_1fr] sm:gap-0">
        <Column column={left} side="left" />
        <div aria-hidden className="hidden sm:block" />
        <Column column={right} side="right" />
      </div>
      {content.closing && (
        <figure className="mx-auto mt-4 w-fit max-w-[44rem] rounded-xl bg-panel px-5 py-3 backdrop-blur-[7px]">
          <p className="font-display text-[clamp(1rem,2vw,1.2rem)] italic leading-[1.35] text-ink">
            <InlineText text={content.closing} />
          </p>
          {content.closingCite && (
            <figcaption className="mt-1 text-[0.8rem] text-muted">{content.closingCite}</figcaption>
          )}
        </figure>
      )}
    </Section>
  );
}
