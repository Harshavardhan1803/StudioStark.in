import aboutPortrait from "@/assets/studio_stark_about_portrait.jpg.asset.json";

/**
 * Edit your personal details here. Leave a value empty ("") to hide it on the site.
 * Nothing here is invented — fill in your real information.
 */
export const siteConfig = {
  brand: "Studio Stark",
  headline: "Where Creativity Meets Technology.",
  category: "Creative Digital Studio",
  intro:
    "An independent creative studio for video editing, AI-generated films, photography, design and digital marketing — crafted with care, finished with precision.",
  /** Portrait shown on the About page. */
  portrait: aboutPortrait.url,
  ownerName: "",
  available: true,
  availabilityText: "Available for new projects",
  bio: [
    "Studio Stark is a creative digital studio working at the meeting point of craft and technology — from cutting raw footage into stories to generating cinematic worlds with AI.",
    "Add your own biography here: what drives your work, what you love to create, and how you like to collaborate.",
  ],
  interests: ["Cinematic storytelling", "AI filmmaking", "Colour grading", "Brand identity", "Short-form content"],
  contact: {
    email: "",
    instagram: "",
    linkedin: "",
    /** International format without + or spaces, e.g. 919876543210 */
    whatsapp: "",
  },
};
