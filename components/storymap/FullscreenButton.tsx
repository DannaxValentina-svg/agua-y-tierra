"use client";

import { useSyncExternalStore } from "react";

// Safari (macOS/iPad) still ships the Fullscreen API with a webkit prefix.
type WebkitDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitFullscreenEnabled?: boolean;
  webkitExitFullscreen?: () => Promise<void>;
};
type WebkitElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> };

function isSupported() {
  const doc = document as WebkitDocument;
  return Boolean(doc.fullscreenEnabled ?? doc.webkitFullscreenEnabled);
}

function isFullscreen() {
  const doc = document as WebkitDocument;
  return Boolean(doc.fullscreenElement ?? doc.webkitFullscreenElement);
}

function subscribe(onChange: () => void) {
  document.addEventListener("fullscreenchange", onChange);
  document.addEventListener("webkitfullscreenchange", onChange);
  return () => {
    document.removeEventListener("fullscreenchange", onChange);
    document.removeEventListener("webkitfullscreenchange", onChange);
  };
}

const noopSubscribe = () => () => {};

/**
 * Icon-only toggle for putting the whole page in and out of fullscreen; the
 * labels become its accessible name and hover tooltip. It renders nothing on the
 * server and in browsers without the Fullscreen API (e.g. iPhone Safari),
 * so there is never a button that does nothing.
 */
export function FullscreenButton({
  enterLabel,
  exitLabel,
  className = "",
}: {
  enterLabel: string;
  exitLabel: string;
  className?: string;
}) {
  const supported = useSyncExternalStore(noopSubscribe, isSupported, () => false);
  const active = useSyncExternalStore(subscribe, isFullscreen, () => false);

  if (!supported) return null;

  function toggle() {
    const doc = document as WebkitDocument;
    if (isFullscreen()) {
      void (doc.exitFullscreen?.() ?? doc.webkitExitFullscreen?.());
    } else {
      const root = document.documentElement as WebkitElement;
      void (root.requestFullscreen?.() ?? root.webkitRequestFullscreen?.());
    }
  }

  const label = active ? exitLabel : enterLabel;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={`inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-muted opacity-60 transition hover:bg-panel hover:text-accent hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-accent ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {active ? (
          <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
        ) : (
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        )}
      </svg>
    </button>
  );
}
