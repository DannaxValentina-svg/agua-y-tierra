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
});
