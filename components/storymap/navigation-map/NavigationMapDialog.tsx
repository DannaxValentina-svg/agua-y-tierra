"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { NavigationMapLink } from "@/lib/storymap/types";

const MIN_SCALE = 0.2;
const MAX_SCALE = 2.5;
const MAX_FIT_SCALE = 1.6;
const ZOOM_STEP = 1.15;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * A button that opens the navigation map in a full-screen modal dialog with
 * zoom controls. The button's hit area stretches over the nearest `relative`
 * ancestor, so the whole card is clickable. `children` is the map itself,
 * drawn at `width × height` and scaled to fit the dialog until the viewer
 * zooms by hand.
 */
export function NavigationMapDialog({
  link,
  width,
  height,
  children,
}: {
  link: NavigationMapLink;
  width: number;
  height: number;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [manual, setManual] = useState(false);

  const fit = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    // Leave room for the viewport's horizontal padding (16px each side).
    const available = viewport.clientWidth - 32;
    setScale(clamp(available / width, MIN_SCALE, MAX_FIT_SCALE));
    setManual(false);
  }, [width]);

  // Refit while open whenever the dialog resizes, unless the viewer zoomed.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!open || manual || !viewport) return;
    const observer = new ResizeObserver(() => fit());
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [open, manual, fit]);

  function zoom(direction: 1 | -1) {
    setManual(true);
    setScale((s) => clamp(direction > 0 ? s * ZOOM_STEP : s / ZOOM_STEP, MIN_SCALE, MAX_SCALE));
  }

  function show() {
    setManual(false);
    setOpen(true);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  const toolButton =
    "shrink-0 rounded-lg px-2.5 py-1.5 text-[0.85rem] font-semibold leading-none hover:bg-panel focus-visible:outline-2 focus-visible:outline-accent sm:px-3";

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[0.9rem] font-semibold text-bg outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] hover:opacity-90"
      >
        {link.cta}
        <span aria-hidden="true">→</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={link.title}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // Clicking the backdrop (the dialog element itself) closes it.
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto h-[92dvh] max-h-none w-[min(96vw,1400px)] max-w-none overflow-hidden rounded-2xl border border-panel-brd bg-bg p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-[2px]"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-0.5 border-b border-panel-brd px-2 py-2 sm:gap-1 sm:px-4">
            <h2 className="mr-auto min-w-0 truncate font-display text-[1.05rem] font-semibold">
              {link.title}
            </h2>
            <button type="button" onClick={() => zoom(-1)} aria-label="Alejar" className={toolButton}>
              −
            </button>
            <button type="button" onClick={fit} className={toolButton}>
              Ajustar
            </button>
            <button type="button" onClick={() => zoom(1)} aria-label="Acercar" className={toolButton}>
              +
            </button>
            <button
              type="button"
              onClick={close}
              aria-label="Cerrar"
              className={`${toolButton} ml-1 text-[1.05rem] sm:ml-2`}
            >
              ✕
            </button>
          </div>
          <div
            ref={viewportRef}
            className="flex-1 overflow-auto overscroll-contain bg-[#dfeaec] px-4 pt-3.5 pb-10"
          >
            <div style={{ width: width * scale, height: height * scale }}>
              <div
                style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top left" }}
              >
                {children}
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
