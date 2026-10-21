import Image from "next/image";
import type { MapFigure } from "@/lib/storymap/types";

export function FigureMap({ map, align }: { map: MapFigure; align?: "right" }) {
  return (
    <figure className={`mt-6 w-full max-w-[560px] flex-1 basis-[250px] ${align === "right" ? "ml-auto" : ""}`}>
      <Image
        src={map.src}
        alt={map.alt}
        width={map.width}
        height={map.height}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="block h-auto w-full rounded-md border border-panel-brd bg-white p-1.5 shadow-[0_12px_26px_-18px_rgba(0,0,0,0.5)]"
      />
      <figcaption className="mt-[0.55rem] text-[0.78rem] leading-[1.35] text-muted">
        {map.caption}
      </figcaption>
    </figure>
  );
}

export function MapGallery({ maps, align }: { maps: MapFigure[]; align?: "right" }) {
  return (
    <div className="mt-6 flex flex-wrap items-start gap-4">
      {maps.map((map) => (
        <FigureMap key={map.src} map={map} align={align} />
      ))}
    </div>
  );
}
