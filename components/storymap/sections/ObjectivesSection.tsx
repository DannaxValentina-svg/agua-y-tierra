import type { ObjectivesSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { NumberedList } from "../NumberedList";

export function ObjectivesSection({ content }: { content: ObjectivesSectionContent }) {
  const right = content.align === "right";
  return (
    <Section align={content.align}>
      <Panel>
        <Eyebrow align={content.align}>{content.eyebrow}</Eyebrow>
        <NumberedList items={content.items} marker="drop" className={right ? "sm:ml-auto" : ""} />
      </Panel>
    </Section>
  );
}
