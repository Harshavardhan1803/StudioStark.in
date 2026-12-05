import type { Project } from "./types";

/**
 * Edited Videos — finished editing projects.
 * Completed edits only. Raw footage and comparison sliders are not shown here.
 * Example:
 * {
 *   id: "edit-travel-film",
 *   title: "Travel Film",
 *   category: "video-editing",
 *   subcategory: "Edited Videos",
 *   projectType: "video",
 *   description: "Edit, sound design and colour grade.",
 *   thumbnail: "/media/original-work/travel-thumb.jpg",
 *   media: "/media/original-work/travel-film.mp4",
 *   tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
 *   details: { Duration: "2:30", Format: "16:9 4K" },
 * },
 */
export const originalProjects: Project[] = [];
