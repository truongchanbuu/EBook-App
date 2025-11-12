module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
    ecmaFeatures: { jsx: true },
  },
  plugins: ["@typescript-eslint", "simple-import-sort", "import"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:import/errors",
    "plugin:import/warnings",
    "plugin:import/typescript",
    "prettier",
  ],
  rules: {
    "simple-import-sort/imports": [
      "error",
      {
        groups: [
          // side effect imports
          ["^\\u0000"],
          // builtin modules (node) first
          ["^node:?", "^(assert|buffer|fs|path|os|util|crypto)(/|$)"],
          // react / external packages
          ["^react", "^@?\\w"],
          // internal aliases (adjust pattern for your alias, e.g. @/*)
          ["^@/"],
          // parent imports
          ["^\\.\\.(?!/?$)", "^\\.\\./?$"],
          // sibling imports
          ["^\\./(?=.*/)(?!/?$)", "^\\.\\./?$", "^\\./?$"],
          // index
          ["^\\."],
        ],
      },
    ],
    "simple-import-sort/exports": "error",

    // Disable conflicting rules
    "import/order": "off",
    "sort-imports": "off",
  },
  settings: {
    "import/resolver": {
      // enable resolution with tsconfig paths
      typescript: {
        // optional: specify project if tsconfig not at root
        // project: './tsconfig.json'
      },
    },
  },
};
