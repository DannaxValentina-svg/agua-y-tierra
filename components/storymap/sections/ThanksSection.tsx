import type { ThanksSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";

export function ThanksSection({ content }: { content: ThanksSectionContent }) {
  return (
    <Section center>
      <span
        aria-hidden
        className="mb-[1.2rem] block h-[14px] w-[14px] self-center rounded-[50%_50%_50%_0] rotate-45 bg-accent"
        style={{ boxShadow: "0 0 0 6px color-mix(in srgb, var(--accent) 22%, transparent)" }}
      />
      <Panel className="text-center" maxWidthClassName="max-w-[40rem]">
        <h2 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-[1.08] text-balance">
          {content.title}
        </h2>
        <p className="mx-auto mt-4 max-w-[34rem] text-[clamp(1.05rem,2.4vw,1.3rem)] text-muted">
          {content.subtitle}
        </p>
      </Panel>
    </Section>
  );
}
