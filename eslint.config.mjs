import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

const removedLibraries = [
  {
    group: ["@mui/*", "@emotion/*"],
    message: "Removed from the project. Use the components in @/common/ui and Tailwind classes.",
  },
  { group: ["@iconify/*"], message: "Removed from the project. Use react-icons." },
];

// A later block replaces this rule instead of extending it, so every block needs the full list.
const forbidImports = (...patterns) => ({
  "no-restricted-imports": ["error", { patterns: [...removedLibraries, ...patterns] }],
});

const noApp = {
  group: ["@/app/*", "**/../app/**"],
  message: "app/ composes features. Nothing below it may import from it.",
};

export default defineConfig([
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  ...nextVitals,
  ...nextTypescript,

  // Feature-Driven Architecture: app -> features -> common, never the other way.
  {
    files: ["src/common/**/*.{ts,tsx}"],
    rules: forbidImports(noApp, {
      group: ["@/features/*", "**/features/*"],
      message: "common/ must not depend on a feature.",
    }),
  },
  {
    files: ["src/features/**/*.{ts,tsx}"],
    rules: forbidImports(noApp, {
      group: ["@/features/*", "../../*"],
      message: "Features must not import each other. Share code through common/, use relative paths inside a feature.",
    }),
  },
  {
    files: ["src/app/**/*.{ts,tsx}"],
    rules: forbidImports({
      group: ["@/features/*/*", "**/../features/**"],
      message: "Import a feature only through its index.ts.",
    }),
  },
]);
