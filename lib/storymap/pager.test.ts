import { describe, expect, it } from "vitest";
import { nextCardTop } from "./pager";

const tops = [0, 600, 1200, 1800];

describe("nextCardTop", () => {
  it("moves exactly one card forward or back", () => {
    expect(nextCardTop(tops, 600, 1)).toBe(1200);
    expect(nextCardTop(tops, 600, -1)).toBe(0);
  });

  it("counts from the card nearest a scroll left between two", () => {
    expect(nextCardTop(tops, 650, 1)).toBe(1200);
    expect(nextCardTop(tops, 1150, -1)).toBe(600);
  });

  it("stays put past the first or last card", () => {
    expect(nextCardTop(tops, 0, -1)).toBeNull();
    expect(nextCardTop(tops, 1800, 1)).toBeNull();
    expect(nextCardTop([], 0, 1)).toBeNull();
  });
});
