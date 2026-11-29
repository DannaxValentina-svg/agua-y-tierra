import { computeRiverPaths } from "@/lib/storymap/river";

const GRAIN_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='120' height='120' filter='url(%23n)'/></svg>";

/**
 * Fixed background layers: the earth gradient, a subtle grain texture, and
 * the river that runs down the page's spine. The river's path is pure
 * geometry (see lib/storymap/river.ts), so it renders server-side with no
 * client-side script needed.
 */
export function RiverBackground() {
  const { body, currents } = computeRiverPaths();

  return (
    <>
      <div
        className="fixed inset-0 -z-20"
        style={{
          background:
            "radial-gradient(120% 50% at 50% -8%, var(--bg) 0%, var(--bg2) 72%), linear-gradient(180deg, var(--bg) 0%, var(--bg2) 100%)",
        }}
      />
      <div
        className="fixed inset-0 -z-10 opacity-5"
        aria-hidden
        style={{ backgroundImage: `url("${GRAIN_SVG}")` }}
      />
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <svg
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          // overflow-visible: at the mouth the river is wider than the
          // centered column and spreads to the screen's edges (the body's
          // overflow-x: hidden keeps it from adding a horizontal scroll).
          className="block h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="agua" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--agua-1)" />
              <stop offset="1" stopColor="var(--agua-2)" />
            </linearGradient>
          </defs>
          <path d={body} fill="url(#agua)" fillOpacity={0.9} />
          <g fill="none">
            {currents.map((current, index) => (
              <path
                key={index}
                d={current.d}
                stroke="var(--agua-1)"
                strokeLinecap="round"
                strokeWidth={current.strokeWidth}
                strokeOpacity={current.strokeOpacity}
              />
            ))}
          </g>
        </svg>
      </div>
    </>
  );
}
