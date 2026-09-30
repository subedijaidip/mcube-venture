import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import viteTsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    viteTsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    // Order matters: Start → Nitro → React
    tanstackStart(),
    nitro({
      preset: "cloudflare-pages",
      cloudflare: {
        // Cloudflare caps _routes.json at 100 rules, so exclude static folders wholesale.
        pages: { routes: { exclude: ["/assets/*", "/brand/*"] } },
      },
    }),
    viteReact(),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/lucide-react")) return "lucide";
          return undefined;
        },
      },
    },
  },
});
