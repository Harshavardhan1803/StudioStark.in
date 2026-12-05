import type { Project } from "./types";

export function projectsForGallery(id: string, projects: Project[]): Project[] {
  return projects.filter((project) => project.category === id && (
    id !== "video-editing" || (project.projectType === "video" && project.subcategory === "Edited Videos")
  ));
}

export function canShowComparison(project: Project): boolean {
  return project.category !== "video-editing" && Boolean(project.before && project.after);
}