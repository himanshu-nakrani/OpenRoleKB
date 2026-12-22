import { afterEach, describe, expect, it, vi } from "vitest";

import sitemap from "../sitemap";

describe("sitemap", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns only the static pages when DATABASE_URL is unset", async () => {
    // Preview deployments (e.g. Dependabot branches) have no DATABASE_URL;
    // prerendering /sitemap.xml must not throw there.
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://openroledb.vercel.app");

    const entries = await sitemap();

    expect(entries.map((entry) => entry.url)).toEqual([
      "https://openroledb.vercel.app",
      "https://openroledb.vercel.app/about",
      "https://openroledb.vercel.app/privacy",
      "https://openroledb.vercel.app/terms",
    ]);
  });
});
