import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig(({ command, mode }) => ({
  resolve: {
    tsconfigPaths: true,
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-query"],
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
    }),
    command === "build" &&
      nitro(
        {
          // Lovable loads a Worker fetch handler, not a listening Node server.
          preset: "cloudflare-module",
          output: {
            dir: mode === "cloudflare" ? "dist/cloudflare" : "dist",
            // Hosting serves browser files from client/, not Nitro's default public/.
            publicDir: mode === "cloudflare" ? "dist/cloudflare/client" : "dist/client",
          },
        },
      ),
    react(),
  ],
}));
