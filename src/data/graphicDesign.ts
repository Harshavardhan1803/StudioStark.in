import type { Project } from "./types";
import cover from "../../public/media/graphic-design/nexora_logo_cover.jpg.asset.json";
import stationery from "../../public/media/graphic-design/nexora_stationery.jpg.asset.json";
import packaging from "../../public/media/graphic-design/nexora_packaging.jpg.asset.json";

/**
 * Graphic & Product Design. subcategory: "Branding" | "Poster Design" | "Product Mockups" |
 * "Packaging Concepts" | "Advertising Graphics" | "Social Media Designs" | "AI-Assisted Product Concepts".
 */
export const graphicDesign: Project[] = [
  {
    id: "nexora-brand-identity",
    title: "Luxury Brand Identity",
    category: "design",
    subcategory: "Branding",
    projectType: "image",
    description: "A complete visual identity exploring modern luxury through distinctive branding, refined typography and sophisticated design.",
    thumbnail: cover.url,
    tools: [],
    details: { Brand: "NEXORA", Industry: "Premium modern lifestyle", Type: "Concept project" },
    showcase: {
      note: "A fictional AI-created branding concept for the Studio Stark portfolio — not a client project.",
      tagline: "Dream Bigger.",
      personality: ["Elegant", "Confident", "Minimal", "Sophisticated"],
      palette: [
        { name: "Obsidian Black", hex: "#141210", ink: "#E9D9B4" },
        { name: "Champagne Gold", hex: "#C9A66B", ink: "#141210" },
        { name: "Warm Ivory", hex: "#F3EBDD", ink: "#141210" },
      ],
      typography: [
        { role: "Display", family: "High-contrast serif, wide-spaced capitals", sample: "NEXORA", style: "serif" },
        { role: "Supporting", family: "Clean geometric sans", sample: "Dream Bigger.", style: "sans" },
      ],
      gallery: [
        { src: cover.url, alt: "NEXORA gold monogram and wordmark on black paper", caption: "Logo — monogram, wordmark and tagline" },
        { src: stationery.url, alt: "NEXORA black business cards, ivory letterhead and sealed envelope", caption: "Stationery — cards, letterhead and envelope" },
        { src: packaging.url, alt: "NEXORA black gift box, shopping bag and fragrance bottle", caption: "Packaging concepts — box, bag and bottle" },
      ],
    },
  },
];
