import type { DetailNote, FactBand, MapColumn, MapColumns } from "@/lib/storymap/types";
import { InlineText } from "./InlineText";
import { FigureDialog } from "./FigureDialog";

/**
 * The tag over each order: the same drop on both sides (it is the same
 * water), told apart only by color, tierra for agua-recurso and agua for
 * agua-vida.
 */
export function WaterTag({ text, side }: { text: string; side: "left" | "right" }) {
  const resource = side === "left";
  return (
    <p
      className={`mb-2 flex items-center gap-2 font-label text-[0.72rem] font-bold uppercase tracking-[0.16em] ${
        resource ? "text-tierra sm:flex-row-reverse" : "text-accent"
      }`}
    >
      <span
        aria-hidden
        className={`h-[11px] w-[11px] flex-none rotate-45 rounded-[50%_50%_50%_0] ${
          resource ? "bg-tierra" : "bg-accent"
        }`}
      />
      {text}
    </p>
  );
}

function Column({ column, side }: { column: MapColumn; side: "left" | "right" }) {
  const resource = side === "left";
  // A column with a single item and no title reads as one statement:
  // no side rule, slightly larger.
  const statement = !column.title && column.items.length === 1;
  return (
    <div className={`min-w-0 ${resource ? "sm:pr-6 sm:text-right" : "sm:pl-6"}`}>
      {column.tag && <WaterTag text={column.tag} side={side} />}
      {column.title && (
        <h3 className="font-display text-[clamp(1.15rem,2.2vw,1.35rem)] font-semibold leading-[1.15]">
          {column.title}
        </h3>
      )}
      <ul className={`flex flex-col gap-1.5 ${column.title ? "mt-2" : ""}`}>
        {column.items.map((item, index) => {
          const thread = index === column.highlight;
          return (
            <li
              key={item}
              data-thread={thread || undefined}
              className={
                statement
                  ? "text-[0.95rem] leading-[1.5] text-ink"
                  : `text-[0.88rem] leading-[1.5] text-ink ${
                      resource
                        ? "border-l-[3px] border-tierra pl-3 sm:border-l-0 sm:border-r-[3px] sm:pl-0 sm:pr-3"
                        : "border-l-[3px] border-accent pl-3"
                    } ${thread ? "bg-tierra/15 py-1 sm:pl-2" : ""}`
              }
            >
              <InlineText text={item} />
            </li>
          );
        })}
      </ul>
      {column.authors && (
        <p className="mt-2 font-display text-[0.86rem] italic text-muted">{column.authors}</p>
      )}
    </div>
  );
}

/**
 * Two orders side by side, joined by a seam: a fine continuous line while
 * they still share the river, a broken one where they clash.
 */
export function MapColumnsBlock({ content }: { content: MapColumns }) {
  const [left, right] = content.columns;
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-0">
      <Column column={left} side="left" />
      <div
        data-seam={content.seam}
        className={`border-t pt-4 sm:border-t-0 sm:border-l sm:pt-0 ${
          content.seam === "broken" ? "border-dashed border-accent/60" : "border-accent/50"
        }`}
      >
        <Column column={right} side="right" />
      </div>
    </div>
  );
}

/** A centered statement under a short bar in its tone's color. */
export function DetailNoteBlock({ note }: { note: DetailNote }) {
  const agua = note.tone === "agua";
  return (
    <div className="text-center">
      <span
        aria-hidden
        className={`mx-auto mb-2 block w-10 border-t-[3px] ${agua ? "border-accent" : "border-tierra"}`}
      />
      {note.title && (
        <b className="block font-display text-[1.02rem] font-semibold leading-[1.25] text-ink">
          {note.title}
        </b>
      )}
      <p
        className={
          agua && !note.title
            ? "font-display text-[clamp(1rem,1.9vw,1.15rem)] italic leading-[1.4] text-accent text-balance"
            : "mt-1 text-[0.92rem] leading-[1.5] text-ink text-balance"
        }
      >
        <InlineText text={note.text} />
      </p>
      {note.authors && (
        <p className="mt-1 font-display text-[0.86rem] italic text-muted">{note.authors}</p>
      )}
    </div>
  );
}

/** The boxed band of facts: lead, chips (one marked as the thread), closing, figure link. */
export function FactBandBlock({ band }: { band: FactBand }) {
  return (
    <div className="rounded-xl border border-panel-brd bg-panel px-5 py-4">
      <b className="block font-body text-[0.95rem] font-bold text-ink">
        <InlineText text={band.lead} />
      </b>
      <ul className="mt-2 flex flex-wrap gap-2">
        {band.facts.map((fact, index) => (
          <li
            key={fact}
            data-thread={index === band.highlight || undefined}
            className={`rounded-full border px-[0.8em] py-[0.25em] text-[0.8rem] text-ink ${
              index === band.highlight
                ? "border-tierra bg-tierra/15 font-semibold"
                : "border-panel-brd bg-agua-2/10"
            }`}
          >
            {fact}
          </li>
        ))}
      </ul>
      {/* The closing line and the figure link share a row when they fit. */}
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 [&>button]:mt-0">
        {band.closing && (
          <p className="font-display text-[1rem] italic text-accent">
            <InlineText text={band.closing} />
          </p>
        )}
        {band.figure && <FigureDialog content={band.figure} />}
      </div>
    </div>
  );
}
