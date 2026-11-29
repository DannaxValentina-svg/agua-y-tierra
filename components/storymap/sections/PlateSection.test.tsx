import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PlateSection } from "./PlateSection";

describe("PlateSection", () => {
  it("shows the placeholder label when there is no image", () => {
    render(<PlateSection content={{ type: "plate", id: "lamina", placeholder: "lámina por incluir" }} />);
    expect(screen.getByText("lámina por incluir")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("shows the image and caption once set", () => {
    render(
      <PlateSection
        content={{
          type: "plate",
          id: "lamina",
          placeholder: "lámina por incluir",
          image: { src: "/images/storymap/foto-suelo-maiz-aca.jpg", alt: "Lámina", width: 10, height: 10 },
          caption: "Pie de la lámina",
        }}
      />,
    );
    expect(screen.getByAltText("Lámina")).toBeInTheDocument();
    expect(screen.getByText("Pie de la lámina")).toBeInTheDocument();
    expect(screen.queryByText("lámina por incluir")).not.toBeInTheDocument();
  });
});
