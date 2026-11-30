import type { ProblemSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { BulletList } from "../BulletList";
import { ZoomableMap } from "../ZoomableMap";

/**
 * Centered, wide card like the territory's: heading centered, then the map
 * (which opens in large) beside the lines that state the problem.
 */
export function ProblemSection({ content }: { content: ProblemSectionContent }) {
  return (
    <Section center>
      <Panel className="mx-auto w-full" maxWidthClassName="max-w-[62rem]">
        <Eyebrow justify="center">{content.eyebrow}</Eyebrow>
        <h2 className="mb-6 font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        <div className="grid items-center gap-5 text-left sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-7">
          <figure className="min-w-0">
            <ZoomableMap map={content.map} title={content.mapTitle} />
          </figure>
          <div className="min-w-0 [&>ul]:mt-0">
            <BulletList items={content.items} />
          </div>
        </div>
      </Panel>
    </Section>
  );
}
