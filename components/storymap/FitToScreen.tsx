"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { fitScale } from "@/lib/storymap/fit";

// Below Tailwind's `sm` breakpoint cards stack tall on purpose; shrinking
// them to one screen would make the text unreadable, so phones scroll.
const WIDE = "(min-width: 640px)";

/**
 * Keeps a section's content inside one screen on wide displays: when the
 * card is taller than the room it has, it is scaled down (never up) around
 * its center. A transform leaves the layout box alone, so the natural
 * height stays measurable, and modal dialogs (top layer) are unaffected.
 */
export function FitToScreen({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const content = contentRef.current;
    // Without these APIs (old browsers, the test DOM) cards keep their size.
    if (!frame || !content || !window.matchMedia || !window.ResizeObserver) return;
    const wide = window.matchMedia(WIDE);

    const fit = () => {
      if (!wide.matches) {
        content.style.transform = "";
        return;
      }
      const style = getComputedStyle(frame);
      const room =
        frame.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      const scale = fitScale(content.offsetHeight, room);
      content.style.transform = scale < 1 ? `scale(${scale})` : "";
    };

    fit();
    // Re-fit when the window changes or the card does (e.g. a zoom step).
    const observer = new ResizeObserver(fit);
    observer.observe(frame);
    observer.observe(content);
    wide.addEventListener("change", fit);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", fit);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className="flex min-h-[100svh] flex-col justify-center py-[3svh] sm:h-full sm:min-h-0"
    >
      <div ref={contentRef} className={`flex w-full origin-center flex-col ${className}`}>
        {children}
      </div>
    </div>
  );
}
