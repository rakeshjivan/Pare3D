import path from "node:path";
import { defineConfig } from "vitest/config";
import { otherLanguagesAsEnglish } from "./otherLanguages";
import { shareTheMachine } from "./shareTheMachine";

const rootDir = path.resolve(__dirname, "..");

export default defineConfig({
  root: rootDir,
  plugins: [otherLanguagesAsEnglish],
  resolve: {
    alias: {
      "@": path.resolve(rootDir, "apps/web/src"),
    },
  },
  // As in the unit config: an e2e test that renders a panel needs its JSX compiled.
  oxc: {
    jsx: { runtime: "automatic" },
  },
  test: {
    environment: "node",
    include: ["tests/e2e/**/*.e2e.ts"],
    testTimeout: 120000,
    hookTimeout: 120000,
    setupFiles: ["tests/openCards.setup.ts"],
    maxWorkers: shareTheMachine(),
  },
});
