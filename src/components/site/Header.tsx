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
      <span className="flex items-center gap-2 text-lg font-bold uppercase sm:text-xl tracking-wide">
        <Zap className="h-8 w-8 -skew-x-12 fill-primary text-primary" aria-hidden /> Studio Stark
      </span>
      <span className="hidden h-8 w-px bg-foreground/30 sm:block lg:hidden xl:block" aria-hidden />
      <span className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground sm:block lg:hidden xl:block">Creative Portfolio</span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-foreground/15 bg-background/60 p-1.5 backdrop-blur-md lg:flex">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <button aria-expanded={open} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-foreground/20 bg-background/60 backdrop-blur-md transition-colors hover:bg-secondary lg:hidden"  onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="mx-4 flex flex-col gap-1 rounded-3xl bg-card p-4 shadow-card sm:ml-auto sm:mr-6 sm:max-w-xs lg:hidden" >
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }}
              className="rounded-2xl px-4 py-3 text-lg font-serif data-[status=active]:bg-secondary">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
