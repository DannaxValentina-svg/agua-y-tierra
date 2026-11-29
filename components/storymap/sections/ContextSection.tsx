import type { ContextSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { BulletList } from "../BulletList";
import { MapGallery } from "../FigureMap";

/**
 * Centered, wider card: heading centered, the list as a left-aligned block
 * in the middle (easier to read than centered lines), and the maps in a
 * row underneath.
 */
export function ContextSection({ content }: { content: ContextSectionContent }) {
  return (
    <Section center>
      <Panel className="mx-auto w-full" maxWidthClassName="max-w-[62rem]">
        <Eyebrow justify="center">{content.eyebrow}</Eyebrow>
        <h2 className="mb-4 font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        <div className="mx-auto max-w-[40rem] text-left">
          <BulletList items={content.items} />
        </div>
        <div className="text-left">
          <MapGallery maps={content.maps} />
        </div>
      </Panel>
    </Section>
  );
}
