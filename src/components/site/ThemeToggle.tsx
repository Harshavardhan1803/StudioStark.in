import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { currentTheme, switchTheme, type Theme } from "@/lib/theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => setTheme(currentTheme()), []);
  const dark = theme === "dark";
  return (
    <button type="button" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        const next: Theme = dark ? "light" : "dark";
        switchTheme(next, b.left + b.width / 2, b.top + b.height / 2);
        setTheme(next);
      }}
      className="press relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-foreground/20 bg-background/60 text-foreground backdrop-blur-md hover:bg-secondary">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={theme} initial={{ rotate: -90, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
          {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
