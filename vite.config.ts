import { voidReact } from "@void/react/plugin";
import { voidPlugin } from "void";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [voidPlugin(), voidReact()],
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    printWidth: 100,
    ignorePatterns: ["dist/**", ".void/**", "public/**", "pnpm-lock.yaml"],
  },
  lint: {
    plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "promise", "node"],
    categories: {
      correctness: "error",
      suspicious: "warn",
      perf: "warn",
    },
    env: {
      browser: true,
      node: true,
    },
    ignorePatterns: ["dist/**", ".void/**", "node_modules/**"],
    rules: {
      "import/no-unassigned-import": "off",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
});
