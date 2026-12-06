import type { GalleryId } from "./portfolioCollections";
import type { Project } from "./types";

/** Categories whose work is viewed in their own Google Drive collection instead of on the site. */
const collectionOnlyGalleries: GalleryId[] = ["video-editing", "ai-video", "photography"];

/** True when a gallery's work lives entirely in its Drive collection: no filters, no embedded media. */
export function isCollectionOnly(id: string): boolean {
  return collectionOnlyGalleries.some((galleryId) => galleryId === id);
}

export function projectsForGallery(id: string, projects: Project[]): Project[] {
  return projects.filter((project) => project.category === id && (
    id !== "video-editing" || (project.projectType === "video" && project.subcategory === "Edited Videos")
  ));
}

export function canShowComparison(project: Project): boolean {
  return project.category !== "video-editing" && Boolean(project.before && project.after);
}