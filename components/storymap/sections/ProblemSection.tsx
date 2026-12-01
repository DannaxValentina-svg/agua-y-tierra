import type { ProblemSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { BulletList } from "../BulletList";
import { ZoomableMap } from "../ZoomableMap";

/**
 * A card set to the left of the page, so it reads apart from the wide
 * territory card before it: the lines that state the problem with the map
 * (which opens in large) beside them, then the actors in dispute side by
 * side, and a closing line across the foot.
 */
export function ProblemSection({ content }: { content: ProblemSectionContent }) {
  return (
    <Section>
      <Panel className="w-full" maxWidthClassName="max-w-[60rem]">
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <h2 className="mb-4 font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        {/* Mirrors the territory card before it: lines first, map on the right. */}
        <div className="grid items-center gap-5 text-left sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-7">
          <div className="min-w-0 [&>ul]:mt-0">
            <BulletList items={content.items} />
          </div>
          <figure className="min-w-0">
            <ZoomableMap map={content.map} title={content.mapTitle} opens={content.mapOpens} />
          </figure>
        </div>
        {content.actors && (
          <div className="mt-5 text-left">
            <p className="max-w-[44rem]">{content.actors.lead}</p>
            <ul className="mt-3 grid gap-4 sm:grid-cols-3 sm:gap-5">
              {content.actors.items.map((actor) => (
                <li key={actor.name} className="border-l-2 border-accent pl-3">
                  <b className="block font-label text-[0.78rem] uppercase tracking-[0.12em] text-ink">
                    {actor.name}
                  </b>
                  <span className="text-muted">{actor.body}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {content.closing && (
          <p className="mt-5 border-t border-panel-brd pt-4 text-left text-[1.08rem] font-semibold text-ink">
            {content.closing}
          </p>
        )}
      </Panel>
    </Section>
  );
}
