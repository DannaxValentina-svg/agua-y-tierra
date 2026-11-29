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

/** Extra content a concept card reveals when clicked. */
export interface ConceptDetail {
  /** Label of the card's open button, e.g. "Ver las tecnologías del cuidado". */
  cta: string;
  /** Phrase heading the panel. */
  lead?: string;
  /** Short titled points (title — body), shown side by side. */
  points?: CardItem[];
  /** Taped photos under the points, peeled with the "tirita" gesture. */
  photos?: TapedPhoto[];
  /** A highlighted quote. */
  quote?: string;
  /** Short untitled statements, shown as a grid with a side rule. */
  items?: string[];
  /** Titled parts shown side by side (e.g. the agreements / the frictions). */
  parts?: DetailPart[];
  /** Groups of techniques, each with its photos. */
  groups?: TechniqueGroup[];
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
  /** Optional second line under the lead. */
  leadNote?: string;
  cards: ConceptCard[];
}

/** One of the two orders in a two-maps section: a title and its items. */
export interface MapColumn {
  /** Short tag over the title, e.g. "agua-recurso". */
  tag?: string;
  title: string;
  /** Shown in italics at the foot of the column. */
  authors?: string;
  /** Each item supports the inline `**bold**`/`*italic*` markup. */
  items: string[];
}

/**
 * Two orders facing each other across the river: a header, two columns
 * (left and right of the river, which runs between them) and an optional
 * closing line with its source.
 */
export interface TwoMapsSectionContent {
  type: "two-maps";
  id: string;
  eyebrow: string;
  title: string;
  columns: [MapColumn, MapColumn];
  closing?: string;
  closingCite?: string;
}

/** One side of a clash: what the river is for one world. */
export interface ClashWorld {
  /** Short tag over the text, e.g. "agua-recurso". */
  tag?: string;
  text: string;
}

/** A statement with an optional heading and the authors it leans on. */
export interface ClashNote {
  title?: string;
  text: string;
  authors?: string;
}

/**
 * Two worlds of water split by an open fault, where the background river
 * shows through. Under them, an optional synthesis line, an optional note
 * on their unequal weight and an optional band of facts.
 */
export interface ClashSectionContent {
  type: "clash";
  id: string;
  eyebrow: string;
  title: string;
  /** Shown in italics under the title, e.g. whose idea it names. */
  titleAuthors?: string;
  /** Left world first; the first is styled as tierra, the second as agua. */
  worlds: [ClashWorld, ClashWorld];
  synthesis?: ClashNote;
  weight?: ClashNote;
  band?: {
    lead: string;
    facts: string[];
    closing?: string;
  };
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
  | ObjectivesSectionContent
  | ContextSectionContent
  | RoadmapSectionContent
  | MethodologySectionContent
  | PhotoStepsSectionContent
  | PlateSectionContent
  | ConceptsSectionContent
  | TwoMapsSectionContent
  | ClashSectionContent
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
