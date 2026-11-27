import type { StorymapContent, StorymapSection } from "@/lib/storymap/types";
import { RiverBackground } from "./RiverBackground";
import { CoverSection } from "./sections/CoverSection";
import { EpigraphSection } from "./sections/EpigraphSection";
import { QuestionSection } from "./sections/QuestionSection";
import { ContextSection } from "./sections/ContextSection";
import { RoadmapSection } from "./sections/RoadmapSection";
import { MethodologySection } from "./sections/MethodologySection";
import { ClusterSection } from "./sections/ClusterSection";
import { ClosingSection } from "./sections/ClosingSection";
import { ThanksSection } from "./sections/ThanksSection";

function renderSection(section: StorymapSection) {
  switch (section.type) {
    case "cover":
      return <CoverSection content={section} />;
    case "epigraph":
      return <EpigraphSection content={section} />;
    case "question":
      return <QuestionSection content={section} />;
    case "context":
      return <ContextSection content={section} />;
    case "roadmap":
      return <RoadmapSection content={section} />;
    case "methodology":
      return <MethodologySection content={section} />;
    case "cluster":
      return <ClusterSection content={section} />;
    case "closing":
      return <ClosingSection content={section} />;
    case "thanks":
      return <ThanksSection content={section} />;
  }
}

export function StoryMap({ content }: { content: StorymapContent }) {
  return (
    <div className="relative mx-auto max-w-[1100px] px-[max(16px,env(safe-area-inset-left,0px))] sm:px-[max(16px,env(safe-area-inset-right,0px))]">
      <RiverBackground />
      {content.sections.map((section) => (
        <div key={section.id}>{renderSection(section)}</div>
      ))}
      <p className="relative z-[1] py-[2vh] pb-[9vh] text-center text-[0.8rem] text-muted">
        {content.meta.endNote}
      </p>
    </div>
  );
}
