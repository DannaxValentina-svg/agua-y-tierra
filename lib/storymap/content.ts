import type { NavigationMapContent, StorymapContent } from "./types";
import rawContent from "@/content/storymap.json";
import rawNavigationMap from "@/content/mapa-navegacion.json";

export function getStorymapContent(): StorymapContent {
  return rawContent as StorymapContent;
}

export interface StorymapImage {
  src: string;
  width: number;
  height: number;
}

/**
 * Every image the storymap content points at (maps, stamps, taped photos,
 * plates, figures…), found by walking the JSON for `src` + `width` +
 * `height`, so new image slots are covered without listing them here.
 */
export function collectImages(content: StorymapContent): StorymapImage[] {
  const images: StorymapImage[] = [];
  const walk = (value: unknown) => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object") {
      const record = value as Record<string, unknown>;
      if (
        typeof record.src === "string" &&
        typeof record.width === "number" &&
        typeof record.height === "number"
      ) {
        images.push({ src: record.src, width: record.width, height: record.height });
      }
      Object.values(record).forEach(walk);
    }
  };
  walk(content.sections);
  return images;
}

export function getNavigationMapContent(): NavigationMapContent {
  return rawNavigationMap as NavigationMapContent;
}
