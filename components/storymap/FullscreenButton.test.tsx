import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FullscreenButton } from "./FullscreenButton";

// jsdom has no Fullscreen API; define just what the button reads.
const setSupported = (value: boolean) =>
  Object.defineProperty(document, "fullscreenEnabled", { value, configurable: true });

describe("FullscreenButton", () => {
  afterEach(() => {
    delete (document as { fullscreenEnabled?: boolean }).fullscreenEnabled;
  });

  it("is hidden when the browser has no Fullscreen API", () => {
    setSupported(false);
    render(<FullscreenButton enterLabel="Pantalla completa" exitLabel="Salir" />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("is an icon-only button named by its label, and requests fullscreen", () => {
    setSupported(true);
    const request = vi.fn().mockResolvedValue(undefined);
    document.documentElement.requestFullscreen = request;

    render(<FullscreenButton enterLabel="Pantalla completa" exitLabel="Salir" />);
    const button = screen.getByRole("button", { name: "Pantalla completa" });
    expect(button).toHaveTextContent("");
    expect(button).toHaveAttribute("title", "Pantalla completa");

    fireEvent.click(button);
    expect(request).toHaveBeenCalledOnce();
  });
});
