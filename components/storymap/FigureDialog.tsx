"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import type { FigureDialogContent } from "@/lib/storymap/types";
import { InlineText } from "./InlineText";

// The modal is always light paper, in both themes, so its text uses the
// light theme's ink rather than the theme token.
const PAPER_INK = "text-[#2e2a22]";

/**
 * A discreet link that opens a figure in a centered, paper-like modal over
 * a dimmed backdrop. It closes with the X, Escape, or a click outside the
 * paper. With `children`, those become the trigger instead of the link
 * (e.g. a thumbnail that opens itself in large).
 */
export function FigureDialog({
  content,
  children,
}: {
  content: FigureDialogContent;
  children?: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      {children ? (
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={content.cta}
          title={content.cta}
          onClick={() => dialogRef.current?.showModal()}
          className="block w-full cursor-zoom-in rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {children}
        </button>
      ) : (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialogRef.current?.showModal()}
          className="mt-3 cursor-pointer font-label text-[0.85rem] font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-accent"
        >
          {content.cta} <span aria-hidden>→</span>
        </button>
      )}

      <dialog
        ref={dialogRef}
        aria-label={content.title}
        onClick={(event) => {
          // A click on the backdrop lands on the dialog element itself.
          if (event.target === event.currentTarget) close();
        }}
        className={`m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-[68rem] overflow-auto rounded-2xl bg-[#faf6ec] p-0 shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-[2px] ${PAPER_INK}`}
      >
        <div className="relative px-[clamp(18px,3.5vw,36px)] pt-[clamp(18px,3vw,30px)] pb-[clamp(18px,3vw,28px)]">
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar"
            className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[1.1rem] hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#1f6b7a]"
          >
            ✕
          </button>
          <h2 className="pr-10 font-display text-[clamp(1.3rem,2.8vw,1.8rem)] font-semibold leading-[1.15]">
            {content.title}
          </h2>
          <figure className="mt-4">
            {content.image ? (
              <Image
                src={content.image.src}
                alt={content.image.alt}
                width={content.image.width}
                height={content.image.height}
                sizes="(min-width: 1100px) 1020px, 90vw"
                className="mx-auto block h-auto max-h-[68dvh] w-auto max-w-full"
              />
            ) : (
              <div
                data-placeholder
                className="flex aspect-[16/7] w-full items-center justify-center rounded-xl border border-dashed border-[rgba(46,42,34,0.2)] bg-[#e9dfcb] p-4 text-center text-[0.9rem] text-[#6f6453]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(135deg, transparent 0 12px, rgba(31,107,122,0.06) 12px 24px)",
                }}
              >
                {content.placeholder}
              </div>
            )}
            {content.caption && (
              <figcaption className="mt-4 border-t border-[rgba(46,42,34,0.14)] pt-3 font-display text-[clamp(0.98rem,1.8vw,1.1rem)] leading-[1.45]">
                <InlineText text={content.caption} />
              </figcaption>
            )}
          </figure>
        </div>
      </dialog>
    </>
  );
}
