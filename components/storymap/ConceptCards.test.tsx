import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ConceptCards } from "./ConceptCards";
import type { ConceptCard } from "@/lib/storymap/types";

const cards: ConceptCard[] = [
  { title: "Sin detalle", body: "Texto." },
  {
    title: "Con detalle",
    body: "Texto.",
    detail: {
      cta: "Ver técnicas",
      lead: "Frase del panel.",
      groups: [
        {
          title: "Leer el suelo",
          subtitle: "leer",
          techniques: ["Cromatografía"],
          photos: [{ caption: "Foto cromatografía" }],
        },
      ],
    },
  },
  {
    title: "Plan",
    body: "Texto.",
    detail: {
      cta: "Ver el plan",
      lead: "Un mapa de la finca.",
      points: [{ title: "Memoria y deseos", body: "Tres tiempos." }],
      note: "Nota al pie.",
    },
  },
];

describe("ConceptCards", () => {
  it("only makes cards with a detail clickable", () => {
    render(<ConceptCards cards={cards} />);
    expect(screen.getAllByRole("button")).toHaveLength(2);
  });

  it("shows one panel at a time, with points and a note when given", () => {
    render(<ConceptCards cards={cards} />);
    const [techniques, plan] = screen.getAllByRole("button");
    fireEvent.click(techniques);
    fireEvent.click(plan);
    expect(screen.queryByText("Frase del panel.")).not.toBeInTheDocument();
    expect(screen.getByText("Un mapa de la finca.")).toBeInTheDocument();
    expect(screen.getByText("Memoria y deseos")).toBeInTheDocument();
    expect(screen.getByText("Nota al pie.")).toBeInTheDocument();
    expect(techniques).toHaveAttribute("aria-expanded", "false");
    expect(plan).toHaveAttribute("aria-expanded", "true");
  });

  it("opens the panel on the first click and closes it on the second", () => {
    render(<ConceptCards cards={cards} />);
    const button = screen.getAllByRole("button")[0];
    expect(screen.queryByText("Frase del panel.")).not.toBeInTheDocument();

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Frase del panel.")).toBeInTheDocument();
    expect(screen.getByText("Cromatografía")).toBeInTheDocument();
    expect(screen.getByText("Foto cromatografía")).toBeInTheDocument();

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Frase del panel.")).not.toBeInTheDocument();
  });
});
