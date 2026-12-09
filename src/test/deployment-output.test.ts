// @vitest-environment node
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("Published browser asset output", () => {
  it.each([
    ["production", "dist", "dist/client"],
    ["cloudflare", "dist/cloudflare", "dist/cloudflare/client"],
  ])("keeps %s browser assets in the hosting client directory", (mode, dir, publicDir) => {
    const source = readFileSync("vite.config.ts", "utf8");
    expect(source).toContain('preset: "cloudflare-module"');
    expect(source).toContain('dir: mode === "cloudflare" ? "dist/cloudflare" : "dist"');
    expect(source).toContain('publicDir: mode === "cloudflare" ? "dist/cloudflare/client" : "dist/client"');
    expect(publicDir).toBe(`${dir}/client`);
  });
});