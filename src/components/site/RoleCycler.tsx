import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { isSoundOn, onSoundChange, playSound, setSoundOn } from "@/lib/sound";
import { heroRoles, nextRoleIndex } from "@/data/heroRoles";

/** Signature role display: glitch-split entry, leaf sweep, soft upward reveal. */
export function RoleCycler() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [leafKey, setLeafKey] = useState(0);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setSound(isSoundOn());
    return onSoundChange(setSound);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setIndex((i) => nextRoleIndex(i, heroRoles.length));
      setLeafKey((k) => k + 1);
      if (document.visibilityState === "visible") playSound("whoosh");
    }, 2800);
    return () => clearInterval(id);
  }, [playing]);

  const role = heroRoles[index];
  const btn = "press flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground/20 text-muted-foreground hover:border-primary hover:text-foreground";
  return (
    <div className="mb-6 flex items-center gap-2">
      <div className="relative h-8 w-[15.5rem] overflow-hidden sm:h-9 sm:w-[19rem]" aria-live="polite">
        <AnimatePresence initial={false}>
          <motion.span key={role} className="absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-sm font-semibold uppercase tracking-[0.3em] text-primary sm:text-base"
            initial={{ opacity: 0, y: 14, clipPath: "inset(0 100% 0 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0% 0 0)", transition: { duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: -8, letterSpacing: "0.45em", transition: { duration: 0.3 } }}>
            <span className="role-glitch" data-text={role}>{role}</span>
          </motion.span>
        </AnimatePresence>
        {leafKey > 0 && <Leaf key={leafKey} />}
      </div>
      <button type="button" onClick={() => { setPlaying((p) => !p); playSound("tap"); }}
        aria-label={playing ? "Pause role animation" : "Play role animation"} className={btn}>
        {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
      </button>
      <button type="button" onClick={() => { setSoundOn(!sound); if (!sound) setTimeout(() => playSound("click"), 40); }}
        aria-label={sound ? "Turn sound off" : "Turn sound on"} className={btn}>
        {sound ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}

function Leaf() {
  return (
    <motion.svg viewBox="0 0 24 24" aria-hidden className="pointer-events-none absolute left-0 top-1 h-5 w-5 text-accent"
      initial={{ x: -24, y: 6, rotate: -30, opacity: 0 }}
      animate={{ x: 290, y: [6, -2, 8, 0], rotate: [-30, 20, -10, 40], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.1, ease: "easeInOut" }}>
      <path fill="currentColor" d="M5 19c0-8 6-14 15-14-1 9-7 15-15 14Z" />
      <path d="M5 19 15 9" stroke="var(--primary)" strokeWidth="1" opacity="0.5" fill="none" />
    </motion.svg>
  );
}
