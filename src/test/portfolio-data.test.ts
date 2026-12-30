import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { leadProjects, smallerProjects } from "@/data/projects";
import { photos, site } from "@/data/site";

const all = [...leadProjects, ...smallerProjects];

describe("Portfolio content", () => {
  it("leads with NOMI, Crypto-Vault and Glimpse", () => {
    expect(leadProjects.map((p) => p.name)).toEqual(["NOMI", "Crypto-Vault", "Glimpse"]);
    expect(smallerProjects.map((p) => p.name)).toEqual([
      "Aminat Studio",
      "Velocity Garage",
      "BookDiverse",
    ]);
  });

  it("gives every project its own live link, code link and screenshot", () => {
    for (const key of ["liveUrl", "codeUrl", "image"] as const) {
      expect(new Set(all.map((p) => p[key])).size).toBe(all.length);
    }
    for (const { image } of all) {
      for (const width of [640, 1080, 1600]) {
        expect(existsSync(`public/images/${image}-${width}.avif`)).toBe(true);
        expect(existsSync(`public/images/${image}-${width}.webp`)).toBe(true);
      }
    }
  });

  it("has every photo file, with alt text and a caption", () => {
    for (const { name, alt, caption, widths } of Object.values(photos)) {
      expect(alt && caption).toBeTruthy();
      for (const width of widths) {
        expect(existsSync(`public/images/${name}-${width}.avif`)).toBe(true);
        expect(existsSync(`public/images/${name}-${width}.webp`)).toBe(true);
      }
    }
  });

  it("keeps important limits visible", () => {
    const vault = leadProjects.find((p) => p.slug === "crypto-vault");
    expect(vault?.limits?.join(" ")).toContain("not been independently audited");
    expect(smallerProjects.at(-1)?.built[0]?.text).toContain("no backend");
  });

  it("lists every page in the sitemap, with a social preview for each", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const paths = ["/", ...leadProjects.map((p) => `/work/${p.slug}`)];
    expect(sitemap.match(/<loc>/g)).toHaveLength(paths.length);
    for (const path of paths) expect(sitemap).toContain(`<loc>${site.url}${path}</loc>`);
    expect(existsSync("public/og/home.jpg")).toBe(true);
    for (const { slug } of leadProjects) {
      expect(existsSync(`public/og/${slug}.png`)).toBe(true);
    }
  });
});
