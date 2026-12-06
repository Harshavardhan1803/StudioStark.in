import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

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
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-foreground/15 bg-background/60 p-1.5 backdrop-blur-md lg:flex">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="group relative rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground data-[status=active]:text-foreground">
              {isActive(n.to) && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-secondary" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <span className="relative">
                {n.label}
                <span aria-hidden className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100 group-data-[status=active]:hidden" />
              </span>
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
        <ThemeToggle />
        <button aria-expanded={open} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}
          className="press relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-foreground/20 bg-background/60 backdrop-blur-md hover:bg-secondary lg:hidden">
          <span aria-hidden className="relative block h-3.5 w-5">
            <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-foreground transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-foreground transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-3 h-0.5 w-5 rounded bg-foreground transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Mobile" key="mnav"
            initial={{ opacity: 0, y: -12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 flex origin-top-right flex-col gap-1 rounded-3xl bg-card p-4 shadow-card sm:ml-auto sm:mr-6 sm:max-w-xs lg:hidden">
            {navItems.map((n, i) => (
              <motion.div key={n.to} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04, duration: 0.35 }}>
                <Link to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }}
                  className="block rounded-2xl px-4 py-3 font-serif text-lg transition-colors hover:bg-secondary/60 data-[status=active]:bg-secondary">{n.label}</Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
