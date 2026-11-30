import type { ClosingSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { NumberedList } from "../NumberedList";
import { PullQuote } from "../PullQuote";
import { PhotoPlaceholder } from "../PhotoPlaceholder";
import { InlineText } from "../InlineText";

export function ClosingSection({ content }: { content: ClosingSectionContent }) {
  const hasFindings = Boolean(content.findings?.length);

  return (
    <Section>
      {content.title && (
        <span
          aria-hidden
          className="mb-[1.2rem] block h-[14px] w-[14px] self-center rounded-[50%_50%_50%_0] rotate-45 bg-accent"
          style={{ boxShadow: "0 0 0 6px color-mix(in srgb, var(--accent) 22%, transparent)" }}
        />
      )}
      {/* The findings card is wider so the list fits in two columns. */}
      <Panel maxWidthClassName={hasFindings ? "max-w-[62rem]" : "max-w-[38rem]"}>
        {content.eyebrow && <Eyebrow>{content.eyebrow}</Eyebrow>}
        {content.title && (
          <h2 className="mb-4 font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
            {content.title}
          </h2>
        )}
        {content.intro && (
          // The question and its answer: the frame the findings hang from.
          <p className="mb-5 border-l-[3px] border-accent pl-4 font-display text-[clamp(1.05rem,1.9vw,1.25rem)] italic leading-[1.4] text-accent">
            <InlineText text={content.intro} />
          </p>
        )}
        {content.findings && (
          <NumberedList
            items={content.findings}
            className="max-w-none md:block md:columns-2 md:gap-8 [&>li]:break-inside-avoid md:[&>li]:mb-[0.8rem]"
          />
        )}
        {content.closingParagraph && (
          <p className={hasFindings ? "mt-[1.1rem]" : ""}>
            <InlineText text={content.closingParagraph} />
          </p>
        )}
        {content.pullQuote && <PullQuote quote={content.pullQuote} />}
        {content.photoPlaceholder && <PhotoPlaceholder label={content.photoPlaceholder} />}
      </Panel>
    </Section>
  );
}
