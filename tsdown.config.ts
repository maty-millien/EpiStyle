import { defineConfig } from "tsdown"

export default defineConfig({
  entry: "src/extension.ts",
  format: "cjs",
  outDir: "out",
  platform: "node",
  sourcemap: true,
  deps: { neverBundle: ["vscode"], onlyBundle: ["ignore", "smol-toml"] }
})
