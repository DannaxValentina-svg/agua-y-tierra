"use client";

import { useState } from "react";
import type { ContextSectionContent } from "@/lib/storymap/types";
import { BulletList } from "./BulletList";
import { TapedPhotoFigure } from "./TapedPhotoFigure";
import { ZoomableMap } from "./ZoomableMap";

/**
 * The territory as a zoom that goes down: one map at a time with its lines
 * beside it. The tabs jump to a scale; the button below goes one closer,
 * and on the last scale back to the first.
 */
export function ContextZoom({
  steps,
  zoomIn,
  zoomOut,
}: Pick<ContextSectionContent, "steps" | "zoomIn" | "zoomOut">) {
  const [current, setCurrent] = useState(0);
  const step = steps[current];
  const isLast = current === steps.length - 1;
  const hasItems = Boolean(step.items?.length);
  // Lines or small photos beside the map; with neither, the map spans the card.
  const hasSide = hasItems || Boolean(step.map && step.photos?.length);

  return (
    <div className="mt-2 text-left">
      <ol className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-2">
        {steps.map((s, index) => (
          <li key={s.label} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden className="hidden h-px w-10 bg-panel-brd sm:block" />
            )}
            <button
              type="button"
              onClick={() => setCurrent(index)}
              aria-current={index === current ? "step" : undefined}
              className={`rounded-full border px-[0.9em] py-[0.3em] font-body text-[0.82rem] transition-colors ${
                index === current
                  ? "border-accent bg-accent text-panel"
                  : "border-panel-brd text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {s.label}
            </button>
          </li>
        ))}
      </ol>

      {/* Keyed by step so each scale fades in when it appears. */}
      <div
        key={current}
        className="grid items-center gap-5 transition-opacity duration-500 starting:opacity-0 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-7"
      >
        {step.map ? (
          <figure className={`min-w-0 ${hasSide ? "" : "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[46rem]"}`}>
            <ZoomableMap map={step.map} title={step.label} />
          </figure>
        ) : (
          // The closest scale: the photos span the whole card. The first
          // leads, as large as a map; the rest stack beside it.
          <div className="grid min-w-0 grid-cols-2 items-center gap-5 px-1 sm:col-span-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:gap-7 sm:px-4">
            <TapedPhotoFigure
              photo={step.photos[0]}
              index={0}
              peel
              className="col-span-2 w-full hover:z-10 focus:z-10 sm:col-span-1"
              sizes="(min-width: 1024px) 38rem, (min-width: 640px) 60vw, 100vw"
            />
            <div className="col-span-2 grid grid-cols-2 gap-5 sm:col-span-1 sm:grid-cols-1">
              {step.photos.slice(1).map((photo, index) => (
                <TapedPhotoFigure
                  key={photo.caption}
                  photo={photo}
                  index={index + 1}
                  peel
                  className="w-full hover:z-10 focus:z-10"
                  sizes="(min-width: 1024px) 18rem, (min-width: 640px) 30vw, 50vw"
                />
              ))}
            </div>
          </div>
        )}
        {hasSide && (
        <div
          className={`min-w-0 [&>ul]:mt-0 ${step.map ? "" : "sm:col-span-2 sm:mx-auto sm:max-w-[36rem]"}`}
        >
          {hasItems && <BulletList items={step.items!} />}
          {step.map && step.photos && (
            <div className={`${hasItems ? "mt-6" : ""} flex gap-4 px-1`}>
              {step.photos.map((photo, index) => (
                <TapedPhotoFigure
                  key={photo.caption}
                  photo={photo}
                  index={index}
                  peel
                  className="w-[min(80vw,18rem)] hover:z-10 focus:z-10"
                  sizes="288px"
                />
              ))}
            </div>
          )}
        </div>
        )}
      </div>

      <div className="mt-5 flex">
        <button
          type="button"
          onClick={() => setCurrent(isLast ? 0 : current + 1)}
          className="rounded-full border border-accent px-[1.1em] py-[0.4em] font-body text-[0.86rem] font-semibold text-accent transition-colors hover:bg-accent hover:text-panel"
        >
          {isLast ? `↑ ${zoomOut}` : `${zoomIn} ↓`}
        </button>
      </div>
    </div>
  );
}
