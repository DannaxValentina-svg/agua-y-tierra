import type { NavigationMapContent, StorymapContent } from "./types";
import rawContent from "@/content/storymap.json";
import rawNavigationMap from "@/content/mapa-navegacion.json";

export function getStorymapContent(): StorymapContent {
  return rawContent as StorymapContent;
}

export function getNavigationMapContent(): NavigationMapContent {
  return rawNavigationMap as NavigationMapContent;
}
