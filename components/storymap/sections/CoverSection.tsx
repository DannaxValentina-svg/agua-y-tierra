import Image from "next/image";
import type { CoverSectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { ScrollCue } from "../ScrollCue";

export function CoverSection({ content }: { content: CoverSectionContent }) {
  return (
    <Section center>
      <Panel className="mx-auto max-w-[40rem] text-center" maxWidthClassName="max-w-[40rem]">
        <h1 className="font-display text-[clamp(2.3rem,6.6vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.01em] text-balance">
          {content.title}
        </h1>
        <p className="mx-auto mt-[1.3rem] max-w-[34rem] text-[clamp(1.05rem,2.4vw,1.3rem)] text-muted">
          {content.subtitle}
        </p>
        <p className="mt-8 text-[0.92rem] tracking-[0.02em] text-muted">
          <strong className="font-bold text-ink">{content.byline.name}</strong>
          <br />
          <strong className="font-bold text-ink">{content.byline.role}</strong>
        </p>
        {/* The program line closes the card, under the names. */}
        <div className="mt-6 [&>p]:mb-0">
          <Eyebrow justify="center">{content.eyebrow}</Eyebrow>
        </div>
        {content.logo && (
          /* The institutional mark signs the card off, under the program line. */
          <div className="mx-auto mt-6 w-fit border-t border-panel-brd pt-6">
            <Image
              src={content.logo.src}
              alt={content.logo.alt}
              width={content.logo.width}
              height={content.logo.height}
              priority
              className="h-auto w-[min(13rem,56vw)] [filter:var(--logo-filter)]"
            />
          </div>
        )}
      </Panel>
      <ScrollCue>{content.scrollCue}</ScrollCue>
    </Section>
  );
}
