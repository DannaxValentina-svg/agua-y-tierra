import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { ProblemSection } from "./ProblemSection";

beforeAll(() => {
  // jsdom does not implement the modal dialog API.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
});

const content = {
  type: "problem" as const,
  id: "problema",
  eyebrow: "El problema",
  title: "El agua en disputa",
  items: [{ body: "Primera línea." }, { body: "Segunda línea." }],
  mapTitle: "Red hídrica",
  map: { src: "/images/red.jpg", alt: "Mapa de la red", width: 1280, height: 904 },
};

describe("ProblemSection", () => {
  it("shows the lines without titles and opens the map in a modal", () => {
    const { container } = render(<ProblemSection content={content} />);
    expect(screen.getByRole("heading", { name: "El agua en disputa" })).toBeInTheDocument();
    expect(screen.getByText("Primera línea.")).toBeInTheDocument();
    expect(container.querySelectorAll("li b")).toHaveLength(0);

    fireEvent.click(screen.getByRole("button", { name: "Ver en grande: Red hídrica" }));
    expect(container.querySelector("dialog")!.hasAttribute("open")).toBe(true);
  });

  it("lays the actors side by side and closes with the research interest", () => {
    render(
      <ProblemSection
        content={{
          ...content,
          actors: {
            lead: "Varios actores:",
            items: [
              { name: "El Estado", body: "con sus planes." },
              { name: "El campesinado", body: "desde el habitar." },
            ],
          },
          closing: "Seguir esa disputa.",
        }}
      />,
    );
    expect(screen.getByText("El Estado")).toBeInTheDocument();
    expect(screen.getByText("desde el habitar.")).toBeInTheDocument();
    expect(screen.getByText("Seguir esa disputa.")).toBeInTheDocument();
  });

  it("opens another figure instead of the map when the content names one", () => {
    const { container } = render(
      <ProblemSection
        content={{
          ...content,
          mapOpens: {
            title: "Artículo 6",
            image: { src: "/images/art6.jpg", alt: "Matriz del artículo 6", width: 775, height: 685 },
          },
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Ver: Artículo 6" }));
    const dialog = container.querySelector("dialog")!;
    expect(dialog.hasAttribute("open")).toBe(true);
    expect(dialog.querySelector('img[alt="Matriz del artículo 6"]')).not.toBeNull();
  });
});
