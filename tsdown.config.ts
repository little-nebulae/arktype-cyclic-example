import { defineConfig } from "tsdown";

export default defineConfig({
  // Build options
  platform: "neutral",
  exports: true,
  // TypeScript options
  dts: false,
  tsconfig: "./tsconfig.build.json",
  // Lint options
  publint: true,
  attw: true,
  // Callback options
  onSuccess: "pnpm run build:dts",
});
