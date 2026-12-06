import type { Project } from "./types";
import cover from "../../public/media/graphic-design/nexora_logo_cover.jpg.asset.json";
import stationery from "../../public/media/graphic-design/nexora_stationery.jpg.asset.json";
import packaging from "../../public/media/graphic-design/nexora_packaging.jpg.asset.json";
import eclat_cover from "../../public/media/graphic-design/eclat_cover.jpg.asset.json";
import eclat_bottle from "../../public/media/graphic-design/eclat_bottle.jpg.asset.json";
import eclat_box from "../../public/media/graphic-design/eclat_box.jpg.asset.json";
import dream_cover from "../../public/media/graphic-design/dream_cover.jpg.asset.json";
import dream_story from "../../public/media/graphic-design/dream_story.jpg.asset.json";
import dream_identity from "../../public/media/graphic-design/dream_identity.jpg.asset.json";
import type_cover from "../../public/media/graphic-design/type_cover.jpg.asset.json";
import type_poster1 from "../../public/media/graphic-design/type_poster1.jpg.asset.json";
import type_poster2 from "../../public/media/graphic-design/type_poster2.jpg.asset.json";
import type_poster3 from "../../public/media/graphic-design/type_poster3.jpg.asset.json";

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
  {
    id: "eclat-product-packaging",
    title: "Luxury Product Packaging",
    category: "design",
    subcategory: "Packaging Design",
    projectType: "image",
    description: "A premium fragrance packaging concept combining refined typography, sophisticated materials and elegant visual presentation.",
    thumbnail: eclat_cover.url,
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
        { src: eclat_cover.url, alt: "ÉCLAT perfume bottle beside its black and beige box", caption: "Product mockup — bottle and box" },
        { src: eclat_bottle.url, alt: "Sculpted ÉCLAT glass bottle with gold cap", caption: "Bottle design — sculpted glass and gold cap with logo placement" },
        { src: eclat_box.url, alt: "Open ÉCLAT box with dieline and gold foil swatch", caption: "Packaging box — rigid box, dieline and foil finish" },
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
    thumbnail: dream_cover.url,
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
        { src: dream_cover.url, alt: "Three DREAM BIGGER Instagram posts with sunset landscapes", caption: "Instagram posts — sunset series" },
        { src: dream_story.url, alt: "Three Instagram stories reading Dream Bigger, Start Today, Keep Going", caption: "Instagram stories — Dream Bigger, Start Today, Keep Going" },
        { src: dream_identity.url, alt: "DREAM BIGGER campaign identity board with templates, colours and type", caption: "Campaign identity — templates, colour and type system" },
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
    thumbnail: type_cover.url,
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
        { src: type_cover.url, alt: "Three TYPEVERSE posters on a gallery wall", caption: "Final presentation — the series on the wall" },
        { src: type_poster1.url, alt: "Poster with giant stacked black TYPE letters and a purple dot", caption: "No.01 — stacked, cropped type", portrait: true },
        { src: type_poster2.url, alt: "Purple poster with repeated outlined VERSE lettering", caption: "No.02 — rhythm and repetition", portrait: true },
        { src: type_poster3.url, alt: "Black poster with a huge white letter a and purple gradient", caption: "No.03 — a single form", portrait: true },
      ],
    },
  },
];
