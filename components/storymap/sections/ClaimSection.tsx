import type { ClaimSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { InlineText } from "../InlineText";

/**
 * The thesis's claim, alone on its lámina and set against the right edge (text mirrored to the right on wide screens): the title, the premise it moves
 * aside (small, as a backdrop), a lead sentence that
 * three points complete side by side (the how), and the statement as the
 * largest element of the page (why it matters to the discipline).
 */
export function ClaimSection({ content }: { content: ClaimSectionContent }) {
  return (
    <Section align="right">
      <span
        aria-hidden
        className="mb-[1.2rem] block h-[14px] w-[14px] self-start rounded-[50%_50%_50%_0] rotate-45 sm:mr-6 sm:self-end bg-accent"
        style={{ boxShadow: "0 0 0 6px color-mix(in srgb, var(--accent) 22%, transparent)" }}
      />
      <Panel className="w-full sm:ml-auto" maxWidthClassName="max-w-[50rem]">
        <Eyebrow align="right" line={false}>
          {content.eyebrow}
        </Eyebrow>
        <h2 className="font-display text-[clamp(1.5rem,3.2vw,2.2rem)] font-semibold leading-[1.1] text-balance">
          {content.title}
        </h2>
        {content.premise && (
          <p className="mt-3 max-w-[48rem] text-[0.92rem] sm:ml-auto leading-[1.5] text-muted">
            <InlineText text={content.premise} />
          </p>
        )}
        <p className="mt-4 border-t border-panel-brd pt-3 text-[1rem] leading-[1.55] text-ink">
          <InlineText text={content.lead} />
        </p>
        <ol className="mt-3 grid gap-3 sm:grid-cols-3 sm:gap-5">
          {content.points.map((point) => (
            <li
              key={point}
              className="border-l-[3px] border-accent pl-3 sm:border-l-0 sm:border-r-[3px] sm:pl-0 sm:pr-3 font-display text-[clamp(1rem,1.8vw,1.15rem)] italic leading-[1.35] text-ink"
            >
              <InlineText text={point} />
            </li>
          ))}
        </ol>
        <p className="mt-7 border-t border-panel-brd pt-6 font-display text-[clamp(1.55rem,3.3vw,2.45rem)] font-semibold leading-[1.18] text-balance text-accent">
          <InlineText text={content.statement} />
        </p>
      </Panel>
    </Section>
  );
}
