import type { Project } from "./types";
import { imageAssets } from "./imageAssets";

/**
 * Graphic & Product Design. subcategory: "Branding" | "Packaging Design" | "Social Media Design" |
 * "Creative Typography" | "Product Mockups" | "Advertising Graphics" | "AI-Assisted Product Concepts".
 */
export const graphicDesign: Project[] = [
  {
    id: "nexora-brand-identity",
    title: "Luxury Brand Identity",
    category: "design",
    subcategory: "Branding",
    projectType: "image",
    description: "A complete visual identity exploring modern luxury through distinctive branding, refined typography and sophisticated design.",
    thumbnail: imageAssets.nexora_logo_cover,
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
        { src: imageAssets.nexora_logo_cover, alt: "NEXORA gold monogram and wordmark on black paper", caption: "Logo — monogram, wordmark and tagline" },
        { src: imageAssets.nexora_stationery, alt: "NEXORA black business cards, ivory letterhead and sealed envelope", caption: "Stationery — cards, letterhead and envelope" },
        { src: imageAssets.nexora_packaging, alt: "NEXORA black gift box, shopping bag and fragrance bottle", caption: "Packaging concepts — box, bag and bottle" },
      ],
    },
  },
  {
    id: "eclat-product-packaging",
    title: "Luxury Product Packaging",
    category: "design",
    subcategory: "Packaging Design",
    projectType: "image",
    description: "A premium fragrance packaging concept combining refined typography, sophisticated materials and elegant visual presentation.",
    thumbnail: imageAssets.eclat_cover,
    tools: [],
    details: { Brand: "ÉCLAT", Product: "Eau de parfum", Type: "Concept project" },
    showcase: {
      note: "A fictional AI-created concept for the Studio Stark portfolio — not a client project.",
      personality: ["Refined", "Sensual", "Timeless"],
      palette: [
        { name: "Deep Black", hex: "#111010", ink: "#D9BF8C" },
        { name: "Champagne Gold", hex: "#CDAE78", ink: "#111010" },
        { name: "Warm Beige", hex: "#E6D7C0", ink: "#111010" },
      ],
      typography: [
        { role: "Wordmark", family: "Thin high-contrast serif, open tracking", sample: "ÉCLAT", style: "serif" },
        { role: "Product details", family: "Small-caps sans for labels and volume", sample: "Eau de Parfum · 50 ml", style: "sans" },
      ],
      gallery: [
        { src: imageAssets.eclat_cover, alt: "ÉCLAT perfume bottle beside its black and beige box", caption: "Product mockup — bottle and box" },
        { src: imageAssets.eclat_bottle, alt: "Sculpted ÉCLAT glass bottle with gold cap", caption: "Bottle design — sculpted glass and gold cap with logo placement" },
        { src: imageAssets.eclat_box, alt: "Open ÉCLAT box with dieline and gold foil swatch", caption: "Packaging box — rigid box, dieline and foil finish" },
      ],
    },
  },
  {
    id: "dream-bigger-social-media",
    title: "Social Media Graphics",
    category: "design",
    subcategory: "Social Media Design",
    projectType: "image",
    description: "A creative social media campaign exploring motivational storytelling through bold typography, engaging compositions and modern visual design.",
    thumbnail: imageAssets.dream_cover,
    tools: [],
    details: { Campaign: "DREAM BIGGER", Formats: "Instagram posts & stories", Type: "Concept project" },
    showcase: {
      note: "A fictional AI-created concept for the Studio Stark portfolio — not a client project.",
      tagline: "Dream Bigger.",
      personality: ["Bold", "Uplifting", "Energetic"],
      palette: [
        { name: "Dusk Purple", hex: "#5B2A86", ink: "#FFE3C7" },
        { name: "Sunset Orange", hex: "#F2793A", ink: "#2A1240" },
        { name: "Warm Peach", hex: "#FCC29A", ink: "#2A1240" },
      ],
      typography: [
        { role: "Headline", family: "Heavy condensed sans, all caps", sample: "DREAM BIGGER", style: "sans" },
        { role: "Supporting", family: "Elegant serif for short captions", sample: "Start today.", style: "serif" },
      ],
      gallery: [
        { src: imageAssets.dream_cover, alt: "Three DREAM BIGGER Instagram posts with sunset landscapes", caption: "Instagram posts — sunset series" },
        { src: imageAssets.dream_story, alt: "Three Instagram stories reading Dream Bigger, Start Today, Keep Going", caption: "Instagram stories — Dream Bigger, Start Today, Keep Going" },
        { src: imageAssets.dream_identity, alt: "DREAM BIGGER campaign identity board with templates, colours and type", caption: "Campaign identity — templates, colour and type system" },
      ],
    },
  },
  {
    id: "typeverse-poster-design",
    title: "Typography & Poster Design",
    category: "design",
    subcategory: "Creative Typography",
    projectType: "image",
    description: "An experimental graphic design collection showcasing expressive typography, bold compositions and contemporary poster design.",
    thumbnail: imageAssets.type_cover,
    tools: [],
    details: { Series: "TYPEVERSE", Posters: "3 concepts", Type: "Concept project" },
    showcase: {
      note: "A fictional AI-created concept for the Studio Stark portfolio — not a client project.",
      personality: ["Experimental", "Bold", "Editorial"],
      palette: [
        { name: "Ink Black", hex: "#0E0E10", ink: "#FFFFFF" },
        { name: "Paper White", hex: "#F4F3EF", ink: "#0E0E10" },
        { name: "Electric Purple", hex: "#7B2FF7", ink: "#FFFFFF" },
      ],
      typography: [
        { role: "Display", family: "Oversized grotesk, tight and cropped", sample: "TYPE", style: "sans" },
        { role: "Contrast", family: "Outlined serif, rotated and repeated", sample: "Verse", style: "serif" },
      ],
      gallery: [
        { src: imageAssets.type_cover, alt: "Three TYPEVERSE posters on a gallery wall", caption: "Final presentation — the series on the wall" },
        { src: imageAssets.type_poster1, alt: "Poster with giant stacked black TYPE letters and a purple dot", caption: "No.01 — stacked, cropped type", portrait: true },
        { src: imageAssets.type_poster2, alt: "Purple poster with repeated outlined VERSE lettering", caption: "No.02 — rhythm and repetition", portrait: true },
        { src: imageAssets.type_poster3, alt: "Black poster with a huge white letter a and purple gradient", caption: "No.03 — a single form", portrait: true },
      ],
    },
  },
];
