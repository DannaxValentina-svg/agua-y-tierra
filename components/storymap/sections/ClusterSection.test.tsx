import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { ClusterSectionContent } from "@/lib/storymap/types";
import { ClusterSection } from "./ClusterSection";

const baseContent: ClusterSectionContent = {
  type: "cluster",
  id: "afloramiento",
  eyebrow: "Afloramiento · la finca",
  title: "El cuerpo lee el agua",
  paragraphs: ["En la finca, el campesinado hace la primera lectura."],
  cards: [
    { title: "Soberanía diagnóstica", body: "Leer el suelo y el agua con el cuerpo." },
    { title: "El Plan de Finca", body: "Mapear la permanencia." },
  ],
};

describe("ClusterSection", () => {
  it("renders the heading, paragraphs, and every card", () => {
    render(<ClusterSection content={baseContent} />);
    expect(screen.getByRole("heading", { name: baseContent.title })).toBeInTheDocument();
    for (const card of baseContent.cards) {
      expect(screen.getByText(card.title)).toBeInTheDocument();
    }
  });

  it("renders a photo placeholder when no stamps are given", () => {
    render(<ClusterSection content={{ ...baseContent, photoPlaceholder: "tu foto — el río" }} />);
    expect(screen.getByText("tu foto — el río")).toBeInTheDocument();
  });

  it("renders a timeline when provided", () => {
    render(<ClusterSection content={{ ...baseContent, timeline: ["1996 · primera solicitud"] }} />);
    expect(screen.getByText("1996 · primera solicitud")).toBeInTheDocument();
  });

  it("renders a pull quote with its citation when provided", () => {
    render(
      <ClusterSection
        content={{
          ...baseContent,
          pullQuote: { text: "No nace, el agua aflora.", cite: "Santiago Gómez" },
        }}
      />
    );
    expect(screen.getByText("No nace, el agua aflora.")).toBeInTheDocument();
    expect(screen.getByText("Santiago Gómez")).toBeInTheDocument();
  });
});
