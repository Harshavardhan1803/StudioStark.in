import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "@/data/imageAssetManifest.json";
import { imageAssets } from "@/data/imageAssets";
import { graphicDesign } from "@/data/graphicDesign";
import { marketingProjects } from "@/data/marketingProjects";
import { siteConfig } from "@/data/siteConfig";

const urls = new Set(manifest.map((asset) => asset.url));

describe("Portable original images", () => {
  it("restores the exact uploaded About portrait at a host-independent path", () => {
    expect(siteConfig.portrait).toBe("/media/portraits/studio_stark_about_portrait.jpg");
    expect(siteConfig.portrait).toBe(imageAssets.studio_stark_about_portrait);
  });

  it.each(manifest)("includes the original bytes for $url", (asset) => {
    const bytes = readFileSync(resolve(process.cwd(), "public", asset.url.slice(1)));
    const pointer = JSON.parse(readFileSync(resolve(process.cwd(), asset.pointer), "utf8")) as { size: number };
    expect(bytes.length).toBe(pointer.size);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(asset.sha256);
  });

  it("restores all four existing design projects and their thirteen original visuals", () => {
    expect(graphicDesign.map((project) => project.id)).toEqual([
      "nexora-brand-identity", "eclat-product-packaging", "dream-bigger-social-media", "typeverse-poster-design",
    ]);
    const galleryImages = graphicDesign.flatMap((project) => project.showcase?.gallery.map((image) => image.src) ?? []);
    expect(galleryImages).toHaveLength(13);
    for (const url of galleryImages) expect(urls.has(url)).toBe(true);
    for (const project of graphicDesign) expect(urls.has(project.thumbnail ?? "")).toBe(true);
  });

  it("restores each of the six original marketing creatives used by cards and dialogs", () => {
    expect(marketingProjects).toHaveLength(6);
    expect(new Set(marketingProjects.map((project) => project.thumbnail)).size).toBe(6);
    for (const project of marketingProjects) {
      expect(urls.has(project.thumbnail ?? "")).toBe(true);
      expect(urls.has(project.media ?? project.thumbnail ?? "")).toBe(true);
    }
  });
});