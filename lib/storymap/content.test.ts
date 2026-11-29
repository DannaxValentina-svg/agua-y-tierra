import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getNavigationMapContent, getStorymapContent } from "./content";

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
        "roadmap",
        "methodology",
        "photo-steps",
        "plate",
        "concepts",
        "two-maps",
        "clash",
        "closing",
        "thanks",
      ])
    );
  });

  it("points every image at a file that exists in public/ with positive dimensions", () => {
    const publicDir = path.join(process.cwd(), "public");

    const images: { src: string; width: number; height: number }[] = [];
    for (const section of content.sections) {
      if (section.type === "context") {
        images.push(...section.maps);
      }
      if (section.type === "plate" && section.image) images.push(section.image);
      if (section.type === "concepts") {
        for (const card of section.cards) {
          for (const photo of card.detail?.photos ?? []) if (photo.image) images.push(photo.image);
          for (const group of card.detail?.groups ?? [])
            for (const photo of group.photos) if (photo.image) images.push(photo.image);
        }
      }
      if (section.type === "photo-steps") {
        for (const photo of section.photos) if (photo.image) images.push(photo.image);
      }
    }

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

  it("gives each two-maps section two columns with items", () => {
    for (const section of content.sections) {
      if (section.type !== "two-maps") continue;
      expect(section.columns).toHaveLength(2);
      for (const column of section.columns) expect(column.items.length).toBeGreaterThan(0);
    }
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
