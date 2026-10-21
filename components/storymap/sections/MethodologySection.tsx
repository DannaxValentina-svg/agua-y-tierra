import type { MethodologySectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { PullQuote } from "../PullQuote";
import { InlineText } from "../InlineText";

export function MethodologySection({ content }: { content: MethodologySectionContent }) {
  return (
    <Section align="right">
      <Panel>
        <Eyebrow align="right">{content.eyebrow}</Eyebrow>
        <h2 className="mb-4 sm:ml-auto max-w-[34rem] font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        {content.paragraphs.map((paragraph, index) => (
          <p key={index} className="sm:ml-auto mb-4 max-w-[34rem] last:mb-0">
            <InlineText text={paragraph} />
          </p>
        ))}
        <PullQuote quote={content.pullQuote} align="right" />
      </Panel>
    </Section>
  );
}
