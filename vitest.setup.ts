import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// next/font/google is a Next.js build-time transform; under Vitest each
// font loader just returns a stub. Add new fonts here when you import them.
vi.mock("next/font/google", () => {
  const loader = () => ({ className: "", variable: "", style: {} });
  return { Fraunces: loader, Hanken_Grotesk: loader, Lora: loader, Work_Sans: loader };
});

afterEach(() => {
  cleanup();
});
