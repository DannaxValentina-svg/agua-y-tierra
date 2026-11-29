import Image from "next/image";
import type { TapedPhoto } from "@/lib/storymap/types";

// A slight, fixed tilt per photo so they look hand-placed (no randomness:
// server and client must render the same thing).
const TILTS = ["-rotate-2", "rotate-[1.5deg]", "-rotate-1", "rotate-[2.5deg]"];

// The "tirita" gesture: on hover, or on tap/keyboard focus, the tape
// peels up from one end and the photo lifts off the page and straightens.
// Tailwind v4's rotate/translate utilities set the standalone `rotate` and
// `translate` properties, so they stack on top of the tape's own transform
// in globals.css instead of replacing it.
const PEEL =
  "cursor-pointer outline-none transition-[translate,rotate,box-shadow] duration-300 " +
  "hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_22px_34px_-18px_rgba(0,0,0,0.7)] " +
  "focus-visible:-translate-y-1.5 focus-visible:rotate-0 focus-visible:shadow-[0_22px_34px_-18px_rgba(0,0,0,0.7)] " +
  "focus:-translate-y-1.5 focus:rotate-0 " +
  "before:origin-left before:transition-[rotate,translate,opacity] before:duration-300 " +
  "hover:before:rotate-[-30deg] hover:before:-translate-y-2 hover:before:opacity-80 " +
  "focus:before:rotate-[-30deg] focus:before:-translate-y-2 focus:before:opacity-80";

export function TapedPhotoFigure({
  photo,
  index,
  className,
  sizes,
  peel = false,
  compact = false,
}: {
  photo: TapedPhoto;
  index: number;
  /** Width classes for the figure. */
  className: string;
  sizes: string;
  /** Peel the tape off on hover/tap (the "tirita" gesture). */
  peel?: boolean;
  /** Smaller caption, for thumbnails. */
  compact?: boolean;
}) {
  return (
    <figure
      // Focusable so a tap (or Tab) triggers the peel on touch screens.
      tabIndex={peel ? 0 : undefined}
      className={`photo-tape ${className} ${TILTS[index % TILTS.length]} ${peel ? PEEL : ""}`}
    >
      {photo.image ? (
        <Image
          src={photo.image.src}
          alt={photo.image.alt}
          width={photo.image.width}
          height={photo.image.height}
          sizes={sizes}
          className="block h-auto w-full"
        />
      ) : (
        <span
          data-placeholder
          className="flex aspect-[4/3] items-center justify-center bg-sand/40 p-3 text-center text-[0.8rem] text-muted"
        >
          foto por incluir
        </span>
      )}
      <figcaption
        className={`px-1 text-center font-display italic leading-[1.3] text-ink ${
          compact
            ? "py-[0.4rem] text-[0.72rem] hyphens-auto"
            : "py-[0.55rem] text-[0.86rem]"
        }`}
      >
        {photo.caption}
      </figcaption>
    </figure>
  );
}
