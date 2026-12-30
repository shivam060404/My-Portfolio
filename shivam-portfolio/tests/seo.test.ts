import { it, expect, vi, afterEach } from "vitest";
afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});
it("uses the configured origin with a mock production environment", async () => {
  vi.stubEnv("SITE_ORIGIN", "https://portfolio.example");
  vi.stubEnv("VERCEL_ENV", "production");
  const { routes, meta, live } = await import("../src/lib/seo");
  const sitemap = (await import("../src/app/sitemap")).default();
  expect(live).toBe(true);
  expect(sitemap.map((u) => u.url)).toEqual(
    routes.map((path) => meta(path, "a", "b").alternates?.canonical),
  );
  expect(routes).not.toContain("/writing");
});
it("rejects an invalid origin", async () => {
  vi.stubEnv("SITE_ORIGIN", "https://portfolio.example/path");
  await expect(import("../src/lib/seo")).rejects.toThrow();
});
