import type { MethodologySectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { PullQuote } from "../PullQuote";
import { InlineText } from "../InlineText";
import { Table } from "../Table";
import { NumberedList } from "../NumberedList";
import { CardList } from "../Card";

export function MethodologySection({
  content,
}: {
  content: MethodologySectionContent;
}) {
  const panel = (
    <Panel className={content.cards ? "flex-1 basis-[20rem]" : ""}>
      <Eyebrow align="right">{content.eyebrow}</Eyebrow>
      <h2 className="mb-4 sm:ml-auto max-w-[34rem] font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
        {content.title}
      </h2>
      {content.paragraphs.map((paragraph, index) => (
        <p key={index} className="sm:ml-auto mb-4 max-w-[34rem] last:mb-0">
          <InlineText text={paragraph} />
        </p>
      ))}
      {content.table && <Table table={content.table} className="sm:ml-auto" />}
      {content.fieldwork && (
        <div className="mt-[1.2rem] max-w-[34rem] text-left sm:ml-auto sm:w-fit">
          <p className="font-label text-[0.7rem] font-bold uppercase tracking-[0.14em] text-accent">
            <InlineText text={content.fieldwork.heading} />
          </p>
          <NumberedList
            items={content.fieldwork.items}
            marker="drop"
            className="!mt-[0.7rem]"
          />
          {content.fieldwork.extra && (
            <p className="relative mt-[0.7rem] pl-[1.8rem] text-[0.98rem] text-ink">
              <span
                aria-hidden
                className="absolute left-[0.25rem] top-0 font-bold text-accent"
              >
                +
              </span>
              <InlineText text={content.fieldwork.extra} />
            </p>
          )}
        </div>
      )}
      {content.pullQuote && (
        <PullQuote quote={content.pullQuote} align="right" />
      )}
    </Panel>
  );

  return (
    <Section align="right">
      {content.cards ? (
        <div className="ml-auto flex max-w-[55rem] flex-col flex-wrap items-start gap-4 sm:flex-row-reverse sm:items-center">
          {panel}
          <CardList cards={content.cards} />
        </div>
      ) : (
        panel
      )}
    </Section>
  );
}
