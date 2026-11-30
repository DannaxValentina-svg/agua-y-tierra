"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ConceptCard, ConceptDetail } from "@/lib/storymap/types";
import { InlineText } from "./InlineText";
import { TapedPhotoFigure } from "./TapedPhotoFigure";
import { DetailNoteBlock, FactBandBlock, MapColumnsBlock } from "./DetailBlocks";

// Fades elements in when they (re)appear, via @starting-style.
const FADE_IN = "transition-[opacity,border-color] duration-300 starting:opacity-0";

const CARD =
  "flex min-w-0 flex-col rounded-[11px] border bg-panel px-4 py-[0.95rem] text-left";

function CardBody({ card }: { card: ConceptCard }) {
  return (
    <>
      {/* Spans, not <p>: inside a <button> only phrasing content is valid. */}
      <b className="mb-[0.35rem] block font-display text-[1.05rem] font-semibold leading-[1.25] text-ink">
        {card.title}
      </b>
      <span className="block text-[0.92rem] leading-[1.5] text-ink">
        <InlineText text={card.body} />
      </span>
      {card.authors && (
        <span className="mt-auto block pt-3 font-display text-[0.86rem] text-muted">
          {card.authors}
        </span>
      )}
    </>
  );
}

function DetailPanel({ id, detail }: { id: string; detail: ConceptDetail }) {
  const sidePhotos =
    !!detail.points && detail.points.length <= 2 && !!detail.photos && !detail.quote;
  const pointsList = detail.points && (
    <div
      className={`grid gap-4 ${
        sidePhotos
          ? ""
          : detail.points.length === 4
            ? "sm:grid-cols-2 lg:grid-cols-4"
            : detail.points.length >= 3
              ? "sm:grid-cols-3"
              : "sm:grid-cols-2"
      }`}
    >
      {detail.points.map((point) => (
        <div
          key={point.title}
          className="border-l-[3px] border-accent pl-3"
        >
          <b className="block font-display text-[1.02rem] font-semibold leading-[1.25] text-ink">
            {point.title}
          </b>
          <p className="mt-1 text-[0.92rem] leading-[1.5] text-ink">
            <InlineText text={point.body} />
          </p>
          {point.authors && (
            <p className="mt-1 font-display text-[0.84rem] text-muted">
              {point.authors}
            </p>
          )}
        </div>
      ))}
    </div>
  );
  const photoRow = detail.photos && (
    <div className="flex flex-none flex-wrap gap-4 pt-2">
      {detail.photos.map((photo, index) => (
        <TapedPhotoFigure
          key={index}
          photo={photo}
          index={index}
          peel
          className="w-[min(44vw,9.5rem)] hover:z-10 focus:z-10"
          sizes="152px"
        />
      ))}
    </div>
  );
  return (
    <div
      id={id}
      className="mt-5 transition-opacity duration-300 starting:opacity-0 rounded-[11px] border border-panel-brd bg-panel px-5 py-5 text-left"
    >
      {detail.lead && (
        <p
          className={`font-display text-[clamp(1.1rem,2.2vw,1.35rem)] leading-[1.3] text-accent ${
            detail.leadAuthors ? "" : "mb-5"
          }`}
        >
          <InlineText text={detail.lead} />
        </p>
      )}
      {detail.leadAuthors && (
        <p className="mt-1 mb-5 font-display text-[0.86rem] text-muted">
          {detail.leadAuthors}
        </p>
      )}
      {sidePhotos ? (
        // Few points and photos, no quote: the points stack on the left and
        // the photos sit beside them, so neither leaves a gap.
        <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8">
          {pointsList}
          {photoRow}
        </div>
      ) : (
        detail.points && pointsList
      )}
      {detail.items && (
        <ul className="grid gap-4 sm:grid-cols-2">
          {detail.items.map((item) => (
            <li
              key={item}
              className="border-l-[3px] border-accent pl-3 text-[0.9rem] leading-[1.5] text-ink"
            >
              <InlineText text={item} />
            </li>
          ))}
        </ul>
      )}
      {detail.columns && <MapColumnsBlock content={detail.columns} />}
      {detail.notes && (
        <div className={`flex flex-col gap-4 ${detail.columns || detail.points ? "mt-6" : ""}`}>
          {detail.notes.map((note) => (
            <DetailNoteBlock key={note.text} note={note} />
          ))}
        </div>
      )}
      {detail.parts && (
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
          {detail.parts.map((part) => (
            <section key={part.title} className="min-w-0 border-t-[3px] border-accent pt-3">
              <h3 className="font-display text-[1.02rem] font-semibold leading-[1.25] text-ink">
                {part.title}
                {part.subtitle && (
                  <span className="font-display font-normal text-muted">
                    {" — "}
                    {part.subtitle}
                  </span>
                )}
              </h3>
              {part.quote && (
                <blockquote className="mt-3 font-display text-[clamp(1.05rem,2vw,1.25rem)] leading-[1.3] text-accent">
                  <InlineText text={`“${part.quote.text}”`} />
                  <cite className="mt-1 block font-body text-[0.8rem] text-muted">
                    {part.quote.cite}
                  </cite>
                </blockquote>
              )}
              {part.paragraphs.map((paragraph, index) => (
                <p key={index} className="mt-3 text-[0.88rem] leading-[1.5] text-ink">
                  <InlineText text={paragraph} />
                </p>
              ))}
            </section>
          ))}
        </div>
      )}
      {detail.groups && (
        <div className="grid gap-6 sm:grid-cols-3">
          {detail.groups.map((group) => (
            <section key={group.title} className="min-w-0">
              <h3 className="font-display text-[1.02rem] font-semibold leading-[1.25] text-ink">
                {group.title}
                {group.subtitle && (
                  <span className="font-display font-normal text-muted">
                    {" "}
                    ({group.subtitle})
                  </span>
                )}
              </h3>
              <ul className="mt-2 flex flex-col gap-1.5">
                {group.techniques.map((technique) => (
                  <li
                    key={technique}
                    className="relative pl-[1.1rem] text-[0.86rem] leading-[1.45] text-ink"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    <InlineText text={technique} />
                  </li>
                ))}
              </ul>
              {/* Photos overlap a little, like a collage, so three fit in a row. */}
              <div className="mt-5 flex pt-1 [&>*:not(:first-child)]:-ml-2">
                {group.photos.map((photo, index) => (
                  <TapedPhotoFigure
                    key={index}
                    photo={photo}
                    index={index}
                    peel
                    className="min-w-0 max-w-[6.4rem] flex-1 hover:z-10 focus:z-10"
                    sizes="104px"
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
      {((detail.photos && !sidePhotos) || detail.quote) && (
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
          {detail.photos && photoRow}
          {detail.quote && (
            <blockquote className="border-l-[3px] border-accent pl-4 font-display text-[clamp(1.05rem,2vw,1.3rem)] leading-[1.35] text-accent">
              <InlineText text={`“${detail.quote}”`} />
            </blockquote>
          )}
        </div>
      )}
      {detail.band && (
        <div className="mt-6">
          <FactBandBlock band={detail.band} />
        </div>
      )}
      {detail.note && (
        <p className="mt-5 border-t border-panel-brd pt-3 text-[0.88rem] leading-[1.5] text-muted">
          <InlineText text={detail.note} />
        </p>
      )}
    </div>
  );
}

/**
 * The row of concept cards. A card with `detail` is a toggle button: the
 * first click opens its panel under the row; a second click on it, or a
 * click anywhere outside the cards and panel, closes it.
 */
export function ConceptCards({ cards }: { cards: ConceptCard[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const openCard = openIndex === null ? null : cards[openIndex];

  // While a panel is open, a click outside this component closes it.
  useEffect(() => {
    if (openIndex === null) return;
    function onClick(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpenIndex(null);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openIndex]);

  function toggle(index: number) {
    const opening = openIndex !== index;
    setOpenIndex(opening ? index : null);
    if (opening) {
      // Bring the newly opened panel into view once it has rendered.
      requestAnimationFrame(() =>
        panelRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        }),
      );
    }
  }

  return (
    <div ref={rootRef}>
      <div
        className={`mt-6 grid gap-4 ${
          cards.length === 4
            ? "sm:grid-cols-2 lg:grid-cols-4"
            : cards.length === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-3"
        }`}
      >
        {cards.map((card, index) => {
          // While a panel is open, the other cards step aside; they come
          // back when it closes.
          if (openIndex !== null && index !== openIndex) return null;
          return card.detail ? (
            <button
              key={card.title}
              type="button"
              aria-expanded={openIndex === index}
              aria-controls={`${baseId}-${index}`}
              onClick={() => toggle(index)}
              className={`${CARD} ${FADE_IN} cursor-pointer hover:border-accent focus-visible:outline-2 focus-visible:outline-accent ${
                openIndex === index ? "border-accent sm:col-span-full" : "border-panel-brd"
              }`}
            >
              <CardBody card={card} />
              <span
                className="mt-2 font-label text-[0.78rem] font-semibold text-accent"
                aria-hidden
              >
                {openIndex === index ? "Cerrar ↑" : `${card.detail.cta} ↓`}
              </span>
            </button>
          ) : (
            <div key={card.title} className={`${CARD} ${FADE_IN} border-panel-brd`}>
              <CardBody card={card} />
            </div>
          );
        })}
      </div>
      <div ref={panelRef}>
        {openCard?.detail && (
          <DetailPanel id={`${baseId}-${openIndex}`} detail={openCard.detail} />
        )}
      </div>
    </div>
  );
}
