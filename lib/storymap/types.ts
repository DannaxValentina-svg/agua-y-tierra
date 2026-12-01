export interface MapFigure {
  src: string;
  alt: string;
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

/** A bulleted line, optionally led by a bold title. */
export interface BulletItem {
  title?: string;
  body: string;
}

export interface CardItem {
  title: string;
  body: string;
  /** Optional authors, shown at the foot (detail panel points). */
  authors?: string;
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
  /** Optional institutional logo shown at the top of the cover card. */
  logo?: MapFigure;
  /** Optional line above the animated cue at the foot of the cover. */
  scrollCue?: string;
  /** Labels for the optional "fullscreen" toggle on the cover. */
  fullscreen?: {
    enter: string;
    exit: string;
  };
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
}

/** The specific objectives, on their own card right after the question. */
export interface ObjectivesSectionContent {
  type: "objectives";
  id: string;
  align?: "right";
  eyebrow: string;
  items: string[];
}

/**
 * One scale of the territory's zoom and the lines that read it. With a
 * map, any photos are taped small beside the lines; without one (the
 * closest scale), the photos take the map's place, large.
 */
export type ContextStep = {
  /** Short name on the step's tab, e.g. "San Francisco". */
  label: string;
  /** Optional lines read beside the map; a map with nothing beside it spans the card. */
  items?: BulletItem[];
} & ({ map: MapFigure; photos?: TapedPhoto[] } | { photos: TapedPhoto[]; map?: never });

/**
 * The territory as a zoom that goes down: one map at a time, from the
 * widest scale to the closest, each with its own lines beside it.
 */
export interface ContextSectionContent {
  type: "context";
  id: string;
  eyebrow: string;
  title: string;
  steps: ContextStep[];
  /** Label of the button that goes one scale closer, e.g. "Acercarse". */
  zoomIn: string;
  /** Label of the button on the last scale that goes back to the first. */
  zoomOut: string;
}

/**
 * The problem statement beside a map: a few bulleted lines that name the
 * dispute, and the map that grounds it in the place.
 */
export interface ProblemSectionContent {
  type: "problem";
  id: string;
  eyebrow: string;
  title: string;
  items: BulletItem[];
  map: MapFigure;
  /** Name of the map, used as the heading of its enlarged view. */
  mapTitle: string;
  /** Optional figure a click on the map opens instead of the map itself. */
  mapOpens?: { title: string; image: MapFigure };
  /** Optional row under the map: who disputes the water, side by side. */
  actors?: {
    lead: string;
    items: { name: string; body: string }[];
  };
  /** Optional closing line across the card's foot. */
  closing?: string;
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

/** A small data table: header labels plus rows of the same length. */
export interface DataTable {
  columns: string[];
  rows: string[][];
}

/** A labelled list of dates, plus an optional extra line marked with "+". */
export interface FieldworkList {
  heading: string;
  items: string[];
  extra?: string;
}

export interface MethodologySectionContent {
  type: "methodology";
  id: string;
  align: "right";
  eyebrow: string;
  title: string;
  paragraphs: string[];
  /** Optional table shown after the paragraphs. */
  table?: DataTable;
  /** Optional list of fieldwork days shown after the paragraphs. */
  fieldwork?: FieldworkList;
  pullQuote?: PullQuote;
  /** Optional side cards, laid out like the cluster sections' cards. */
  cards?: CardItem[];
  /** Optional field photo taped beside the fieldwork days. */
  photo?: TapedPhoto;
}

/**
 * A photo "taped" to the page. Until the real file is added, leave out
 * `image` and the caption is shown on a blank placeholder.
 */
export interface TapedPhoto {
  caption: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /**
     * The part of the photo kept in the 4:3 frame, as a CSS
     * object-position (e.g. "50% 30%"). Defaults to the center.
     */
    focus?: string;
  };
}

/** Field photos taped to the page, beside a list of numbered steps. */
export interface PhotoStepsSectionContent {
  type: "photo-steps";
  id: string;
  eyebrow: string;
  title: string;
  photos: TapedPhoto[];
  /** Short heading above the steps, e.g. whose method they follow. */
  stepsHeading: string;
  /** Each step supports the inline `**bold**`/`*italic*` markup. */
  steps: string[];
  /** Optional line shown after the steps. */
  closing?: string;
}

/**
 * A single full-width plate (lámina). Until the file is added, leave out
 * `image` and a placeholder with `placeholder` as its label is shown.
 */
export interface PlateSectionContent {
  type: "plate";
  id: string;
  placeholder: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  caption?: string;
}

/** One group of techniques inside a concept card's detail panel. */
export interface TechniqueGroup {
  title: string;
  /** Short gloss after the title, e.g. "leer". */
  subtitle?: string;
  techniques: string[];
  photos: TapedPhoto[];
}

/** A titled part of a detail panel: optional quote, then paragraphs. */
export interface DetailPart {
  title: string;
  /** Short gloss after the title, e.g. "lo común se produce". */
  subtitle?: string;
  quote?: PullQuote;
  paragraphs: string[];
}

/**
 * One of two orders shown side by side in a detail panel. The first is
 * styled as tierra (agua-recurso), the second as agua (agua-vida).
 */
export interface MapColumn {
  /** Short tag over the column, e.g. "agua-recurso". */
  tag?: string;
  title?: string;
  /** Shown in italics at the foot of the column. */
  authors?: string;
  /** Index of the item that carries the station's thread, marked out. */
  highlight?: number;
  /** Each item supports the inline `**bold**`/`*italic*` markup. */
  items: string[];
}

/** Two orders side by side, joined by a seam: continuous, or broken. */
export interface MapColumns {
  seam: "solid" | "broken";
  columns: [MapColumn, MapColumn];
}

/** A centered statement with a short colored bar, a heading and authors. */
export interface DetailNote {
  title?: string;
  text: string;
  authors?: string;
  /** Color of the bar and, for "agua", of the text. */
  tone: "agua" | "tierra";
}

/**
 * A figure shown in a modal, opened from a discreet link. Until the file
 * is added, leave out `image` and `placeholder` is shown in its place.
 */
export interface FigureDialogContent {
  /** Label of the link that opens the modal. */
  cta: string;
  /** Modal heading. */
  title: string;
  placeholder: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /** Reading line under the figure. */
  caption?: string;
}

/** A boxed band of facts (chips) with a lead, a closing line and a figure. */
export interface FactBand {
  lead: string;
  /** Shown as chips under the lead; a band can also be the lead alone. */
  facts?: string[];
  /** Index of the fact that carries the station's thread, marked out. */
  highlight?: number;
  closing?: string;
  /** A link under the facts that opens a figure in a modal. */
  figure?: FigureDialogContent;
}

/** Extra content a concept card reveals when clicked, in this order. */
export interface ConceptDetail {
  /** Label of the card's open button, e.g. "Ver las tecnologías del cuidado". */
  cta: string;
  /** Phrase heading the panel. */
  lead?: string;
  /** Shown in italics under the lead. */
  leadAuthors?: string;
  /** Short titled points (title — body), shown side by side. */
  points?: CardItem[];
  /** Taped photos under the points, peeled with the "tirita" gesture. */
  photos?: TapedPhoto[];
  /** A highlighted quote. */
  quote?: string;
  /** Short untitled statements, shown as a grid with a side rule. */
  items?: string[];
  /** Two orders side by side. */
  columns?: MapColumns;
  /** Centered statements, one under the other. */
  notes?: DetailNote[];
  /** Titled parts shown side by side (e.g. the agreements / the frictions). */
  parts?: DetailPart[];
  /** Groups of techniques, each with its photos. */
  groups?: TechniqueGroup[];
  /** A boxed band of facts. */
  band?: FactBand;
  /** Closing line at the foot of the panel. */
  note?: string;
}

/** A concept card: bold title, short paragraph and optional authors. */
export interface ConceptCard {
  title: string;
  body: string;
  /** Shown in italics at the foot of the card. */
  authors?: string;
  /** If set, clicking the card opens a panel with this content. */
  detail?: ConceptDetail;
}

/**
 * A station opener: eyebrow, a wide horizontal title, a one-line framing
 * sentence and a row of equal-size concept cards.
 */
export interface ConceptsSectionContent {
  type: "concepts";
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** Show the lead as a definition: larger, in the display face and ink. */
  leadAsDefinition?: boolean;
  /** Optional second line under the lead. */
  leadNote?: string;
  cards: ConceptCard[];
  /** A short line at the foot: where the cards are read from. */
  lens?: { text: string; authors?: string };
  /** The closing line at the foot of the panel, under a rule. */
  hinge?: string;
}

/**
 * A theoretical claim on its own lámina: a lead sentence that the points
 * continue (the how), then a statement shown as the largest element (the
 * why it matters).
 */
export interface ClaimSectionContent {
  type: "claim";
  id: string;
  eyebrow: string;
  title: string;
  /** The premise the claim moves aside, shown small above it as a backdrop. */
  premise?: string;
  /** Opening of the sentence the points complete. */
  lead: string;
  points: string[];
  statement: string;
  /** Optional field photo taped beside the card, on its left. */
  photo?: TapedPhoto;
}

/**
 * The closing lámina in the author's own voice: the image of the string
 * figure game with its author, the thread that goes on, and the
 * farewell as the largest element, with an optional taped photo.
 */
export interface StringFigureSectionContent {
  type: "string-figure";
  id: string;
  eyebrow: string;
  figure: { text: string; authors?: string };
  thread: string;
  farewell: string;
  photo?: TapedPhoto;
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

/**
 * The closing reflections. Every part is optional so the closing can be
 * split across several cards (each fitting one screen): e.g. one card
 * with the findings, the next with the final paragraph, quote and photo.
 */
export interface ClosingSectionContent {
  type: "closing";
  id: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  /** Shown in two columns on wide screens. */
  findings?: string[];
  closingParagraph?: string;
  pullQuote?: PullQuote;
  photoPlaceholder?: string;
}

/**
 * The last screen: the title alone, large. With `image`, it sits over a
 * full-bleed photo instead.
 */
export interface ThanksSectionContent {
  type: "thanks";
  id: string;
  title: string;
  /** Optional line under the title. */
  subtitle?: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export type StorymapSection =
  | CoverSectionContent
  | EpigraphSectionContent
  | QuestionSectionContent
  | ObjectivesSectionContent
  | ContextSectionContent
  | ProblemSectionContent
  | RoadmapSectionContent
  | MethodologySectionContent
  | PhotoStepsSectionContent
  | PlateSectionContent
  | ConceptsSectionContent
  | ClaimSectionContent
  | StringFigureSectionContent
  | ClusterSectionContent
  | ClosingSectionContent
  | ThanksSectionContent;

/**
 * Page scroll snapping: "mandatory" always settles on a card, "proximity"
 * only when the scroll stops near one, "off" scrolls freely.
 */
export type ScrollSnapMode = "mandatory" | "proximity" | "off";

export interface StorymapMeta {
  title: string;
  description: string;
  /** Optional small line under the last section. */
  endNote?: string;
  scrollSnap?: ScrollSnapMode;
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
