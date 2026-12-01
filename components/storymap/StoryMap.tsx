import type { StorymapContent, StorymapSection } from "@/lib/storymap/types";
import { RiverBackground } from "./RiverBackground";
import { FullscreenButton } from "./FullscreenButton";
import { CardPager } from "./CardPager";
import { CoverSection } from "./sections/CoverSection";
import { EpigraphSection } from "./sections/EpigraphSection";
import { QuestionSection } from "./sections/QuestionSection";
import { ObjectivesSection } from "./sections/ObjectivesSection";
import { ContextSection } from "./sections/ContextSection";
import { ProblemSection } from "./sections/ProblemSection";
import { RoadmapSection } from "./sections/RoadmapSection";
import { MethodologySection } from "./sections/MethodologySection";
import { PhotoStepsSection } from "./sections/PhotoStepsSection";
import { PlateSection } from "./sections/PlateSection";
import { ConceptsSection } from "./sections/ConceptsSection";
import { ClaimSection } from "./sections/ClaimSection";
import { StringFigureSection } from "./sections/StringFigureSection";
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
    case "objectives":
      return <ObjectivesSection content={section} />;
    case "context":
      return <ContextSection content={section} />;
    case "problem":
      return <ProblemSection content={section} />;
    case "roadmap":
      return <RoadmapSection content={section} />;
    case "methodology":
      return <MethodologySection content={section} />;
    case "photo-steps":
      return <PhotoStepsSection content={section} />;
    case "plate":
      return <PlateSection content={section} />;
    case "concepts":
      return <ConceptsSection content={section} />;
    case "claim":
      return <ClaimSection content={section} />;
    case "string-figure":
      return <StringFigureSection content={section} />;
    case "cluster":
      return <ClusterSection content={section} />;
    case "closing":
      return <ClosingSection content={section} />;
    case "thanks":
      return <ThanksSection content={section} />;
  }
}

export function StoryMap({ content }: { content: StorymapContent }) {
  const cover = content.sections.find((section) => section.type === "cover");
  const fullscreen = cover?.type === "cover" ? cover.fullscreen : undefined;

  return (
    <>
      <CardPager />
      {fullscreen && (
        // Outside the centered column on purpose: with no positioned
        // ancestor it sits in the page's top-right corner and scrolls away
        // with the cover.
        <FullscreenButton
          enterLabel={fullscreen.enter}
          exitLabel={fullscreen.exit}
          className="absolute top-3 right-3 z-10"
        />
      )}
      <div className="relative mx-auto max-w-[1100px] px-[max(16px,env(safe-area-inset-left,0px))] sm:px-[max(16px,env(safe-area-inset-right,0px))]">
        <RiverBackground />
        {content.sections.map((section) => (
          // Each section is a snap point one screen tall; snap-always stops
          // a fast scroll at every card instead of skipping past it.
          <div key={section.id} data-card className="snap-start snap-always">
            {renderSection(section)}
          </div>
        ))}
        {content.meta.endNote && (
          <p className="relative z-[1] snap-end py-[2vh] pb-[9vh] text-center text-[0.8rem] text-muted">
            {content.meta.endNote}
          </p>
        )}
      </div>
    </>
  );
}
