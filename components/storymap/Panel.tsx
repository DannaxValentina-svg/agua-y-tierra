import type { ReactNode } from "react";

export function Panel({
  children,
  className = "",
  maxWidthClassName = "max-w-[38rem]",
}: {
  children: ReactNode;
  className?: string;
  maxWidthClassName?: string;
}) {
  return (
    <div
      className={`relative min-w-0 rounded-2xl border border-panel-brd bg-panel p-[clamp(22px,4vw,38px)] shadow-[0_18px_50px_-28px_rgba(20,20,20,0.5)] backdrop-blur-[7px] ${maxWidthClassName} ${className}`}
    >
      {children}
    </div>
  );
}
