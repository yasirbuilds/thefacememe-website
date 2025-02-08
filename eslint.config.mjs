import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off", // Disable no-explicit-any
      "@typescript-eslint/no-unused-vars": "off", // Disable no-unused-vars
      "react-hooks/exhaustive-deps": "off", // Disable exhaustive-deps
      "prefer-const": "off", // Disable prefer-const
      "no-var": "off", // Disable no-var
      "no-undef": "off",
      "@typescript-eslint/no-unsafe-function-type": "off",
    },
  },
];

export default eslintConfig;
