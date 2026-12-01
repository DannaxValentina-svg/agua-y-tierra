import type { ReactNode } from "react";
import { FitToScreen } from "./FitToScreen";

export function Section({
  children,
  align,
  center,
  className = "",
}: {
  children: ReactNode;
  align?: "right";
  center?: boolean;
  className?: string;
}) {
  // Right-aligned sections revert to left-aligned below the sm breakpoint,
  // matching the original design's small-screen readability override.
  const alignment = center
    ? "items-center text-center"
    : align === "right"
      ? "items-start text-left sm:items-end sm:text-right"
      : "";

  // On wide screens every section is exactly one screen tall, its card
  // shrunk to fit if needed, so one scroll always moves one card.
  return (
    <section className="relative z-[1] min-h-[100svh] sm:h-[100svh] sm:min-h-0 sm:overflow-hidden">
      <FitToScreen className={`${alignment} ${className}`}>{children}</FitToScreen>
    </section>
  );
}
