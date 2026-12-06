/** A tool shown as a logo tile. No proficiency claims (user's brief). */
export interface Tool {
  name: string;
  /** Official logo image URL */
  logo: string;
}

const si = (slug: string) => `https://cdn.simpleicons.org/${slug}`;
const fav = (domain: string) => `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
const wiki = (file: string) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}`;

export const toolCategories = [
  {
    id: "ai", label: "AI & Artificial Intelligence", tools: [
      { name: "ChatGPT", logo: fav("chatgpt.com") },
      { name: "Claude", logo: si("claude") },
      { name: "Google Gemini", logo: si("googlegemini") },
      { name: "OpenAI Sora", logo: fav("sora.com") },
      { name: "Runway AI", logo: fav("runwayml.com") },
      { name: "Midjourney", logo: fav("midjourney.com") },
      { name: "Leonardo AI", logo: fav("leonardo.ai") },
      { name: "Adobe Firefly", logo: fav("firefly.adobe.com") },
      { name: "DeepSeek", logo: si("deepseek") },
      { name: "Qwen", logo: fav("chat.qwen.ai") },
      { name: "Kling AI", logo: fav("klingai.com") },
      { name: "Hailuo AI", logo: fav("hailuoai.video") },
      { name: "Jimeng AI", logo: fav("jimeng.jianying.com") },
      { name: "Seedance", logo: fav("seed.bytedance.com") },
    ],
  },
  {
    id: "design", label: "Design & UI/UX", tools: [
      { name: "Figma", logo: si("figma") },
      { name: "Adobe Photoshop", logo: wiki("Adobe_Photoshop_CC_icon.svg") },
      { name: "Adobe Illustrator", logo: wiki("Adobe_Illustrator_CC_icon.svg") },
      { name: "Adobe InDesign", logo: wiki("Adobe_InDesign_CC_icon.svg") },
      { name: "Canva", logo: fav("canva.com") },
      { name: "Framer", logo: si("framer") },
      { name: "Sketch", logo: si("sketch") },
      { name: "Adobe XD", logo: wiki("Adobe_XD_CC_icon.svg") },
    ],
  },
  {
    id: "video", label: "Video Editing & Content Creation", tools: [
      { name: "Adobe Premiere Pro", logo: wiki("Adobe_Premiere_Pro_CC_icon.svg") },
      { name: "DaVinci Resolve", logo: si("davinciresolve") },
      { name: "Adobe After Effects", logo: wiki("Adobe_After_Effects_CC_icon.svg") },
      { name: "Final Cut Pro", logo: fav("apple.com/final-cut-pro") },
      { name: "Filmora", logo: fav("filmora.wondershare.com") },
      { name: "FilmoraGo", logo: fav("filmora.wondershare.com/filmorago") },
      { name: "CapCut", logo: fav("capcut.com") },
      { name: "VN Video Editor", logo: fav("vlognow.me") },
      { name: "Google Flow", logo: fav("labs.google") },
      { name: "Pika", logo: fav("pika.art") },
    ],
  },
  {
    id: "web", label: "Web Development", tools: [
      { name: "HTML5", logo: si("html5") },
      { name: "CSS3", logo: si("css") },
      { name: "JavaScript", logo: si("javascript") },
      { name: "TypeScript", logo: si("typescript") },
      { name: "PHP", logo: si("php") },
      { name: "Python", logo: si("python") },
      { name: "React", logo: si("react") },
      { name: "Next.js", logo: si("nextdotjs") },
      { name: "Laravel", logo: si("laravel") },
      { name: "Tailwind CSS", logo: si("tailwindcss") },
      { name: "Node.js", logo: si("nodedotjs") },
      { name: "Vite", logo: si("vite") },
      { name: "Git", logo: si("git") },
      { name: "GitHub", logo: si("github") },
      { name: "Visual Studio Code", logo: fav("code.visualstudio.com") },
      { name: "Lovable", logo: fav("lovable.dev") },
    ],
  },
  {
    id: "3d", label: "3D & Game Development", tools: [
      { name: "Unreal Engine 5", logo: si("unrealengine") },
      { name: "Unity", logo: si("unity") },
      { name: "Blender", logo: si("blender") },
      { name: "Godot Engine", logo: si("godotengine") },
      { name: "Autodesk Maya", logo: fav("autodesk.com") },
      { name: "Substance 3D Painter", logo: fav("substance3d.adobe.com") },
      { name: "ZBrush", logo: fav("maxon.net") },
      { name: "MetaHuman", logo: fav("metahuman.com") },
    ],
  },
] as const satisfies readonly { id: string; label: string; tools: Tool[] }[];
