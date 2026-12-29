import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import react from "@vitejs/plugin-react-swc";
import ReactCompiler from "babel-plugin-react-compiler";
import * as path from "path";
import rehypePrettyCode from "rehype-pretty-code";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig, type Plugin } from "vite";

const amiconsDist = path.resolve(__dirname, "../amicons/dist");

const localAmicons: Plugin = {
  name: "local-amicons",
  apply: "serve",
  config: () => ({
    resolve: {
      alias: [
        { find: /^@studio384\/amicons$/, replacement: path.join(amiconsDist, "index.js") },
        { find: /^@studio384\/amicons\/amicons\.css$/, replacement: path.join(amiconsDist, "amicons.css") },
      ],
      dedupe: ["react", "react-dom"],
    },
    server: { fs: { allow: [__dirname, amiconsDist] } },
  }),
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    localAmicons,
    [ReactCompiler],
    mdx({
      remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: "frontmatter" }]],
      rehypePlugins: [[rehypePrettyCode, { theme: "dark-plus" }]],
    }),
    tailwindcss(),
    react(),
    devtools(),
    visualizer({
      title: "Package size",
      filename: "stats.html",
      template: "treemap",
      gzipSize: true,
      brotliSize: true,
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  base: "/amicons/",
  envPrefix: "AMICONS_",
});
