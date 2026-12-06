import { describe, expect, it } from "vitest";
import { galleries } from "@/data/portfolio";
import { collectionUrl, portfolioCollections, type CollectionConfig, type GalleryId } from "@/data/portfolioCollections";
import { canShowComparison, isCollectionOnly, projectsForGallery } from "@/data/projectRules";
import type { Project } from "@/data/types";

const ids: GalleryId[] = ["video-editing", "ai-video", "photography", "design", "marketing"];
const videoEditingFolder = "https://drive.google.com/drive/folders/1LrCsUclDXWCj3dFzjcyTFkKDC-4MRXNd?usp=sharing";
const aiVideoFolder = "https://drive.google.com/drive/folders/18mU3B0AFh1gXyxhChGPH5o4v88dfs6kb?usp=sharing";
const photographyFolder = "https://drive.google.com/drive/folders/1OuZuSd2o9D9sXNYu2qEUvfIYEpUb9T5l?usp=sharing";
const configuredIds: GalleryId[] = ["video-editing", "ai-video", "photography"];
const project: Project = {
  id: "test-edit", title: "Test edit", category: "video-editing", subcategory: "Edited Videos",
  projectType: "video", description: "", tools: [], before: "/before.jpg", after: "/after.jpg",
};
const configured = (): CollectionConfig => Object.fromEntries(ids.map((id) => [id, {
  action: portfolioCollections[id].action, folderUrl: `https://drive.google.com/drive/folders/test-${id}`,
}])) as CollectionConfig;

describe("Independent portfolio collections", () => {
  it("keeps exactly five separate categories", () => {
    expect(galleries.map((gallery) => gallery.id)).toEqual(ids);
    expect(Object.keys(portfolioCollections)).toEqual(ids);
  });
  it("opens the edited videos collection in its own Drive folder", () => {
    expect(portfolioCollections["video-editing"].folderUrl).toBe(videoEditingFolder);
    expect(collectionUrl("video-editing")).toBe(videoEditingFolder);
  });
  it("opens the AI creations collection in its own Drive folder", () => {
    expect(portfolioCollections["ai-video"].folderUrl).toBe(aiVideoFolder);
    expect(collectionUrl("ai-video")).toBe(aiVideoFolder);
  });
  it("opens the photography & colour grading collection in its own Drive folder", () => {
    expect(portfolioCollections.photography.folderUrl).toBe(photographyFolder);
    expect(collectionUrl("photography")).toBe(photographyFolder);
  });
  it.each(ids.filter((id) => !configuredIds.includes(id)))("leaves %s inactive until its own folder link is provided", (id) => {
    expect(portfolioCollections[id].folderUrl).toBeNull();
    expect(collectionUrl(id)).toBeNull();
  });
  it("sends Drive-only categories to Drive, keeping the rest on the site", () => {
    expect(ids.filter((id) => isCollectionOnly(id))).toEqual(configuredIds);
    expect(ids.filter((id) => !isCollectionOnly(id))).toEqual(["design", "marketing"]);
  });
  it.each(ids)("resolves only %s's own collection", (id) => {
    expect(collectionUrl(id, configured())).toBe(`https://drive.google.com/drive/folders/test-${id}`);
    expect(projectsForGallery(id, ids.map((category) => ({ ...project, id: category, category }))).map((p) => p.category)).toEqual([id]);
  });
  it("shows completed edited videos only, not raw, AI videos or photography", () => {
    const entries: Project[] = [project, { ...project, id: "raw", subcategory: "Raw Footage" },
      { ...project, id: "ai", category: "ai-video" }, { ...project, id: "photo", projectType: "image" }];
    expect(projectsForGallery("video-editing", entries).map((p) => p.id)).toEqual(["test-edit"]);
    expect(galleries.find((g) => g.id === "video-editing")?.subcategories).toEqual(["Edited Videos"]);
  });
  it("disables comparisons for original edits while retaining photography comparisons", () => {
    expect(canShowComparison(project)).toBe(false);
    expect(canShowComparison({ ...project, category: "photography" })).toBe(true);
  });
  it.each(["#", "https://example.com/folder", "javascript:alert(1)", "https://drive.google.com/file/d/test/view"])("rejects invalid destination %s", (value) => {
    const config = configured();
    config["ai-video"].folderUrl = value;
    expect(collectionUrl("ai-video", config)).toBeNull();
  });
  it("rejects reused folders even with different sharing parameters", () => {
    const config = configured();
    config["ai-video"].folderUrl = `${config["video-editing"].folderUrl}?usp=sharing`;
    expect(collectionUrl("video-editing", config)).toBeNull();
    expect(collectionUrl("ai-video", config)).toBeNull();
  });
});

describe("Content Creation & Digital Marketing", () => {
  it("contains exactly six fictional projects with no Drive link", () => {
    const g = galleries.find((x) => x.id === "marketing");
    expect(g?.projects).toHaveLength(6);
    expect(collectionUrl("marketing")).toBeNull();
  });
});
