import type { RoadmapSectionContent } from "@/lib/storymap/types";
import { getNavigationMapContent } from "@/lib/storymap/content";
import { Section } from "../Section";
import { InlineText } from "../InlineText";
import { NavigationMap } from "../navigation-map/NavigationMap";
import { NavigationMapDialog } from "../navigation-map/NavigationMapDialog";

export function RoadmapSection({ content }: { content: RoadmapSectionContent }) {
  const clickable = content.navigationMap
    ? "transition-transform duration-200 hover:-translate-y-1 has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-4 has-[button:focus-visible]:outline-accent"
    : "";
  const map = content.navigationMap ? getNavigationMapContent() : null;

  return (
    <Section>
      <div
        className={`relative mx-auto w-full max-w-[62rem] rounded-2xl border-2 border-dashed border-accent bg-panel p-[clamp(28px,6vw,64px)] text-center ${clickable}`}
      >
        <p className="font-label text-[0.76rem] font-bold uppercase tracking-[0.18em] text-accent">
          {content.tag}
        </p>
        <h2 className="mt-[0.8rem] mb-[0.4rem] font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        <p className="mx-auto max-w-[40rem] text-[1.08rem] text-muted">
          <InlineText text={content.body} />
        </p>
        {content.navigationMap && map && (
          <NavigationMapDialog
            link={content.navigationMap}
            width={map.stage.width}
            height={map.stage.height}
          >
            <NavigationMap content={map} />
          </NavigationMapDialog>
        )}
      </div>
    </Section>
  );
}
