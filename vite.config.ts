import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const env = loadEnv("", process.cwd()) as ImportMetaEnv;

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
    }),
    viteReact(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    proxy: {
      "/api/search/movie": {
        target: `https://api.themoviedb.org/3`,
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(/^\/api/, "").concat(
            `&${new URLSearchParams({
              include_adult: "false",
              language: "ko-KR",
            })}`,
          ),
        secure: true,
        headers: {
          Authorization: `Bearer ${env.VITE_THE_MOVIE_API_KEY}`,
          accept: "application/json",
        },
      },
    },
  },
});
