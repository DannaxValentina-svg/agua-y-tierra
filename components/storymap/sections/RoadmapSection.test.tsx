import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { RoadmapSection } from "./RoadmapSection";

beforeAll(() => {
  // jsdom implements neither the modal dialog API nor ResizeObserver.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const base = {
  type: "roadmap" as const,
  id: "mapa",
  tag: "Hoja de ruta",
  title: "El mapa conceptual",
  body: "Texto",
};

describe("RoadmapSection", () => {
  it("renders a plain card when there is no navigation map", () => {
    render(<RoadmapSection content={base} />);
    expect(screen.getByRole("heading", { name: "El mapa conceptual" })).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("opens the navigation map, rendered from JSON, in a dialog", () => {
    const { container } = render(
      <RoadmapSection
        content={{ ...base, navigationMap: { title: "Mapa de navegación", cta: "Abrir el mapa" } }}
      />
    );
    const dialog = container.querySelector("dialog")!;
    expect(dialog.hasAttribute("open")).toBe(false);
    // No iframe: the map is part of this page.
    expect(container.querySelector("iframe")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Abrir el mapa/ }));
    expect(dialog.hasAttribute("open")).toBe(true);
    const map = within(dialog);
    expect(map.getByText("MAPA DE NAVEGACIÓN")).toBeTruthy();
    expect(map.getByText("Producción del espacio")).toBeTruthy();
    expect(map.getByText("Cuenca")).toBeTruthy();

    fireEvent.click(map.getByRole("button", { name: "Cerrar" }));
    expect(dialog.hasAttribute("open")).toBe(false);
  });
});
