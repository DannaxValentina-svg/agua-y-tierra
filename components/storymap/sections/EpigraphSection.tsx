import type { EpigraphSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { InlineText } from "../InlineText";

export function EpigraphSection({ content }: { content: EpigraphSectionContent }) {
  return (
    <Section center>
      <Panel className="mx-auto text-center" maxWidthClassName="max-w-[36rem]">
        <figure>
          <blockquote className="font-display text-[clamp(1.5rem,3.6vw,2.2rem)] italic leading-[1.25] text-balance text-accent">
            <InlineText text={content.text} />
          </blockquote>
          {content.cite && (
            <figcaption className="mt-4 text-[0.9rem] text-muted">{content.cite}</figcaption>
          )}
        </figure>
      </Panel>
    </Section>
  );
}
