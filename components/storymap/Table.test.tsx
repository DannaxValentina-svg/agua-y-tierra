import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Table } from "./Table";

describe("Table", () => {
  it("renders the header and every row in order", () => {
    render(
      <Table
        table={{
          columns: ["Jornada", "Fecha", "Lugar"],
          rows: [
            ["1", "26 mayo 2025", "El Algarrobo"],
            ["+", "29–30 noviembre 2025", "San Luis"],
          ],
        }}
      />
    );
    expect(screen.getAllByRole("columnheader").map((th) => th.textContent)).toEqual([
      "Jornada",
      "Fecha",
      "Lugar",
    ]);
    const rows = screen.getAllByRole("row").slice(1);
    expect(rows).toHaveLength(2);
    expect(within(rows[1]).getAllByRole("cell").map((td) => td.textContent)).toEqual([
      "+",
      "29–30 noviembre 2025",
      "San Luis",
    ]);
  });
});
