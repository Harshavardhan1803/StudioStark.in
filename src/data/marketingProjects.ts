import type { Project } from "./types";
import campaign from "../../public/media/brand-marketing/marketing_campaign.jpg.asset.json";
import calendar from "../../public/media/brand-marketing/marketing_calendar.jpg.asset.json";
import reels from "../../public/media/brand-marketing/marketing_reels.jpg.asset.json";
import ads from "../../public/media/brand-marketing/marketing_ads.jpg.asset.json";
import launch from "../../public/media/brand-marketing/marketing_launch.jpg.asset.json";
import story from "../../public/media/brand-marketing/marketing_story.jpg.asset.json";

const concept = { Type: "Fictional portfolio concept", Client: "None — not client work" };

/**
 * Content Creation & Digital Marketing. subcategory: "Social Media Campaigns" | "Content Creation" |
 * "Reels & Short-Form" | "Marketing Creatives" | "Brand Promotions" | "Campaign Concepts".
 * Exactly six fictional concept projects (user's brief).
 */
export const marketingProjects: Project[] = [
  {
    id: "social-media-campaign", title: "Social Media Campaign", category: "marketing", subcategory: "Social Media Campaigns",
    projectType: "image", thumbnail: campaign.url, tools: [],
    description: "A complete social media campaign showcasing creative Instagram posts, stories, promotional graphics and consistent brand visuals.",
    workflow: "Shown above: a cohesive Instagram feed grid, story frames on phone mockups and promotional graphics sharing one palette and type system.",
    details: { ...concept, Format: "Posts, stories, graphics" },
  },
  {
    id: "content-strategy-calendar", title: "Content Strategy & Calendar", category: "marketing", subcategory: "Content Creation",
    projectType: "image", thumbnail: calendar.url, tools: [],
    description: "A professionally planned monthly content strategy with a visual publishing calendar, content themes and posting schedule.",
    workflow: "Shown above: a monthly publishing calendar with colour-coded content themes, content pillar cards and a planned posting schedule.",
    details: { ...concept, Format: "Monthly calendar" },
  },
  {
    id: "ai-reels-shorts", title: "AI Reels & Shorts", category: "marketing", subcategory: "Reels & Short-Form",
    projectType: "image", thumbnail: reels.url, tools: [],
    description: "A collection of AI-assisted promotional videos, cinematic reels, short-form advertisements and creative video content.",
    workflow: "Shown above: vertical reel concepts — a moody product ad, a golden-hour cinematic scene and a motion-graphic short.",
    details: { ...concept, Format: "Vertical 9:16 reels" },
  },
  {
    id: "digital-advertising-campaign", title: "Digital Advertising Campaign", category: "marketing", subcategory: "Marketing Creatives",
    projectType: "image", thumbnail: ads.url, tools: [],
    description: "A digital advertising concept featuring premium promotional creatives, social media advertisements and campaign variations.",
    workflow: "Shown above: one creative adapted into feed, story and banner variations for a fictional skincare brand.",
    details: { ...concept, Format: "Feed, story, banner ads" },
  },
  {
    id: "product-launch-campaign", title: "Product Launch Campaign", category: "marketing", subcategory: "Campaign Concepts",
    projectType: "image", thumbnail: launch.url, tools: [],
    description: "A complete fictional product launch campaign featuring teaser visuals, launch announcements, product promotions and advertising creatives.",
    workflow: "Shown above: the launch sequence for fictional wireless earbuds — teaser poster, countdown stories, announcement post and hero promotion.",
    details: { ...concept, Format: "Teaser → launch → promotion" },
  },
  {
    id: "brand-storytelling", title: "Brand Storytelling", category: "marketing", subcategory: "Brand Promotions",
    projectType: "image", thumbnail: story.url, tools: [],
    description: "A visual storytelling collection featuring creative brand narratives, Instagram carousel designs and engaging promotional content.",
    workflow: "Shown above: a seamless five-slide Instagram carousel following a fictional artisan coffee brand from bean to cup.",
    details: { ...concept, Format: "Instagram carousel" },
  },
];
