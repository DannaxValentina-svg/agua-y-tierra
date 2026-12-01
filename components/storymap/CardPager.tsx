"use client";

import { useEffect } from "react";
import { nextCardTop } from "@/lib/storymap/pager";

const WIDE = "(min-width: 640px)";
// A wheel gesture (a mouse notch, or a touchpad flick with its inertia)
// arrives as a burst of events; it counts as one move once it has been
// quiet this long, and no sooner than the scroll it started can settle.
const QUIET_MS = 220;
const MIN_GAP_MS = 650;
const FORWARD = new Set(["ArrowDown", "PageDown", " "]);
const BACK = new Set(["ArrowUp", "PageUp"]);

/**
 * One gesture, one card: on wide screens the wheel, the arrow keys and
 * Page Up/Down move exactly one card forward or back, so a short mouse
 * notch or a long touchpad flick behave the same on any computer. Off
 * while a dialog (a map, an enlarged photo) is open, and on phones.
 */
export function CardPager() {
  useEffect(() => {
    if (!window.matchMedia) return;
    const wide = window.matchMedia(WIDE);
    let locked = false;
    let movedAt = 0;
    let quietTimer: ReturnType<typeof setTimeout> | undefined;

    const active = () => wide.matches && !document.querySelector("dialog[open]");

    const go = (direction: 1 | -1) => {
      const cards = [...document.querySelectorAll<HTMLElement>("[data-card]")];
      const tops = cards.map((card) => card.getBoundingClientRect().top + window.scrollY);
      const top = nextCardTop(tops, window.scrollY, direction);
      if (top !== null) window.scrollTo({ top, behavior: "smooth" });
      movedAt = Date.now();
    };

    const release = () => {
      const wait = MIN_GAP_MS - (Date.now() - movedAt);
      if (wait > 0) quietTimer = setTimeout(release, wait);
      else locked = false;
    };

    const onWheel = (event: WheelEvent) => {
      if (!active() || event.ctrlKey || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
      event.preventDefault();
      clearTimeout(quietTimer);
      quietTimer = setTimeout(release, QUIET_MS);
      if (locked || event.deltaY === 0) return;
      locked = true;
      go(event.deltaY > 0 ? 1 : -1);
    };

    const onKey = (event: KeyboardEvent) => {
      if (!active() || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      // Space and arrows keep their usual job on buttons and form fields.
      if (target?.closest("button, input, textarea, select, [contenteditable]")) return;
      const direction = FORWARD.has(event.key) ? 1 : BACK.has(event.key) ? -1 : 0;
      if (!direction || event.shiftKey) return;
      event.preventDefault();
      if (Date.now() - movedAt < MIN_GAP_MS / 2) return;
      go(direction);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(quietTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return null;
}
