import { aiProjects } from "./aiProjects";
import { graphicDesign } from "./graphicDesign";
import { marketingProjects } from "./marketingProjects";
import { originalProjects } from "./originalProjects";
import { photography } from "./photography";
import type { GalleryId } from "./portfolioCollections";
import { projectsForGallery } from "./projectRules";
import type { Project } from "./types";

export interface Gallery {
  id: GalleryId;
  letter: string;
  title: string;
  blurb: string;
  subcategories: string[];
  projects: Project[];
}

export const galleries: Gallery[] = [
  {
    id: "video-editing",
    letter: "A",
    title: "Original Video Editing",
    blurb: "Completed video edits, crafted through storytelling, sound and colour.",
    subcategories: ["Edited Videos"],
    projects: projectsForGallery("video-editing", originalProjects),
  },
  {
    id: "ai-video",
    letter: "B",
    title: "AI Video Creations",
    blurb: "Films, animations and ads generated with AI and finished in the edit.",
    subcategories: ["AI Cinematic Films", "AI Animations", "AI Advertisements", "AI Storytelling", "AI Experimental Videos"],
    projects: projectsForGallery("ai-video", aiProjects),
  },
  {
    id: "photography",
    letter: "C",
    title: "Photography & Colour Grading",
    blurb: "Original frames, cinematic grades, manipulation and retouching.",
    subcategories: ["Original Photography", "Edited Photography", "Cinematic Colour Grading", "Photo Manipulation", "Retouching"],
    projects: projectsForGallery("photography", photography),
  },
  {
    id: "design",
    letter: "D",
    title: "Graphic & Product Design",
    blurb: "Posters, identities, mockups and AI-assisted product concepts.",
    subcategories: ["Poster Design", "Brand Identity", "Product Mockups", "Packaging Concepts", "Advertising Graphics", "Social Media Designs", "AI-Assisted Product Concepts"],
    projects: projectsForGallery("design", graphicDesign),
  },
  {
    id: "marketing",
    letter: "E",
    title: "Content Creation & Digital Marketing",
    blurb: "Campaigns, reels and creatives built to move a brand forward.",
    subcategories: ["Social Media Campaigns", "Content Creation", "Reels & Short-Form", "Marketing Creatives", "Brand Promotions", "Campaign Concepts"],
    projects: projectsForGallery("marketing", marketingProjects),
  },
];
