import type { QuestionSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";

export function QuestionSection({ content }: { content: QuestionSectionContent }) {
  return (
    <Section className="sm:items-end">
      <Panel className="w-full" maxWidthClassName="max-w-[52rem]">
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <p className="max-w-[46rem] font-display text-[clamp(1.4rem,3.2vw,2.1rem)] font-medium leading-[1.28] text-balance">
          {content.question}
        </p>
      </Panel>
    </Section>
  );
}
