import type { ClusterSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { PullQuote } from "../PullQuote";
import { Timeline } from "../Timeline";
import { StampGallery } from "../FigureStamp";
import { PhotoPlaceholder } from "../PhotoPlaceholder";
import { CardList } from "../Card";
import { InlineText } from "../InlineText";

/**
 * Shared layout for the three "afloramiento / vertiente / cuenca" sections:
 * a water-drop marker, a panel with prose, and a stack of supporting cards.
 */
export function ClusterSection({ content }: { content: ClusterSectionContent }) {
  const isRight = content.align === "right";

  return (
    <Section align={content.align}>
      <span
        aria-hidden
        className="mb-[1.2rem] block h-[14px] w-[14px] self-center rounded-[50%_50%_50%_0] rotate-45 bg-accent"
        style={{ boxShadow: "0 0 0 6px color-mix(in srgb, var(--accent) 22%, transparent)" }}
      />
      <div
        className={`flex max-w-[55rem] flex-col flex-wrap items-start gap-4 sm:flex-row ${
          isRight ? "ml-auto sm:flex-row-reverse" : ""
        }`}
      >
        <Panel className="flex-1 basis-[20rem]">
          <Eyebrow align={content.align}>{content.eyebrow}</Eyebrow>
          <h2 className="mb-4 font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
            {content.title}
          </h2>
          {content.paragraphs.map((paragraph, index) => (
            <p key={index} className="mb-4 max-w-[34rem] last:mb-0">
              <InlineText text={paragraph} />
            </p>
          ))}
          {content.pullQuote && <PullQuote quote={content.pullQuote} align={content.align} />}
          {content.timeline && <Timeline items={content.timeline} />}
          {content.stamps && <StampGallery stamps={content.stamps} align={content.align} />}
          {content.photoPlaceholder && <PhotoPlaceholder label={content.photoPlaceholder} />}
        </Panel>
        <CardList cards={content.cards} />
      </div>
    </Section>
  );
}
