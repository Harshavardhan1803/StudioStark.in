import { Link } from "@tanstack/react-router";
import { siteConfig } from "@/data/siteConfig";
import { navItems } from "./Header";

export function Footer() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="font-serif text-4xl md:text-5xl">{siteConfig.headline}</p>
          <p className="mt-4 opacity-70">{siteConfig.brand} — {siteConfig.category}</p>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm">
          {navItems.map((n) => <Link key={n.to} to={n.to} className="opacity-80 hover:opacity-100">{n.label}</Link>)}
        </nav>
      </div>
      <p className="mx-auto max-w-7xl px-6 pb-8 text-xs opacity-60">© {new Date().getFullYear()} {siteConfig.brand}</p>
    </footer>
  );
}
