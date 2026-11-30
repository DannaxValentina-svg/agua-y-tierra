import type { ConceptsSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { InlineText } from "../InlineText";
import { ConceptCards } from "../ConceptCards";

/**
 * A station opener: eyebrow, a wide title, a thin framing line, and a row
 * of concept cards with equal width and height (stacked on phones).
 */
export function ConceptsSection({ content }: { content: ConceptsSectionContent }) {
  return (
    <Section>
      <span
        aria-hidden
        className="mb-[1.2rem] block h-[14px] w-[14px] self-center rounded-[50%_50%_50%_0] rotate-45 bg-accent"
        style={{ boxShadow: "0 0 0 6px color-mix(in srgb, var(--accent) 22%, transparent)" }}
      />
      <Panel className="mx-auto w-full" maxWidthClassName="max-w-[62rem]">
        <Eyebrow line={false}>{content.eyebrow}</Eyebrow>
        <h2 className="font-display text-[clamp(1.9rem,4.8vw,3.3rem)] font-semibold leading-[1.06] text-balance">
          {content.title}
        </h2>
        <p
          className={`mt-4 border-t border-panel-brd pt-3 ${
            content.leadAsDefinition
              ? "font-display text-[clamp(1.1rem,2.1vw,1.35rem)] leading-[1.35] text-ink"
              : "text-[0.98rem] text-muted"
          }`}
        >
          <InlineText text={content.lead} />
        </p>
        {content.leadNote && (
          <p className="mt-2 text-[0.98rem] text-ink">
            <InlineText text={content.leadNote} />
          </p>
        )}
        <ConceptCards cards={content.cards} />
        {content.lens && (
          <div className="mt-4">
            <p className="font-display text-[1rem] italic text-accent">
              <InlineText text={content.lens.text} />
            </p>
            {content.lens.authors && (
              <p className="font-display text-[0.86rem] italic text-muted">{content.lens.authors}</p>
            )}
          </div>
        )}
        {content.hinge && (
          <p className="mt-4 border-t border-panel-brd pt-3 text-[0.95rem] leading-[1.5] text-ink">
            <InlineText text={content.hinge} />
          </p>
        )}
      </Panel>
    </Section>
  );
}
