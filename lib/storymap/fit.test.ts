import { describe, expect, it } from "vitest";
import { fitScale } from "./fit";

describe("fitScale", () => {
  it("leaves a card that fits at its own size", () => {
    expect(fitScale(500, 800)).toBe(1);
    expect(fitScale(800, 800)).toBe(1);
  });

  it("shrinks a taller card to the room it has", () => {
    expect(fitScale(1000, 800)).toBeCloseTo(0.8);
  });

  it("does nothing before anything has been measured", () => {
    expect(fitScale(0, 800)).toBe(1);
    expect(fitScale(1000, 0)).toBe(1);
  });
});
