import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TwoMapsSection } from "./TwoMapsSection";

describe("TwoMapsSection", () => {
  it("renders the title, both columns with their items, and the closing line", () => {
    render(
      <TwoMapsSection
        content={{
          type: "two-maps",
          id: "cuenca",
          eyebrow: "Cuenca",
          title: "Dos mapas sobre el mismo río",
          columns: [
            { title: "Izquierda", authors: "Autora", items: ["Uno **a**.", "Dos."] },
            { title: "Derecha", items: ["Tres."] },
          ],
          closing: "Cierre.",
          closingCite: "Fuente",
        }}
      />,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Dos mapas sobre el mismo río" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Izquierda" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Derecha" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("a").tagName).toBe("STRONG");
    expect(screen.getByText("Autora")).toBeInTheDocument();
    expect(screen.getByText("Cierre.")).toBeInTheDocument();
    expect(screen.getByText("Fuente")).toBeInTheDocument();
  });

  it("leaves out the closing line when there is none", () => {
    render(
      <TwoMapsSection
        content={{
          type: "two-maps",
          id: "c",
          eyebrow: "E",
          title: "T",
          columns: [
            { title: "I", items: ["x"] },
            { title: "D", items: ["y"] },
          ],
        }}
      />,
    );
    expect(screen.queryByRole("figure")).not.toBeInTheDocument();
  });
});
