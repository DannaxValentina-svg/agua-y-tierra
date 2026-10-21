import type { QuestionSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { NumberedList } from "../NumberedList";

export function QuestionSection({ content }: { content: QuestionSectionContent }) {
  return (
    <Section align="right">
      <Panel>
        <Eyebrow align="right">{content.eyebrow}</Eyebrow>
        <p className="sm:ml-auto max-w-[34rem] font-display text-[clamp(1.3rem,2.9vw,1.75rem)] font-medium leading-[1.3]">
          {content.question}
        </p>
        <NumberedList items={content.objectives} className="sm:ml-auto" />
      </Panel>
    </Section>
  );
}
