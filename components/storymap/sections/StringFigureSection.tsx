import type { StringFigureSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { InlineText } from "../InlineText";
import { TapedPhotoFigure } from "../TapedPhotoFigure";

/**
 * The closing lámina, in the author's own voice: the game's image (with
 * Haraway), the thread that goes on, and the farewell
 * as the largest element. An optional taped photo sits beside the text.
 */
export function StringFigureSection({ content }: { content: StringFigureSectionContent }) {
  return (
    <Section>
      <Panel className="mx-auto w-full" maxWidthClassName="max-w-[58rem]">
        <Eyebrow line={false} justify="center">
          {content.eyebrow}
        </Eyebrow>
        <div className="mt-2 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          {content.photo && (
            <TapedPhotoFigure
              photo={content.photo}
              index={1}
              peel
              compact
              className="w-[min(50vw,10rem)] flex-none hover:z-10 focus:z-10"
              sizes="160px"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[1rem] leading-[1.55] text-ink">
              <InlineText text={content.figure.text} />
            </p>
            {content.figure.authors && (
              <p className="mt-1 font-display text-[0.86rem] italic text-muted">
                {content.figure.authors}
              </p>
            )}
            <p className="mt-3 text-[0.95rem] leading-[1.55] text-muted">
              <InlineText text={content.thread} />
            </p>
          </div>
        </div>
        <p className="mt-6 border-t border-panel-brd pt-5 text-center font-display text-[clamp(1.3rem,2.6vw,1.85rem)] italic leading-[1.3] text-balance text-accent">
          <InlineText text={content.farewell} />
        </p>
      </Panel>
    </Section>
  );
}
