#!/usr/bin/env node

/**
 * Attempts to require a package, module, or basically anything that can be required by {@link import("node:require")}
 */

/**
 * @typedef {Array<{files: string | string[],excludeFiles?: string | string[],options?: import('prettier').Options}>} PrettierOverrides
 */

/**
 *
 * @type {PrettierOverrides}
 */
const overrides = [
  {
    files: [".firebaserc"],
    options: {
      trailingComma: "none",
      parser: "json-stringify"
    }
  },
  {
    files: ["*.json"],
    options: {
      trailingComma: "none",
      parser: "json-stringify"
    }
  },
  {
    files: [
      "tsconfig.json",
      "tsconfig.*.json",
      "jsconfig.json",
      "devcontainer.json",
      ".devcontainer.json",
      "angular.json",
      "workspace.json",
      ".vscode/settings.json",
      ".vscode/launch.json",
      ".vscode/extensions.json"
    ],
    options: {
      trailingComma: "none",
      parser: "jsonc"
    }
  }
]

/**
 * @typedef {import('prettier').Config} PrettierOptions
 */

/**
 * Contains possible prettier configs
 * @type {import('prettier').Config}
 */
const prettierConfig = {
  arrowParens: "always",
  bracketSameLine: false,
  bracketSpacing: true,
  jsxSingleQuote: false,
  printWidth: 120,
  proseWrap: "always",
  quoteProps: "consistent",
  overrides,
  // parser: "json5",
  semi: false,
  singleAttributePerLine: true,
  singleQuote: false,
  tabWidth: 2,
  trailingComma: "none",
  useTabs: false,
  vueIndentScriptAndStyle: false
}

module.exports = prettierConfig
