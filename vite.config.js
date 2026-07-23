import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Disable Fast Refresh temporarily to avoid preamble detection errors in this dev environment
  plugins: [react({ fastRefresh: false })],
  server: {
    host: true,
    port: 5173,
  },
});
