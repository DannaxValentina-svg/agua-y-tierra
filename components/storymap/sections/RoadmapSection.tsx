import type { RoadmapSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { InlineText } from "../InlineText";

export function RoadmapSection({ content }: { content: RoadmapSectionContent }) {
  return (
    <Section>
      <div className="mx-auto max-w-[44rem] rounded-2xl border-2 border-dashed border-accent bg-panel p-[clamp(28px,6vw,64px)] text-center">
        <p className="text-[0.76rem] font-bold uppercase tracking-[0.18em] text-accent">
          {content.tag}
        </p>
        <h2 className="mt-[0.8rem] mb-[0.4rem] font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        <p className="mx-auto max-w-[34rem] text-muted">
          <InlineText text={content.body} />
        </p>
      </div>
    </Section>
  );
}
