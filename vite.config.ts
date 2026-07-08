import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/dcs-procedures/" : "/",
  plugins: [react()],
  build: {
    // The full procedure catalog is intentionally embedded in one bundle so the
    // site works offline as a kneeboard reference. Raise the warning ceiling to
    // match that design rather than code-splitting the catalog apart.
    chunkSizeWarningLimit: 1200,
  },
}));
