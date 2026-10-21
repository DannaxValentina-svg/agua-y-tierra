import { describe, expect, it } from "vitest";
import { bank, computeRiverPaths, RIVER_AXIS, spline } from "./river";

describe("spline", () => {
  it("returns an empty string for fewer than two points", () => {
    expect(spline([])).toBe("");
    expect(spline([{ x: 0, y: 0 }])).toBe("");
  });

  it("starts with a moveto command at the first point", () => {
    const d = spline([
      { x: 0, y: 0 },
      { x: 10, y: 10 },
    ]);
    expect(d.startsWith("M0.00 0.00")).toBe(true);
  });

  it("emits one cubic bezier segment per gap between points", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 10, y: 10 },
      { x: 20, y: 30 },
      { x: 30, y: 60 },
    ];
    const d = spline(points);
    const segments = d.match(/C/g) ?? [];
    expect(segments).toHaveLength(points.length - 1);
  });
});

describe("bank", () => {
  it("offsets the axis outward by half its width", () => {
    const axis = [{ y: 0, x: 50, w: 10 }];
    expect(bank(axis, 1)).toEqual([{ x: 55, y: 0 }]);
    expect(bank(axis, -1)).toEqual([{ x: 45, y: 0 }]);
  });

  it("preserves point count and order", () => {
    const left = bank(RIVER_AXIS, -1);
    expect(left).toHaveLength(RIVER_AXIS.length);
    expect(left.map((p) => p.y)).toEqual(RIVER_AXIS.map((p) => p.y));
  });
});

describe("computeRiverPaths", () => {
  it("produces a closed body path", () => {
    const { body } = computeRiverPaths();
    expect(body.startsWith("M")).toBe(true);
    expect(body.endsWith("Z")).toBe(true);
  });

  it("produces four current lines with the expected stroke styling", () => {
    const { currents } = computeRiverPaths();
    expect(currents).toHaveLength(4);
    for (const current of currents) {
      expect(current.d.startsWith("M")).toBe(true);
      expect(current.strokeWidth).toBeGreaterThan(0);
      expect(current.strokeOpacity).toBeGreaterThan(0);
      expect(current.strokeOpacity).toBeLessThanOrEqual(1);
    }
  });

  it("widens toward the bottom of the page, matching the finca-to-río narrative", () => {
    const firstPoint = RIVER_AXIS[0];
    const lastPoint = RIVER_AXIS[RIVER_AXIS.length - 1];
    expect(lastPoint.w).toBeGreaterThan(firstPoint.w);
  });

  it("is deterministic for a given axis", () => {
    expect(computeRiverPaths()).toEqual(computeRiverPaths());
  });
});
