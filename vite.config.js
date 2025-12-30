import million from "million/compiler";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    // Add the million.vite plugin first
    million.vite({
      auto: true // Enables automatic optimization of components
    }),
    react(),
  ],
});
