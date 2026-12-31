import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react-dom") || id.includes("node_modules/react/") || id.includes("node_modules/react-router-dom")) return "vendor";
          if (id.includes("node_modules/framer-motion")) return "animation";
          // Its own file: only the home page and sign-in use it, after they render.
          if (id.includes("node_modules/gsap")) return "gsap";
          if (id.includes("node_modules/three")) return "three";
          if (id.includes("node_modules/lucide-react")) return "ui";
          if (id.includes("node_modules/i18next")) return "i18n";
        },
      },
    },
    chunkSizeWarningLimit: 1000,
    sourcemap: false,
  },
  plugins: [
    tailwindcss(),
    react(),
  ],
});
