import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ClashSection } from "./ClashSection";

const base = {
  type: "clash" as const,
  id: "choque",
  eyebrow: "Cuenca",
  title: "Dos mundos de agua",
  worlds: [
    { tag: "agua-recurso", text: "Mundo uno." },
    { text: "Mundo dos." },
  ] as [{ tag?: string; text: string }, { tag?: string; text: string }],
};

describe("ClashSection", () => {
  it("renders both worlds, the synthesis, the weight and the band of facts", () => {
    render(
      <ClashSection
        content={{
          ...base,
          titleAuthors: "Autor T",
          synthesis: { text: "Síntesis.", authors: "Autor S" },
          weight: { title: "Y no pesan igual", text: "Peso.", authors: "Autora P" },
          band: { lead: "Banda.", facts: ["uno", "dos"], closing: "Cierre." },
        }}
      />,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Dos mundos de agua" })).toBeInTheDocument();
    for (const text of ["Mundo uno.", "Mundo dos.", "Autor T", "agua-recurso", "Síntesis.", "Autor S", "Y no pesan igual", "Peso.", "Autora P", "Banda.", "Cierre."])
      expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("renders only the worlds when nothing else is given", () => {
    render(<ClashSection content={base} />);
    expect(screen.getByText("Mundo uno.")).toBeInTheDocument();
    expect(screen.queryByRole("figure")).not.toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
