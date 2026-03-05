import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

export default {
  input: "src/smc-widget.ts",
  output: {
    file: "dist/smc-widget.js",
    format: "iife",
    name: "SMCWidget",
    sourcemap: true,
  },
  // CRITICAL: Do NOT bundle the Desktop SDK.
  // It must be accessed via window.Desktop at runtime inside the WxCC desktop.
  external: ["@wxcc-desktop/sdk"],
  plugins: [
    resolve(),
    typescript({
      tsconfig: "./tsconfig.json",
    }),
    terser({
      format: {
        comments: false,
      },
    }),
  ],
};
