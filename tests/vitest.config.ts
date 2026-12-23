import path from "node:path";
import { defineConfig } from "vitest/config";
import { shareTheMachine } from "./shareTheMachine";

const rootDir = path.resolve(__dirname, "..");

/**
 * Pare 3D is English only. Tests that also read another language's sentences get the English ones in their place, so
 * what else they check still runs.
 */
const otherLanguagesAsEnglish = {
  name: "other-languages-as-english",
  enforce: "pre" as const,
  resolveId(id: string) {
    const code = /(?:^@\/lib|apps\/web\/src\/lib)\/messages\.([a-z]{2}(?:-[a-z]{2})?)$/.exec(id)?.[1];
    return code && code !== "en" ? `\0messages.${code}` : null;
  },
  load(id: string) {
    const code = /^\0messages\.(.+)$/.exec(id)?.[1];
    return code ? `export { MESSAGES_EN as MESSAGES_${code.toUpperCase().replace("-", "_")} } from "@/lib/messages.en";` : null;
  },
};

export default defineConfig({
  root: rootDir,
  plugins: [otherLanguagesAsEnglish],
  resolve: {
    alias: {
      "@": path.resolve(rootDir, "apps/web/src"),
    },
  },
  // The web tsconfig keeps JSX for Next ("preserve"); tests that render a
  // component need it compiled.
  oxc: {
    jsx: { runtime: "automatic" },
  },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    setupFiles: ["tests/openCards.setup.ts"],
    maxWorkers: shareTheMachine(),
    // GitHub's runners are slower: a test of 4 seconds here ran past vitest's 5 there.
    testTimeout: process.env.CI ? 20_000 : 5_000,
  },
});
