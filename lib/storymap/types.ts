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

export interface RoadmapSectionContent {
  type: "roadmap";
  id: string;
  tag: string;
  title: string;
  body: string;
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
