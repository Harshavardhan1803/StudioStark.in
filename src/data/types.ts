export type MediaKind = "video" | "image";

/** One portfolio entry. Media paths can be local ("/media/...") or full external URLs. */
export interface Project {
  id: string;
  title: string;
  /** Top-level gallery id, see portfolio.ts */
  category: string;
  /** Sub-gallery inside the category, e.g. "Edited Videos" */
  subcategory: string;
  projectType: MediaKind;
  description: string;
  thumbnail?: string;
  media?: string;
  /** Optional before/after pair for comparisons */
  before?: string;
  after?: string;
  /** Software and AI tools used */
  tools: string[];
  workflow?: string;
  details?: Record<string, string>;
  /** Optional brand-identity showcase shown in the project dialog */
  showcase?: BrandShowcase;
}

export interface BrandShowcase {
  /** Plain statement shown in the dialog, e.g. that this is a fictional concept */
  note: string;
  tagline?: string;
  personality?: string[];
  palette: { name: string; hex: string; ink: string }[];
  typography: { role: string; family: string; sample: string; style: "serif" | "sans" }[];
  gallery: { src: string; alt: string; caption: string; portrait?: boolean }[];
}
