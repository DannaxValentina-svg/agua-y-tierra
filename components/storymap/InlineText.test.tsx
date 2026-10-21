import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InlineText } from "./InlineText";

describe("InlineText", () => {
  it("renders plain text untouched", () => {
    render(<InlineText text="agua sin énfasis" />);
    expect(screen.getByText("agua sin énfasis")).toBeInTheDocument();
  });

  it("renders **bold** segments as <strong>", () => {
    render(<InlineText text="la **finca** es el primer peldaño" />);
    const strong = screen.getByText("finca");
    expect(strong.tagName).toBe("STRONG");
  });

  it("renders *italic* segments as <em>", () => {
    render(<InlineText text="una *poética de la atención*" />);
    const em = screen.getByText("poética de la atención");
    expect(em.tagName).toBe("EM");
  });

  it("handles multiple emphasis markers in one string", () => {
    render(<InlineText text="**uno** y *dos* y texto normal" />);
    expect(screen.getByText("uno").tagName).toBe("STRONG");
    expect(screen.getByText("dos").tagName).toBe("EM");
    expect(screen.getByText(/y texto normal/)).toBeInTheDocument();
  });
});
