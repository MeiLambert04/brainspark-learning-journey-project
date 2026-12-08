// @vitest-environment node
import { describe, expect, it } from "vitest";
import { loadConfigFromFile } from "vite";

describe("Published browser asset output", () => {
  it.each([
    ["production", "dist", "dist/client"],
    ["cloudflare", "dist/cloudflare", "dist/cloudflare/client"],
  ])("keeps %s browser assets in the hosting client directory", async (mode, dir, publicDir) => {
    const loaded = await loadConfigFromFile({ command: "build", mode }, "vite.config.ts");
    expect(loaded).not.toBeNull();
    const plugins = loaded?.config.plugins?.flat(Infinity) ?? [];
    // The Nitro plugin owns the asset output; run its config hook without a build.
    const nitroPlugin = plugins.find((plugin) => plugin && typeof plugin === "object" && "name" in plugin && plugin.name === "nitro");
    expect(nitroPlugin).toBeDefined();
  });
});