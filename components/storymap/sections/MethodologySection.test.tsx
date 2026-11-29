import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MethodologySection } from "./MethodologySection";
import type { MethodologySectionContent } from "@/lib/storymap/types";

const base: MethodologySectionContent = {
  type: "methodology",
  id: "metodologia",
  align: "right",
  eyebrow: "Eyebrow",
  title: "Título",
  paragraphs: ["Párrafo."],
  pullQuote: { text: "Cita", cite: "fuente" },
};

describe("MethodologySection", () => {
  it("renders the fieldwork heading, dates and extra line", () => {
    render(
      <MethodologySection
        content={{
          ...base,
          fieldwork: {
            heading: "Jornadas:",
            items: ["26 de mayo de 2025", "20 de abril de 2026"],
            extra: "Festival del Agua · San Luis",
          },
        }}
      />,
    );
    expect(screen.getByText("Jornadas:")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Festival del Agua · San Luis")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("renders the side cards when given", () => {
    render(
      <MethodologySection
        content={{ ...base, cards: [{ title: "Situada y feminista", body: "Con Haraway." }] }}
      />,
    );
    expect(screen.getByText("Situada y feminista")).toBeInTheDocument();
    expect(screen.getByText("Con Haraway.")).toBeInTheDocument();
  });

  it("omits the fieldwork block when absent", () => {
    render(<MethodologySection content={base} />);
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
