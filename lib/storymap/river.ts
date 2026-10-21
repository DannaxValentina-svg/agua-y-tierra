export interface RiverAxisPoint {
  y: number;
  x: number;
  w: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface RiverCurrent {
  d: string;
  strokeWidth: number;
  strokeOpacity: number;
}

export interface RiverPaths {
  body: string;
  currents: RiverCurrent[];
}

// Control points for the river's centerline and width, running from the
// cover section (y:0) down to the end of the page (y:1000). Widens as the
// page descends, mirroring finca -> vereda -> cuenca -> río grande.
export const RIVER_AXIS: RiverAxisPoint[] = [
  { y: 0, x: 50, w: 4 },
  { y: 90, x: 44, w: 7 },
  { y: 180, x: 56, w: 10 },
  { y: 280, x: 46, w: 13 },
  { y: 380, x: 57, w: 16 },
  { y: 480, x: 45, w: 19 },
  { y: 560, x: 56, w: 23 },
  { y: 650, x: 47, w: 27 },
  { y: 740, x: 55, w: 31 },
  { y: 820, x: 49, w: 36 },
  { y: 890, x: 50, w: 56 },
  { y: 950, x: 50, w: 100 },
  { y: 1000, x: 50, w: 170 },
];

// Current lines drawn inside the river body, as [xOffsetFactor, strokeWidth, strokeOpacity].
const CURRENT_OFFSETS: [number, number, number][] = [
  [-0.32, 0.4, 0.28],
  [-0.12, 0.55, 0.5],
  [0.12, 0.55, 0.5],
  [0.32, 0.4, 0.28],
];

export function bank(axis: RiverAxisPoint[], side: 1 | -1): Point[] {
  return axis.map((p) => ({ x: p.x + (side * p.w) / 2, y: p.y }));
}

export function spline(points: Point[]): string {
  if (points.length < 2) return "";
  let d = `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += `C${c1x.toFixed(2)} ${c1y.toFixed(2)} ${c2x.toFixed(2)} ${c2y.toFixed(2)} ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

export function computeRiverPaths(axis: RiverAxisPoint[] = RIVER_AXIS): RiverPaths {
  const left = bank(axis, -1);
  const right = [...bank(axis, 1)].reverse();

  const bodyPath =
    spline(left) +
    `L${right[0].x.toFixed(2)} ${right[0].y.toFixed(2)}` +
    spline(right).replace(/^M[^C]*/, "") +
    "Z";

  const currents: RiverCurrent[] = CURRENT_OFFSETS.map(([xFactor, strokeWidth, strokeOpacity]) => {
    const points = axis.map((p) => ({ x: p.x + xFactor * p.w, y: p.y }));
    return {
      d: spline(points),
      strokeWidth,
      strokeOpacity,
    };
  });

  return { body: bodyPath, currents };
}
