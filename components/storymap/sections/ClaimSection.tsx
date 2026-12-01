import type { ClaimSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { InlineText } from "../InlineText";
import { TapedPhotoFigure } from "../TapedPhotoFigure";

/**
 * The thesis's claim, alone on its lámina, set against the right edge
 * (its text still reads from the left): the title, the premise it moves
 * aside (small, as a backdrop), a lead sentence that
 * three points complete side by side (the how), and the statement as the
 * largest element of the page (why it matters to the discipline). An
 * optional field photo is taped beside it, on the left.
 */
export function ClaimSection({ content }: { content: ClaimSectionContent }) {
  return (
    <Section className="sm:items-end">
      <span
        aria-hidden
        className="mb-[1.2rem] ml-6 block h-[14px] w-[14px] self-start rounded-[50%_50%_50%_0] rotate-45 bg-accent sm:mr-6 sm:ml-0 sm:self-end"
        style={{
          boxShadow:
            "0 0 0 6px color-mix(in srgb, var(--accent) 22%, transparent)",
        }}
      />
      <div className="flex w-full flex-col items-center gap-8 sm:flex-row sm:justify-end">
        {content.photo && (
          <TapedPhotoFigure
            photo={content.photo}
            index={1}
            peel
            className="w-[min(88vw,24rem)] flex-none hover:z-10 focus:z-10 sm:w-[20rem] lg:w-[25rem]"
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 320px, 88vw"
          />
        )}
        <Panel
          className="w-full min-w-0 sm:flex-1"
          maxWidthClassName="max-w-[52rem]"
        >
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h2 className="font-display text-[clamp(1.5rem,3.2vw,2.2rem)] font-semibold leading-[1.1] text-balance">
            {content.title}
          </h2>
          {content.premise && (
            <p className="mt-3 max-w-[46rem] text-[1rem] leading-[1.5] text-muted">
              <InlineText text={content.premise} />
            </p>
          )}
          <p className="mt-4 border-t border-panel-brd pt-3 text-[1.08rem] leading-[1.55] text-ink">
            <InlineText text={content.lead} />
          </p>
          <ol className="mt-3 grid gap-3 sm:grid-cols-3 sm:gap-5">
            {content.points.map((point) => (
              <li
                key={point}
                className="border-l-[3px] border-accent pl-3 font-display text-[clamp(1rem,1.8vw,1.15rem)] leading-[1.35] text-ink"
              >
                <InlineText text={point} />
              </li>
            ))}
          </ol>
          <p className="mt-7 border-t border-panel-brd pt-6 font-display text-[clamp(1.1rem,2.2vw,1.35rem)] font-semibold leading-[1.3] text-balance text-accent">
            <InlineText text={content.statement} />
          </p>
        </Panel>
      </div>
    </Section>
  );
}
