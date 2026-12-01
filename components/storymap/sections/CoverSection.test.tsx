import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { CoverSectionContent } from "@/lib/storymap/types";
import { CoverSection } from "./CoverSection";

const content: CoverSectionContent = {
  type: "cover",
  id: "portada",
  eyebrow: "Maestría en Estudios Socioespaciales",
  title: "El agua como articuladora socioespacial",
  subtitle: "Una experiencia desde la Escuela Agroecológica.",
  byline: { name: "Danna Valentina Castiblanco Castellanos", role: "Directora: Denisse Roca-Servat" },
  scrollCue: "baja por el río",
};

describe("CoverSection", () => {
  it("renders the title as the page's single h1", () => {
    render(<CoverSection content={content} />);
    expect(screen.getByRole("heading", { level: 1, name: content.title })).toBeInTheDocument();
  });

  it("renders the byline name and the scroll cue", () => {
    render(<CoverSection content={content} />);
    expect(screen.getByText(content.byline.name)).toBeInTheDocument();
    expect(screen.getByText("baja por el río")).toBeInTheDocument();
  });

  it("leaves the scroll cue without words when the content has none", () => {
    render(<CoverSection content={{ ...content, scrollCue: undefined }} />);
    expect(screen.queryByText("baja por el río")).not.toBeInTheDocument();
  });

  it("shows the institutional logo only when the content has one", () => {
    const { rerender } = render(<CoverSection content={content} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    rerender(
      <CoverSection
        content={{
          ...content,
          logo: { src: "/images/storymap/logo-udea-iner.png", alt: "Universidad de Antioquia", width: 1245, height: 394 },
        }}
      />,
    );
    expect(screen.getByRole("img", { name: "Universidad de Antioquia" })).toBeInTheDocument();
  });
});
