import Image from "next/image";
import type { StampFigure } from "@/lib/storymap/types";

export function FigureStamp({ stamp, align }: { stamp: StampFigure; align?: "right" }) {
  return (
    <figure className={`mt-[1.4rem] w-[210px] max-w-full ${align === "right" ? "ml-auto" : ""}`}>
      <span className="photo-stamp rotate-[-1.6deg]">
        <Image
          src={stamp.src}
          alt={stamp.alt}
          width={stamp.width}
          height={stamp.height}
          sizes="210px"
          className="block h-auto w-full"
        />
      </span>
      <figcaption className="mt-[0.6rem] text-[0.78rem] leading-[1.35] text-muted">
        {stamp.caption}
      </figcaption>
    </figure>
  );
}

export function StampGallery({ stamps, align }: { stamps: StampFigure[]; align?: "right" }) {
  return (
    <div className="mt-[1.4rem] flex flex-wrap items-start gap-4">
      {stamps.map((stamp) => (
        <FigureStamp key={stamp.src} stamp={stamp} align={align} />
      ))}
    </div>
  );
}
