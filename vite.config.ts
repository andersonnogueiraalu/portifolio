/// <reference types="vitest" />
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/portifolio/",
  plugins: [react() as never],
  test: {
    environment: "jsdom",
    setupFiles: "./tests/setup.ts",
  },
});
