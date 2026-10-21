import type { StorymapContent } from "./types";
import rawContent from "@/content/storymap.json";

export function getStorymapContent(): StorymapContent {
  return rawContent as StorymapContent;
}
