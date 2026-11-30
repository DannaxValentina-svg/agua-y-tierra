import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { FigureDialog } from "./FigureDialog";

beforeAll(() => {
  // jsdom does not implement the modal dialog API.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});

const content = {
  cta: "Ver la línea",
  title: "La licencia, en el tiempo",
  placeholder: "Imagen por incluir",
  caption: "Lectura.",
};

describe("FigureDialog", () => {
  it("opens from the link and closes with the X or a click on the backdrop", () => {
    const { container } = render(<FigureDialog content={content} />);
    const dialog = container.querySelector("dialog")!;
    expect(dialog.hasAttribute("open")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: /Ver la línea/ }));
    expect(dialog.hasAttribute("open")).toBe(true);
    expect(screen.getByText("Imagen por incluir")).toBeInTheDocument();
    expect(screen.getByText("Lectura.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Cerrar", hidden: true }));
    expect(dialog.hasAttribute("open")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: /Ver la línea/ }));
    fireEvent.click(dialog);
    expect(dialog.hasAttribute("open")).toBe(false);
  });

  it("does not close when the click lands inside the paper", () => {
    const { container } = render(<FigureDialog content={content} />);
    const dialog = container.querySelector("dialog")!;
    fireEvent.click(screen.getByRole("button", { name: /Ver la línea/ }));
    fireEvent.click(screen.getByText("Lectura."));
    expect(dialog.hasAttribute("open")).toBe(true);
  });
});
