import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PERSONAL_DATA } from "../data/personalData";

const ROOT = join(__dirname, "..", "..");
const html = readFileSync(join(ROOT, "index.html"), "utf8");
const meta = (attr: string, key: string) => html.match(new RegExp(`<meta ${attr}="${key}" content="([^"]+)"`))?.[1];

describe("SEO", () => {
  it("has canonical, Open Graph and Twitter tags pointing to production", () => {
    expect(html).toContain('<link rel="canonical" href="https://gahasapurba.com/" />');
    expect(meta("property", "og:url")).toBe("https://gahasapurba.com/");
    expect(meta("property", "og:image")).toBe("https://gahasapurba.com/og-image.png");
    expect(meta("name", "twitter:card")).toBe("summary_large_image");
  });

  it("ships the assets the meta tags reference", () => {
    for (const f of ["og-image.png", "favicon.png", "apple-touch-icon.png", "robots.txt", "sitemap.xml", "404.html"]) {
      expect(existsSync(join(ROOT, "public", f)), f).toBe(true);
    }
    expect(readFileSync(join(ROOT, "public", "robots.txt"), "utf8")).toContain("Sitemap: https://gahasapurba.com/sitemap.xml");
  });

  it("has valid Person JSON-LD that matches the site data", () => {
    const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    expect(raw).toBeDefined();
    const ld = JSON.parse(raw!);
    expect(ld["@type"]).toBe("Person");
    expect(ld.name).toBe(PERSONAL_DATA.fullName);
    expect(ld.sameAs).toEqual(expect.arrayContaining([PERSONAL_DATA.linkedin, PERSONAL_DATA.github]));
  });

  it("serves site images as WebP", () => {
    expect(PERSONAL_DATA.avatar).toMatch(/\.webp$/);
    for (const p of PERSONAL_DATA.projects) if (p.image) expect(p.image, p.id).toMatch(/\.webp$/);
  });
});
