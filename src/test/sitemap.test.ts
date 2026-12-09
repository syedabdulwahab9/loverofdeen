import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SITE_URL, absoluteUrl } from "@/lib/site";

const publicPages = ["/", "/about", "/mission", "/programs", "/activities", "/team", "/gallery", "/news", "/contact", "/donate"];

describe("sitemap.xml", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  it("lists every public page at the site's own address", () => {
    expect(locs.sort()).toEqual(publicPages.map(absoluteUrl).sort());
  });

  it("leaves out the admin and sign-in pages", () => {
    expect(locs.some((l) => /admin|auth/.test(l ?? ""))).toBe(false);
  });

  it("is announced in robots.txt", () => {
    expect(readFileSync("public/robots.txt", "utf8")).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
