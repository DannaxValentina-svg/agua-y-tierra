import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StringFigureSection } from "./StringFigureSection";

describe("StringFigureSection", () => {
  it("renders the figure text with its author, the thread, the farewell and the photo", () => {
    render(
      <StringFigureSection
        content={{
          type: "string-figure",
          id: "cierre",
          eyebrow: "Desembocadura",
          figure: { text: "El juego.", authors: "Donna Haraway" },
          thread: "El hilo.",
          farewell: "Suelto la mano.",
          photo: { caption: "Las manos" },
        }}
      />,
    );
    for (const text of ["El juego.", "Donna Haraway", "El hilo.", "Suelto la mano.", "Las manos"])
      expect(screen.getByText(text)).toBeInTheDocument();
  });
});
