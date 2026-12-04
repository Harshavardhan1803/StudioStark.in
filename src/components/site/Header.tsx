import { Link } from "@tanstack/react-router";
import { Menu, X, Zap } from "lucide-react";
import { useState } from "react";

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/skills", label: "Skills" },
  { to: "/tools", label: "Tools" },
  { to: "/process", label: "Process" },
  { to: "/contact", label: "Contact" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-4 text-foreground">
      <span className="flex items-center gap-2 text-xl font-bold uppercase tracking-wide">
        <Zap className="h-8 w-8 -skew-x-12 fill-primary text-primary" aria-hidden /> Studio Stark
      </span>
      <span className="hidden h-8 w-px bg-foreground/30 sm:block" aria-hidden />
      <span className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground sm:block">Creative Portfolio</span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Logo />
        <nav className="hidden">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <button className="flex h-14 w-14 items-center justify-center rounded-full border border-foreground/20 bg-background/60 backdrop-blur-md" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mx-6 ml-auto flex max-w-xs flex-col gap-1 rounded-3xl bg-card p-4 shadow-card">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }}
              className="rounded-2xl px-4 py-3 text-lg font-serif data-[status=active]:bg-secondary">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
