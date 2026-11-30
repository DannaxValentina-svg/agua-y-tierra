import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { collectImages, getNavigationMapContent, getStorymapContent } from "./content";

describe("getStorymapContent", () => {
  const content = getStorymapContent();

  it("exposes page metadata", () => {
    expect(content.meta.title).toBeTruthy();
    expect(content.meta.description).toBeTruthy();
  });

  it("gives every section a unique id", () => {
    const ids = content.sections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has at least one section of each structural kind the renderer supports", () => {
    const types = new Set(content.sections.map((section) => section.type));
    expect(types).toEqual(
      new Set([
        "cover",
        "epigraph",
        "question",
        "objectives",
        "context",
        "problem",
        "roadmap",
        "methodology",
        "photo-steps",
        "plate",
        "concepts",
        "claim",
        "string-figure",
        "closing",
        "thanks",
      ])
    );
  });

  it("points every image at a file that exists in public/ with positive dimensions", () => {
    const publicDir = path.join(process.cwd(), "public");

    const images = collectImages(content);

    expect(images.length).toBeGreaterThan(0);
    for (const image of images) {
      expect(existsSync(path.join(publicDir, image.src))).toBe(true);
      expect(image.width).toBeGreaterThan(0);
      expect(image.height).toBeGreaterThan(0);
    }
  });

  it("gives the navigation map a background that exists and cards in every field", () => {
    const map = getNavigationMapContent();
    expect(existsSync(path.join(process.cwd(), "public", map.background.src))).toBe(true);
    expect(map.background.width).toBe(map.stage.width);
    expect(map.background.height).toBe(map.stage.height);

    const kinds = new Set(map.cells.flatMap((cell) => cell.cards.map((card) => card.kind)));
    expect(kinds).toEqual(new Set(map.fields.map((field) => field.kind)));
  });

  it("gives every table row as many cells as the table has columns", () => {
    for (const section of content.sections) {
      if (section.type !== "methodology" || !section.table) continue;
      for (const row of section.table.rows) {
        expect(row).toHaveLength(section.table.columns.length);
      }
    }
  });
});
