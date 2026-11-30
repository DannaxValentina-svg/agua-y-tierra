import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ConceptsSection } from "./ConceptsSection";

describe("ConceptsSection", () => {
  it("renders the title, lead and every card, with authors only when given", () => {
    render(
      <ConceptsSection
        content={{
          type: "concepts",
          id: "finca",
          eyebrow: "Afloramiento · la finca",
          title: "El cuerpo conoce y ordena el agua",
          lead: "Encuadre.",
          cards: [
            { title: "Uno", body: "Cuerpo uno.", authors: "Autora Uno" },
            { title: "Dos", body: "Cuerpo dos." },
          ],
        }}
      />,
    );
    expect(screen.getByRole("heading", { name: "El cuerpo conoce y ordena el agua" })).toBeInTheDocument();
    expect(screen.getByText("Encuadre.")).toBeInTheDocument();
    expect(screen.getByText("Uno")).toBeInTheDocument();
    expect(screen.getByText("Dos")).toBeInTheDocument();
    expect(screen.getByText("Autora Uno")).toBeInTheDocument();
    expect(screen.getAllByText(/^Autora/)).toHaveLength(1);
  });

  it("shows a definition lead, the lens and the hinge when given", () => {
    render(
      <ConceptsSection
        content={{
          type: "concepts",
          id: "c",
          eyebrow: "Cuenca",
          title: "La configuración",
          lead: "Definición.",
          leadAsDefinition: true,
          cards: [1, 2, 3, 4].map((n) => ({ title: `C${n}`, body: `B${n}` })),
          lens: { text: "Lente.", authors: "Autora L" },
          hinge: "Bisagra.",
        }}
      />,
    );
    for (const text of ["Definición.", "C4", "Lente.", "Autora L", "Bisagra."])
      expect(screen.getByText(text)).toBeInTheDocument();
  });
});
