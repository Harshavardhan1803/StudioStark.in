export type Proficiency = "Proficient" | "Working Knowledge" | "Exploring";

/**
 * Set each tool's level honestly. Leave `level` out to show no label.
 * A tool listed once can carry several discipline tags.
 */
export interface Tool {
  name: string;
  tags: string[];
  level?: Proficiency;
}

export const toolCategories = [
  "Video Editing",
  "AI Video Generation",
  "Graphic Design",
  "AI Graphic & Product Design",
  "Content Creation",
  "Digital Marketing",
] as const;

export const tools: Tool[] = [
  { name: "Adobe Premiere Pro", tags: ["Video Editing"] },
  { name: "DaVinci Resolve", tags: ["Video Editing"] },
  { name: "Adobe After Effects", tags: ["Video Editing"] },
  { name: "CapCut", tags: ["Video Editing", "Content Creation"] },
  { name: "Adobe Audition", tags: ["Video Editing"] },
  { name: "Google Flow", tags: ["AI Video Generation"] },
  { name: "Google Veo", tags: ["AI Video Generation"] },
  { name: "Runway", tags: ["AI Video Generation"] },
  { name: "Kling AI", tags: ["AI Video Generation"] },
  { name: "Sora", tags: ["AI Video Generation"] },
  { name: "Luma Dream Machine", tags: ["AI Video Generation"] },
  { name: "Pika", tags: ["AI Video Generation"] },
  { name: "Adobe Photoshop", tags: ["Graphic Design"] },
  { name: "Adobe Illustrator", tags: ["Graphic Design"] },
  { name: "Adobe InDesign", tags: ["Graphic Design"] },
  { name: "Canva", tags: ["Graphic Design", "Content Creation"] },
  { name: "CorelDRAW", tags: ["Graphic Design"] },
  { name: "Figma", tags: ["Graphic Design"] },
  { name: "Adobe Firefly", tags: ["AI Graphic & Product Design"] },
  { name: "Midjourney", tags: ["AI Graphic & Product Design"] },
  { name: "Ideogram", tags: ["AI Graphic & Product Design"] },
  { name: "Recraft", tags: ["AI Graphic & Product Design"] },
  { name: "Leonardo AI", tags: ["AI Graphic & Product Design"] },
  { name: "ChatGPT", tags: ["AI Graphic & Product Design", "Content Creation"] },
  { name: "Figma AI", tags: ["AI Graphic & Product Design"] },
  { name: "Notion", tags: ["Content Creation"] },
  { name: "Adobe Express", tags: ["Content Creation"] },
  { name: "Meta Business Suite", tags: ["Digital Marketing"] },
  { name: "Meta Ads Manager", tags: ["Digital Marketing"] },
  { name: "Google Ads", tags: ["Digital Marketing"] },
  { name: "Google Analytics", tags: ["Digital Marketing"] },
  { name: "Google Search Console", tags: ["Digital Marketing"] },
  { name: "HubSpot", tags: ["Digital Marketing"] },
  { name: "Mailchimp", tags: ["Digital Marketing"] },
  { name: "Buffer", tags: ["Digital Marketing"] },
  { name: "Hootsuite", tags: ["Digital Marketing"] },
  { name: "Semrush", tags: ["Digital Marketing"] },
  { name: "Ahrefs", tags: ["Digital Marketing"] },
];
