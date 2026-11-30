import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ClaimSection } from "./ClaimSection";

describe("ClaimSection", () => {
  it("renders the title, the lead, every point and the statement", () => {
    render(
      <ClaimSection
        content={{
          type: "claim",
          id: "aporte",
          eyebrow: "Desembocadura",
          title: "Lo que esta tesis aporta",
          premise: "Premisa.",
          lead: "Una forma de ordenar donde ordenar",
          points: ["uno,", "dos,", "y tres."],
          statement: "Si esto, entonces aquello.",
        }}
      />,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Lo que esta tesis aporta" })).toBeInTheDocument();
    expect(screen.getByText("Premisa.")).toBeInTheDocument();
    expect(screen.getByText("Una forma de ordenar donde ordenar")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Si esto, entonces aquello.")).toBeInTheDocument();
  });
});
