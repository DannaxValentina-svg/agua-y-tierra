import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { ContextZoom } from "./ContextZoom";

beforeAll(() => {
  // jsdom does not implement the modal dialog API.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});

// Each map shows twice: on the page and, hidden until opened, in its modal.
const shown = (alt: string) => screen.queryAllByAltText(alt).length > 0;

const map = (name: string) => ({
  src: `/images/${name}.jpg`,
  alt: `Mapa de ${name}`,
  width: 1280,
  height: 716,
});

const steps = [
  { label: "Municipio", items: [{ title: "General.", body: "El municipio." }], map: map("municipio") },
  { label: "Vereda", items: [{ title: "Vereda.", body: "La vereda." }], map: map("vereda") },
];

describe("ContextZoom", () => {
  it("shows one scale at a time, goes closer, and back to the first", () => {
    render(<ContextZoom steps={steps} zoomIn="Acercarse" zoomOut="Volver" />);
    expect(shown("Mapa de municipio")).toBe(true);
    expect(shown("Mapa de vereda")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: /Acercarse/ }));
    expect(shown("Mapa de vereda")).toBe(true);
    expect(screen.getByText("La vereda.")).toBeInTheDocument();
    expect(shown("Mapa de municipio")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: /Volver/ }));
    expect(shown("Mapa de municipio")).toBe(true);
  });

  it("jumps to a scale from its tab and marks it as current", () => {
    render(<ContextZoom steps={steps} zoomIn="Acercarse" zoomOut="Volver" />);
    const tab = screen.getByRole("button", { name: /Vereda/ });
    fireEvent.click(tab);
    expect(tab).toHaveAttribute("aria-current", "step");
    expect(shown("Mapa de vereda")).toBe(true);
  });

  it("opens the map in large in a modal, without leaving the page, and closes it with the X", () => {
    const { container } = render(<ContextZoom steps={steps} zoomIn="Acercarse" zoomOut="Volver" />);
    const dialog = container.querySelector("dialog")!;
    expect(dialog.hasAttribute("open")).toBe(false);
    expect(container.querySelector("a[target]")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Ver en grande: Municipio/ }));
    expect(dialog.hasAttribute("open")).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Cerrar", hidden: true }));
    expect(dialog.hasAttribute("open")).toBe(false);
  });

  it("shows a scale with no lines as the map alone", () => {
    render(<ContextZoom steps={[{ label: "Municipio", map: map("municipio") }]} zoomIn="Acercarse" zoomOut="Volver" />);
    expect(shown("Mapa de municipio")).toBe(true);
    // Only the tabs remain as a list: no bullet lines beside the map.
    expect(screen.queryAllByRole("list")).toHaveLength(1);
  });
});
