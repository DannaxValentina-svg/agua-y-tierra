import type { ReactNode } from "react";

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

  return (
    <section
      className={`relative z-[1] flex min-h-[84vh] flex-col justify-center py-[12vh] ${alignment} ${className}`}
    >
      {children}
    </section>
  );
}
