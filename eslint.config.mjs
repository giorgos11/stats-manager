import js from "@eslint/js";
import typescriptParser from "@typescript-eslint/parser";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import pluginCypress from "eslint-plugin-cypress";
import { defineConfig } from "eslint/config";

export default defineConfig([
  js.configs.recommended,
  ...nextCoreWebVitals,

  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/static-components": "off",
      "react-hooks/immutability": "off",
      "react-hooks/refs": "off",
      "react-hooks/preserve-manual-memoization": "off",
      "react-hooks/set-state-in-render": "off",

      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "interface",
          format: ["PascalCase"],
          custom: {
            regex: "^I[A-Z]",
            match: true,
          },
        },
        {
          selector: "typeAlias",
          format: ["PascalCase"],
          custom: {
            regex: "^T[A-Z]",
            match: true,
          },
        },
      ],

      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/ban-ts-comment": "warn",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
        },
      ],

      "prefer-rest-params": "warn",
      "func-names": ["warn", "always"],
      "no-console": [
        "warn",
        {
          allow: ["warn", "error"],
        },
      ],

      "no-restricted-imports": [
        "warn",
        {
          patterns: ["./*", "../*"],
          paths: [
            {
              name: "react",
              importNames: ["default"],
              message:
                "Default React import is not needed in Next.js. Use named imports instead if you need specific React features.",
            },
            {
              name: "moment",
              message:
                "Please use dayjs or date-fns instead of moment. Moment.js is no longer recommended for new implementations.",
            },
            {
              name: "moment-timezone",
              message:
                "Please use dayjs with timezone plugin or date-fns-tz instead of moment-timezone. Moment.js is no longer recommended for new implementations.",
            },
          ],
        },
      ],
    },
    settings: {
      react: {
        version: "19.0",
      },
      "import/resolver": {
        alias: {
          map: [["@", "./src"]],
          extensions: [".js", ".jsx", ".ts", ".tsx"],
        },
      },
    },
  },

  {
    files: ["**/*.js", "**/*.jsx"],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: "19.0",
      },
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/naming-convention": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/static-components": "off",
      "react-hooks/immutability": "off",
      "react-hooks/refs": "off",
      "react-hooks/preserve-manual-memoization": "off",
      "react-hooks/set-state-in-render": "off",
    },
  },

  {
    files: ["cypress/**/*.{ts,tsx,js,jsx}"],
    extends: [pluginCypress.configs.globals],
  },

  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "dist/**",
      "build/**",
      "coverage/**",
      ".turbo/**",
      "public/**",
      ".bun/**",
      "**/.bun/**",
      "**/*.d.ts",
      "**/*.d.cts",
      "**/*.d.mts",
    ],
  },
]);
