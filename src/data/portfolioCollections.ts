/** Each null is a temporary placeholder awaiting that category's own Drive folder. */
export const portfolioCollections = {
  "video-editing": { action: "Explore Edited Videos", folderUrl: "https://drive.google.com/drive/folders/1LrCsUclDXWCj3dFzjcyTFkKDC-4MRXNd?usp=sharing" },
  "ai-video": { action: "Explore AI Creations", folderUrl: "https://drive.google.com/drive/folders/18mU3B0AFh1gXyxhChGPH5o4v88dfs6kb?usp=sharing" },
  photography: { action: "Explore Photography & Colour Grading", folderUrl: "https://drive.google.com/drive/folders/1OuZuSd2o9D9sXNYu2qEUvfIYEpUb9T5l?usp=sharing" },
  design: { action: "Explore Graphic & Product Design", folderUrl: null },
  marketing: { action: "Explore Content & Marketing", folderUrl: null },
} satisfies Record<string, { action: string; folderUrl: string | null }>;

export type GalleryId = keyof typeof portfolioCollections;
export type CollectionConfig = Record<GalleryId, { action: string; folderUrl: string | null }>;

/** Only unique, valid Drive folder destinations can become active links. */
export function collectionUrl(id: GalleryId, config: CollectionConfig = portfolioCollections): string | null {
  const value = config[id].folderUrl;
  if (!value) return null;
  try {
    const url = new URL(value);
    const isFolder = /^\/drive\/(?:u\/\d+\/)?folders\/[\w-]+\/?$/.test(url.pathname)
      || (url.pathname === "/folderview" && /^[\w-]+$/.test(url.searchParams.get("id") ?? ""));
    if (url.protocol !== "https:" || url.hostname !== "drive.google.com" || url.port || url.username || url.password || !isFolder) return null;
    const folderId = url.pathname === "/folderview" ? url.searchParams.get("id") : url.pathname.split("/").filter(Boolean).at(-1);
    for (const [otherId, other] of Object.entries(config)) {
      if (otherId === id || !other.folderUrl) continue;
      try {
        const otherUrl = new URL(other.folderUrl);
        const otherFolderId = otherUrl.pathname === "/folderview" ? otherUrl.searchParams.get("id") : otherUrl.pathname.split("/").filter(Boolean).at(-1);
        if (otherUrl.hostname === "drive.google.com" && otherFolderId === folderId) return null;
      } catch { /* An unconfigured destination stays inactive. */ }
    }
    return url.href;
  } catch {
    return null;
  }
}