// app.config.ts
import { defineConfig } from "@tanstack/react-start/config";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
var app_config_default = defineConfig({
  tsr: {
    appDirectory: "src",
  },
  routers: {
    client: {
      entry: "src/start.ts",
    },
    ssr: {
      entry: "src/server.ts",
    },
    api: {
      entry: "src/routes/api/enquiry.ts",
    },
  },
  vite: {
    plugins: [tsconfigPaths(), tailwindcss()],
  },
  server: {
    preset: "vercel",
  },
});
export { app_config_default as default };
