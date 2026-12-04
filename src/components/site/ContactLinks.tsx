import { Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function contactLinks() {
  const c = siteConfig.contact;
  return [
    c.email && { label: "Email", value: c.email, href: `mailto:${c.email}`, Icon: Mail },
    c.instagram && { label: "Instagram", value: c.instagram, href: c.instagram.startsWith("http") ? c.instagram : `https://instagram.com/${c.instagram.replace("@", "")}`, Icon: Instagram },
    c.linkedin && { label: "LinkedIn", value: c.linkedin, href: c.linkedin, Icon: Linkedin },
    c.whatsapp && { label: "WhatsApp", value: `+${c.whatsapp}`, href: `https://wa.me/${c.whatsapp}`, Icon: MessageCircle },
  ].filter(Boolean) as { label: string; value: string; href: string; Icon: typeof Mail }[];
}
