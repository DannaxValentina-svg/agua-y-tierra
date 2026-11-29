import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PhotoStepsSection } from "./PhotoStepsSection";
import type { PhotoStepsSectionContent } from "@/lib/storymap/types";

const content: PhotoStepsSectionContent = {
  type: "photo-steps",
  id: "sistematizacion",
  eyebrow: "Sistematización",
  title: "Volver sobre lo vivido",
  photos: [
    { caption: "Sin foto aún" },
    {
      caption: "Con foto",
      image: { src: "/images/storymap/foto-suelo-maiz-aca.jpg", alt: "Suelo", width: 10, height: 10 },
    },
  ],
  stepsHeading: "Según Jara:",
  steps: ["**Uno.** primero", "**Dos.** segundo"],
};

describe("PhotoStepsSection", () => {
  it("renders a placeholder for photos without an image and an img for the rest", () => {
    const { container } = render(<PhotoStepsSection content={content} />);
    expect(container.querySelectorAll("[data-placeholder]")).toHaveLength(1);
    expect(screen.getByAltText("Suelo")).toBeInTheDocument();
    expect(screen.getByText("Sin foto aún")).toBeInTheDocument();
  });

  it("renders the numbered steps with bold titles", () => {
    render(<PhotoStepsSection content={content} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Uno.").tagName).toBe("STRONG");
  });
});
