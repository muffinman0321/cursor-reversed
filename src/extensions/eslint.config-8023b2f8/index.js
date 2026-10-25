"use strict";

const {
  defineConfig
} = require("eslint/config");
const {
  importX
} = require("eslint-plugin-import-x");
const tseslint = require("typescript-eslint");
module.exports = defineConfig({
  files: ["**/*.ts"],
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      warnOnUnsupportedTypeScriptVersion: false
    }
  },
  plugins: {
    "import-x": importX
  },
  extends: [tseslint.configs.recommended],
  rules: {
    "@typescript-eslint/consistent-type-imports": "error",
    "@typescript-eslint/no-import-type-side-effects": "error",
    "import-x/no-duplicates": ["error", {
      "prefer-inline": true
    }]
  }
});
