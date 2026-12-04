import { Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

/** "@handle" from an Instagram profile URL (or a bare @handle). */
function instagramDisplay(value: string) {
  const slug = value.replace(/\/+$/, "").match(/instagram\.com\/([^/?#]+)/);
  return slug ? `@${slug[1]}` : value;
}

/** "/in/name" from a LinkedIn profile URL. */
function linkedinDisplay(value: string) {
  const slug = value.replace(/\/+$/, "").match(/linkedin\.com\/(in|pub)\/([^/?#]+)/);
  return slug ? `/${slug[1]}/${slug[2]}` : value;
}

export function contactLinks() {
  const c = siteConfig.contact;
  return [
    c.email && { label: "Email", value: c.email, href: `mailto:${c.email}`, Icon: Mail },
    c.instagram && {
      label: "Instagram",
      value: instagramDisplay(c.instagram),
      href: c.instagram.startsWith("http") ? c.instagram : `https://instagram.com/${c.instagram.replace("@", "")}`,
      Icon: Instagram,
    },
    c.linkedin && { label: "LinkedIn", value: linkedinDisplay(c.linkedin), href: c.linkedin, Icon: Linkedin },
    c.whatsapp && { label: "WhatsApp", value: `+${c.whatsapp}`, href: `https://wa.me/${c.whatsapp}`, Icon: MessageCircle },
  ].filter(Boolean) as { label: string; value: string; href: string; Icon: typeof Mail }[];
}
