import type { ContextSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { BulletList } from "../BulletList";
import { MapGallery } from "../FigureMap";

export function ContextSection({ content }: { content: ContextSectionContent }) {
  return (
    <Section>
      <Panel>
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <h2 className="mb-4 font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        <BulletList items={content.items} />
        <MapGallery maps={content.maps} />
      </Panel>
    </Section>
  );
}
