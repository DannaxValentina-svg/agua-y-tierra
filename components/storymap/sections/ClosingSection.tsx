import type { ClosingSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { NumberedList } from "../NumberedList";
import { PullQuote } from "../PullQuote";
import { PhotoPlaceholder } from "../PhotoPlaceholder";
import { InlineText } from "../InlineText";

export function ClosingSection({ content }: { content: ClosingSectionContent }) {
  return (
    <Section>
      <span
        aria-hidden
        className="mb-[1.2rem] block h-[14px] w-[14px] self-center rounded-[50%_50%_50%_0] rotate-45 bg-accent"
        style={{ boxShadow: "0 0 0 6px color-mix(in srgb, var(--accent) 22%, transparent)" }}
      />
      <Panel>
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <h2 className="mb-4 font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        <p className="mb-4">{content.intro}</p>
        <NumberedList items={content.findings} />
        <p className="mt-[1.1rem]">
          <InlineText text={content.closingParagraph} />
        </p>
        <PullQuote quote={content.pullQuote} />
        <PhotoPlaceholder label={content.photoPlaceholder} />
      </Panel>
    </Section>
  );
}
