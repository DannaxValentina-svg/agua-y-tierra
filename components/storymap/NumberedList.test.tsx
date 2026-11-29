import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NumberedList } from "./NumberedList";

describe("NumberedList", () => {
  it("numbers items starting at 1, in order", () => {
    render(<NumberedList items={["primero", "segundo", "tercero"]} />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveTextContent("1");
    expect(items[0]).toHaveTextContent("primero");
    expect(items[2]).toHaveTextContent("3");
    expect(items[2]).toHaveTextContent("tercero");
  });

  it("renders emphasis markup inside each item", () => {
    render(<NumberedList items={["comprender la **finca** y su cuidado"]} />);
    expect(screen.getByText("finca").tagName).toBe("STRONG");
  });

  it("shows unnumbered drops instead of numbers with marker=\"drop\"", () => {
    const { container } = render(<NumberedList items={["primero", "segundo"]} marker="drop" />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent(/^primero$/);
    expect(container.querySelectorAll('[data-marker="drop"]')).toHaveLength(2);
  });
});
