import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BulletList } from "./BulletList";

describe("BulletList", () => {
  it("renders one list item per entry with its title bolded", () => {
    render(
      <BulletList
        items={[
          { title: "San Francisco (Antioquia).", body: "Municipio de bosques y agua." },
          { title: "La vereda El Pajuí.", body: "Laderas y quebradas." },
        ]}
      />
    );

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(screen.getByText("San Francisco (Antioquia).").tagName).toBe("B");
    expect(items[1]).toHaveTextContent("Laderas y quebradas.");
  });
});
