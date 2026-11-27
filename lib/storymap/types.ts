export interface MapFigure {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface StampFigure {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface PullQuote {
  text: string;
  cite: string;
}

export interface CardItem {
  title: string;
  body: string;
}

export interface CoverSectionContent {
  type: "cover";
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  byline: {
    name: string;
    role: string;
  };
  scrollCue: string;
}

/** A standalone card holding a single phrase, e.g. right after the cover. */
export interface EpigraphSectionContent {
  type: "epigraph";
  id: string;
  text: string;
  /** Optional attribution shown under the phrase. */
  cite?: string;
}

export interface QuestionSectionContent {
  type: "question";
  id: string;
  align: "right";
  eyebrow: string;
  question: string;
  objectives: string[];
}

export interface ContextSectionContent {
  type: "context";
  id: string;
  eyebrow: string;
  title: string;
  items: CardItem[];
  maps: MapFigure[];
}

/** A button on a roadmap card that opens the navigation map in a dialog. */
export interface NavigationMapLink {
  /** Dialog heading. */
  title: string;
  /** Label for the button that opens the dialog. */
  cta: string;
}

export interface RoadmapSectionContent {
  type: "roadmap";
  id: string;
  tag: string;
  title: string;
  body: string;
  navigationMap?: NavigationMapLink;
}

export interface MethodologySectionContent {
  type: "methodology";
  id: string;
  align: "right";
  eyebrow: string;
  title: string;
  paragraphs: string[];
  pullQuote: PullQuote;
}

export interface ClusterSectionContent {
  type: "cluster";
  id: string;
  align?: "right";
  eyebrow: string;
  title: string;
  paragraphs: string[];
  pullQuote?: PullQuote;
  timeline?: string[];
  stamps?: StampFigure[];
  photoPlaceholder?: string;
  cards: CardItem[];
}

export interface ClosingSectionContent {
  type: "closing";
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  findings: string[];
  closingParagraph: string;
  pullQuote: PullQuote;
  photoPlaceholder: string;
}

export interface ThanksSectionContent {
  type: "thanks";
  id: string;
  title: string;
  subtitle: string;
}

export type StorymapSection =
  | CoverSectionContent
  | EpigraphSectionContent
  | QuestionSectionContent
  | ContextSectionContent
  | RoadmapSectionContent
  | MethodologySectionContent
  | ClusterSectionContent
  | ClosingSectionContent
  | ThanksSectionContent;

export interface StorymapMeta {
  title: string;
  description: string;
  endNote: string;
}

export interface StorymapContent {
  meta: StorymapMeta;
  sections: StorymapSection[];
}

/* ---- Mapa de navegación (content/mapa-navegacion.json) ----
 * Positions are in stage pixels: the map is laid out on a fixed
 * stage (width × height) and scaled as a whole to fit the screen.
 * Field kinds: s = socioespacial, o = onto-epistemológico, e = ecología política.
 */
export type NavigationMapField = "s" | "o" | "e";

export interface NavigationMapCard {
  kind: NavigationMapField;
  title: string;
  authors: string;
  /** Where the concept meets the fieldwork (chapter reference). */
  link: string;
}

export interface NavigationMapContent {
  title: string;
  subtitle: string;
  stage: { width: number; height: number };
  background: { src: string; width: number; height: number };
  fields: { kind: NavigationMapField; label: string; left: number; top: number }[];
  axisTitle: { text: string; top: number };
  axes: { name: string; chapter: string; summary: string; top: number }[];
  spine: { top: number; height: number; drops: number[] };
  cells: { left: number; top: number; width: number; cards: NavigationMapCard[] }[];
  hub: { top: number; title: string; body: string };
  synthesis: { top: number; title: string; subtitle: string; body: string };
  strip: {
    top: number;
    method: string;
    scale: string;
    disagreement: string;
    bridgesTitle: string;
    bridges: string[];
    legend: { kind: NavigationMapField; label: string }[];
    legendNote: string;
  };
}
