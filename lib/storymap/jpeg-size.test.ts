import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { readJpegSize } from "./jpeg-size";
import { getStorymapContent } from "./content";

describe("readJpegSize", () => {
  it("throws on a non-JPEG buffer", () => {
    expect(() => readJpegSize(Buffer.from("not a jpeg"))).toThrow();
  });
});

describe("storymap image dimensions", () => {
  // Regression test: components pass each image's declared width/height to
  // next/image for its intrinsic aspect ratio. If the JSON drifts from the
  // real file, the image renders stretched. See FigureMap / FigureStamp.
  it("declares the same width/height as the actual file on disk", () => {
    const content = getStorymapContent();
    const publicDir = path.join(process.cwd(), "public");

    const images: { src: string; width: number; height: number }[] = [];
    for (const section of content.sections) {
      if (section.type === "context") images.push(...section.maps);
      if (section.type === "cluster" && section.stamps) images.push(...section.stamps);
    }

    expect(images.length).toBeGreaterThan(0);
    for (const image of images) {
      const buffer = readFileSync(path.join(publicDir, image.src));
      const actual = readJpegSize(buffer);
      expect({ width: actual.width, height: actual.height }).toEqual({
        width: image.width,
        height: image.height,
      });
    }
  });
});
