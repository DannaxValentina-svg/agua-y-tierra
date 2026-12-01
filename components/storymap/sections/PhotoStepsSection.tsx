import type { PhotoStepsSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { NumberedList } from "../NumberedList";
import { InlineText } from "../InlineText";
import { TapedPhotoFigure } from "../TapedPhotoFigure";

/**
 * A handwritten-style note under the photos, with a small drawn arrow
 * curving out of them toward the text.
 */
function PhotoNote({ text }: { text: string }) {
  return (
    <p className="mt-1 flex max-w-[18rem] items-end gap-1 font-display text-[1.05rem] leading-[1.3] text-agua-2">
      <svg
        aria-hidden
        viewBox="0 0 48 52"
        className="h-[3.2rem] w-[3rem] flex-none -rotate-6 text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 2 C 4 20, 12 38, 40 42" />
        <path d="M31 35 L 41 42 L 31 48" />
      </svg>
      <span className="pb-1">
        <InlineText text={text} />
      </span>
    </p>
  );
}

/**
 * Field photos taped to the page on one side, and a numbered list of steps
 * in a panel on the other. Stacks (photos first) on narrow screens.
 */
export function PhotoStepsSection({ content }: { content: PhotoStepsSectionContent }) {
  return (
    <Section>
      <div className="flex w-full max-w-[62rem] flex-col items-center gap-10 md:flex-row md:items-center md:gap-8">
        <div className="flex w-full flex-col items-center md:w-[24rem] md:flex-none">
          <div className="flex w-full flex-nowrap items-start justify-center gap-[6%] pt-3 md:flex-col md:items-center md:gap-9">
            {content.photos.map((photo, index) => (
              <TapedPhotoFigure
                key={index}
                photo={photo}
                index={index}
                className="w-[min(47%,18rem)] md:w-[22rem]"
                sizes="(min-width: 768px) 352px, 47vw"
              />
            ))}
          </div>
          {content.closing && <PhotoNote text={content.closing} />}
        </div>
        <Panel className="w-full min-w-0 md:flex-1" maxWidthClassName="max-w-none">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h2 className="mb-2 font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
            {content.title}
          </h2>
          <p className="text-[1rem] text-muted">{content.stepsHeading}</p>
          <NumberedList items={content.steps} className="[&>li]:text-[1.08rem]" />
        </Panel>
      </div>
    </Section>
  );
}
