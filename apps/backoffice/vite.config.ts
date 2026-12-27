import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const PORT = 3000;

export default defineConfig({
  plugins: [
    tanstackRouter({ autoCodeSplitting: true, target: "react" }),
    react(),
    tailwindcss(),
  ],
  preview: { port: PORT, strictPort: true },
  resolve: { tsconfigPaths: true },
  server: { port: PORT, strictPort: true },
});
