import type { ContextSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { ContextZoom } from "../ContextZoom";

/**
 * Centered, wider card: heading centered, then the territory as a zoom
 * that goes down, one map at a time with its lines beside it.
 */
export function ContextSection({ content }: { content: ContextSectionContent }) {
  return (
    <Section center>
      <Panel className="mx-auto w-full" maxWidthClassName="max-w-[62rem]">
        <Eyebrow justify="center">{content.eyebrow}</Eyebrow>
        <h2 className="mb-4 font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        <ContextZoom steps={content.steps} zoomIn={content.zoomIn} zoomOut={content.zoomOut} />
      </Panel>
    </Section>
  );
}
