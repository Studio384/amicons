import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  outDir: "dist",
  // Browser library: don't derive the target from the Node version in `engines`
  platform: "neutral",
  target: "es2021",
  // Keep index.js and index.d.ts, which `exports` in package.json points to
  fixedExtension: false,
  dts: true,
  sourcemap: true,
  clean: true,
});
