import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [preact()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    cors: true
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: {
        home: resolve("src/pages/home.jsx"),
        users: resolve("src/pages/users.jsx"),
        userEdit: resolve("src/pages/user-edit.jsx"),
        styles: resolve("src/styles.css")
      },
      output: {
        entryFileNames: "assets/[name].js",
        chunkFileNames: "assets/chunks/[name].js",
        assetFileNames: ({ name }) => {
          if (name === "styles.css") {
            return "assets/styles.css";
          }

          return "assets/[name][extname]";
        }
      }
    }
  }
});
