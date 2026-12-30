import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Public sharing: allow tunnel / LAN hostnames (Vite rejects unknown Host by default).
  preview: { host: true, allowedHosts: true },
  server: { host: true, allowedHosts: true },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
