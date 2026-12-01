"use client";

import Image from "next/image";
import type { MapFigure } from "@/lib/storymap/types";
import { FigureDialog } from "./FigureDialog";

/**
 * A map shown in its card that opens in large in a modal (with an X to
 * close), so reading its details never takes the reader off the page.
 * With `opens`, the click shows that figure instead of the map itself
 * (e.g. the planning document the map stands for).
 */
export function ZoomableMap({
  map,
  title,
  opens,
}: {
  map: MapFigure;
  title: string;
  opens?: { title: string; image: MapFigure };
}) {
  return (
    <FigureDialog
      content={{
        cta: opens ? `Ver: ${opens.title}` : `Ver en grande: ${title}`,
        title: opens?.title ?? title,
        placeholder: "",
        image: opens?.image ?? map,
      }}
    >
      <Image
        src={map.src}
        alt={map.alt}
        width={map.width}
        height={map.height}
        sizes="(min-width: 1024px) 36rem, (min-width: 640px) 58vw, 100vw"
        className="mx-auto block h-auto max-h-[60svh] w-auto max-w-full rounded-md border border-panel-brd bg-white p-1.5 shadow-[0_12px_26px_-18px_rgba(0,0,0,0.5)]"
      />
    </FigureDialog>
  );
}
