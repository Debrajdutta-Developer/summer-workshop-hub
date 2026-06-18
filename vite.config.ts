import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

// The Vercel deployment target is selected by Nitro via the NITRO_PRESET
// env var, which `vercel.json`'s build command sets to `vercel`.
// Locally this falls back to the default preset.
export default defineConfig({
  plugins: [tanstackStart(), react(), tailwindcss(), tsconfigPaths()],
});
