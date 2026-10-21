import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getStorymapContent } from "./content";

describe("getStorymapContent", () => {
  const content = getStorymapContent();

  it("exposes page metadata", () => {
    expect(content.meta.title).toBeTruthy();
    expect(content.meta.description).toBeTruthy();
    expect(content.meta.endNote).toBeTruthy();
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
        "question",
        "context",
        "roadmap",
        "methodology",
        "cluster",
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
      if (section.type === "cluster" && section.stamps) {
        images.push(...section.stamps);
      }
    }

    expect(images.length).toBeGreaterThan(0);
    for (const image of images) {
      expect(existsSync(path.join(publicDir, image.src))).toBe(true);
      expect(image.width).toBeGreaterThan(0);
      expect(image.height).toBeGreaterThan(0);
    }
  });

  it("gives each cluster section at least one card", () => {
    for (const section of content.sections) {
      if (section.type === "cluster") {
        expect(section.cards.length).toBeGreaterThan(0);
      }
    }
  });
});
