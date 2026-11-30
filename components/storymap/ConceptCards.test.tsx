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
  it("renders titled parts with their quote and paragraphs", () => {
    render(
      <ConceptCards
        cards={[
          {
            title: "Común",
            body: "Texto.",
            detail: {
              cta: "Ver",
              parts: [
                {
                  title: "Los acuerdos",
                  subtitle: "se produce",
                  quote: { text: "Cultivamos el agua.", cite: "César Daza" },
                  paragraphs: ["Dos hectáreas."],
                },
                { title: "Las fricciones", paragraphs: ["El amarillo."] },
              ],
            },
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("heading", { name: /Los acuerdos/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Las fricciones" })).toBeInTheDocument();
    expect(screen.getByText("“Cultivamos el agua.”")).toBeInTheDocument();
    expect(screen.getByText("César Daza")).toBeInTheDocument();
    expect(screen.getByText("El amarillo.")).toBeInTheDocument();
  });

  it("hides the other cards while a panel is open and brings them back on close", () => {
    render(<ConceptCards cards={cards} />);
    const button = screen.getAllByRole("button")[0];
    fireEvent.click(button);
    expect(screen.queryByText("Sin detalle")).not.toBeInTheDocument();
    expect(screen.queryByText("Plan")).not.toBeInTheDocument();
    fireEvent.click(button);
    expect(screen.getByText("Sin detalle")).toBeInTheDocument();
    expect(screen.getByText("Plan")).toBeInTheDocument();
  });

  it("only makes cards with a detail clickable", () => {
    render(<ConceptCards cards={cards} />);
    expect(screen.getAllByRole("button")).toHaveLength(2);
  });

  it("shows points and a note when given", () => {
    render(<ConceptCards cards={cards} />);
    const [techniques] = screen.getAllByRole("button");
    fireEvent.click(techniques);
    fireEvent.click(techniques);
    const plan = screen.getAllByRole("button")[1];
    fireEvent.click(plan);
    expect(screen.queryByText("Frase del panel.")).not.toBeInTheDocument();
    expect(screen.getByText("Un mapa de la finca.")).toBeInTheDocument();
    expect(screen.getByText("Memoria y deseos")).toBeInTheDocument();
    expect(screen.getByText("Nota al pie.")).toBeInTheDocument();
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

  it("closes on a click outside, but not on a click inside the panel", () => {
    render(
      <div>
        <p>Afuera</p>
        <ConceptCards cards={cards} />
      </div>,
    );
    const button = screen.getAllByRole("button")[0];
    fireEvent.click(button);
    fireEvent.click(screen.getByText("Frase del panel."));
    expect(button).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByText("Afuera"));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("renders two orders with their seam and thread, centered notes and a band of facts", () => {
    const { container } = render(
      <ConceptCards
        cards={[
          {
            title: "Choque",
            body: "Texto.",
            detail: {
              cta: "Ver el choque",
              lead: "Encuadre.",
              leadAuthors: "Autor E",
              columns: {
                seam: "broken",
                columns: [
                  { tag: "agua-recurso", items: ["Uno.", "licencia"], highlight: 1 },
                  { tag: "agua-vida", items: ["Dos."] },
                ],
              },
              notes: [
                { text: "Nota agua.", authors: "Autor A", tone: "agua" },
                { title: "Y no pesan igual", text: "Nota tierra.", tone: "tierra" },
              ],
              band: { lead: "Banda.", facts: ["licencia 2013", "otra"], highlight: 0, closing: "Cierre." },
            },
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /Choque/ }));
    for (const text of ["Encuadre.", "Autor E", "agua-recurso", "agua-vida", "Nota agua.", "Autor A", "Y no pesan igual", "Banda.", "Cierre."])
      expect(screen.getByText(text)).toBeInTheDocument();
    expect(container.querySelector("[data-seam]")).toHaveAttribute("data-seam", "broken");
    const thread = [...container.querySelectorAll("[data-thread]")].map((el) => el.textContent);
    expect(thread).toEqual(["licencia", "licencia 2013"]);
  });
});
