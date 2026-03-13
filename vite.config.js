import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [preact()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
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
