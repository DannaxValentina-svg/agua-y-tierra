import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getStorymapContent } from "@/lib/storymap/content";
import { StoryMap } from "./StoryMap";

describe("StoryMap", () => {
  const content = getStorymapContent();

  it("renders exactly one h1, taken from the cover section", () => {
    render(<StoryMap content={content} />);
    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);

    const cover = content.sections.find((section) => section.type === "cover");
    expect(cover?.type).toBe("cover");
    if (cover?.type === "cover") {
      expect(headings[0]).toHaveTextContent(cover.title);
    }
  });

  it("renders every section from the content file", () => {
    render(<StoryMap content={content} />);
    for (const section of content.sections) {
      if ("title" in section && section.title) {
        expect(screen.getByText(section.title)).toBeInTheDocument();
      }
    }
  });

  it("renders the epigraph card right after the cover", () => {
    const index = content.sections.findIndex((section) => section.type === "epigraph");
    expect(content.sections[index - 1]?.type).toBe("cover");

    const epigraph = content.sections[index];
    render(<StoryMap content={content} />);
    if (epigraph.type === "epigraph") {
      expect(screen.getByText(epigraph.text).closest("blockquote")).toBeInTheDocument();
    }
  });

  it("renders the end note only when the content has one", () => {
    const { unmount } = render(
      <StoryMap content={{ ...content, meta: { ...content.meta, endNote: "Nota final" } }} />,
    );
    expect(screen.getByText("Nota final")).toBeInTheDocument();
    unmount();
    render(<StoryMap content={{ ...content, meta: { ...content.meta, endNote: undefined } }} />);
    expect(screen.queryByText("Nota final")).not.toBeInTheDocument();
  });
});
