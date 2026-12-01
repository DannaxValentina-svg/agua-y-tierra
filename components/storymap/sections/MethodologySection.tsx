import type { MethodologySectionContent } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { PullQuote } from "../PullQuote";
import { InlineText } from "../InlineText";
import { Table } from "../Table";
import { NumberedList } from "../NumberedList";
import { CardList } from "../Card";
import { TapedPhotoFigure } from "../TapedPhotoFigure";

export function MethodologySection({
  content,
}: {
  content: MethodologySectionContent;
}) {
  const panel = (
    <Panel
      className={content.cards ? "min-w-0 flex-1 basis-[20rem]" : "w-full"}
      maxWidthClassName={content.cards ? "max-w-none" : "max-w-[52rem]"}
    >
      <Eyebrow>{content.eyebrow}</Eyebrow>
      <h2 className="mb-4 max-w-[44rem] font-display text-[clamp(1.7rem,4.4vw,2.8rem)] font-semibold leading-[1.08] text-balance">
        {content.title}
      </h2>
      {content.paragraphs.map((paragraph, index) => (
        <p key={index} className="mb-4 max-w-[44rem] last:mb-0">
          <InlineText text={paragraph} />
        </p>
      ))}
      {content.table && <Table table={content.table} />}
      {content.fieldwork && (
        <div className="mt-[1.2rem] flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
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
          {content.photo && (
            <TapedPhotoFigure
              photo={content.photo}
              index={0}
              peel
              className="w-[min(80vw,20rem)] flex-none self-center hover:z-10 focus:z-10 sm:w-[17rem]"
              sizes="(min-width: 640px) 272px, 80vw"
            />
          )}
        </div>
      )}
      {content.pullQuote && <PullQuote quote={content.pullQuote} />}
    </Panel>
  );

  return (
    <Section className="sm:items-end">
      {content.cards ? (
        <div className="flex w-full max-w-[56rem] flex-col items-start gap-4 sm:flex-row sm:items-center">
          {panel}
          <CardList cards={content.cards} />
        </div>
      ) : (
        panel
      )}
    </Section>
  );
}
