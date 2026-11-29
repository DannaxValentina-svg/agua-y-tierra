import type { ClashNote, ClashSectionContent, ClashWorld } from "@/lib/storymap/types";
import { Section } from "../Section";
import { Panel } from "../Panel";
import { Eyebrow } from "../Eyebrow";
import { InlineText } from "../InlineText";
import { WaterTag } from "./TwoMapsSection";

/** One world's panel, torn along the edge that faces the other world. */
function World({ world, side }: { world: ClashWorld; side: "left" | "right" }) {
  const left = side === "left";
  return (
    // The drop shadow sits on the wrapper: clip-path would cut a box-shadow.
    <div className="min-w-0 drop-shadow-[0_14px_22px_rgba(20,20,20,0.28)]">
      <div
        className={`h-full bg-panel px-[clamp(22px,3.4vw,34px)] py-[clamp(20px,3vw,30px)] backdrop-blur-[7px] ${
          left
            ? "fault-a rounded-t-2xl pb-9 sm:rounded-l-2xl sm:rounded-tr-none sm:pb-[clamp(20px,3vw,30px)] sm:pr-12 sm:text-right"
            : "fault-b rounded-b-2xl pt-9 sm:rounded-r-2xl sm:rounded-bl-none sm:pt-[clamp(20px,3vw,30px)] sm:pl-12"
        }`}
      >
        {world.tag && <WaterTag text={world.tag} side={side} />}
        <p className="font-display text-[clamp(1.15rem,2.3vw,1.5rem)] italic leading-[1.3] text-ink">
          <InlineText text={world.text} />
        </p>
      </div>
    </div>
  );
}

function Authors({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p className={`mt-1 font-display text-[0.86rem] italic text-muted ${className}`}>{text}</p>
  );
}

function Weight({ note }: { note: ClashNote }) {
  return (
    <div className="min-w-0 self-start border-l-[3px] border-tierra pl-4">
      {note.title && (
        <b className="block font-body text-[0.95rem] font-bold text-ink">{note.title}</b>
      )}
      <p className="mt-1 text-[0.92rem] leading-[1.5] text-ink">
        <InlineText text={note.text} />
      </p>
      {note.authors && <Authors text={note.authors} />}
    </div>
  );
}

/**
 * The clash: the two worlds side by side, split by an open fault where the
 * river shows through; under them the synthesis, and a band with the
 * unequal weight of the two and the facts of the uncertainty.
 */
export function ClashSection({ content }: { content: ClashSectionContent }) {
  const [a, b] = content.worlds;
  return (
    <Section center>
      <Panel className="mx-auto w-full sm:py-6" maxWidthClassName="max-w-[44rem]">
        <Eyebrow line={false} justify="center">
          {content.eyebrow}
        </Eyebrow>
        <h2 className="font-display text-[clamp(1.9rem,4.8vw,3.3rem)] font-semibold leading-[1.06] text-balance">
          {content.title}
        </h2>
        {content.titleAuthors && <Authors text={content.titleAuthors} className="mt-2" />}
      </Panel>
      <div className="mt-3 grid w-full gap-5 text-left sm:grid-cols-[1fr_clamp(3rem,11%,7rem)_1fr] sm:gap-0">
        <World world={a} side="left" />
        <div aria-hidden className="hidden sm:block" />
        <World world={b} side="right" />
      </div>
      {content.synthesis && (
        <figure className="mx-auto mt-3 w-fit max-w-[58rem] rounded-xl bg-panel px-5 py-3 backdrop-blur-[7px]">
          <p className="font-display text-[clamp(1rem,2vw,1.2rem)] italic leading-[1.35] text-accent">
            <InlineText text={content.synthesis.text} />
          </p>
          {content.synthesis.authors && (
            <figcaption>
              <Authors text={content.synthesis.authors} />
            </figcaption>
          )}
        </figure>
      )}
      {(content.weight || content.band) && (
        <Panel
          className="mx-auto mt-3 grid w-full gap-5 text-left sm:grid-cols-2 sm:gap-8 sm:py-5"
          maxWidthClassName="max-w-[62rem]"
        >
          {content.weight && <Weight note={content.weight} />}
          {content.band && (
            <div className="min-w-0">
              <b className="block font-body text-[0.95rem] font-bold text-ink">
                <InlineText text={content.band.lead} />
              </b>
              <ul className="mt-2 flex flex-wrap gap-2">
                {content.band.facts.map((fact) => (
                  <li
                    key={fact}
                    className="rounded-full border border-panel-brd bg-agua-2/10 px-[0.8em] py-[0.25em] text-[0.8rem] text-ink"
                  >
                    {fact}
                  </li>
                ))}
              </ul>
              {content.band.closing && (
                <p className="mt-2 font-display text-[1rem] italic text-accent">
                  <InlineText text={content.band.closing} />
                </p>
              )}
            </div>
          )}
        </Panel>
      )}
    </Section>
  );
}
