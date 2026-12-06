import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { isSoundOn, onSoundChange, playSound, setSoundOn } from "@/lib/sound";
import { heroRoles, nextRoleIndex } from "@/data/heroRoles";

const ease = [0.22, 1, 0.36, 1] as const;
/** Three alternating styles: letters drift up, mask reveal with light sweep, soft blur with a leaf. */
const letter: Variants = {
  enter: (v: number) => (v === 1 ? { y: "105%", opacity: 1, filter: "blur(0px)" } : { y: v === 0 ? 14 : 0, opacity: 0, filter: v === 2 ? "blur(6px)" : "blur(0px)" }),
  show: (v: number) => ({ y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.7, ease } }),
  leave: (v: number) => ({ y: v === 2 ? 0 : -16, opacity: 0, filter: v === 2 ? "blur(5px)" : "blur(1.5px)", transition: { duration: 0.45, ease } }),
};
const word: Variants = {
  enter: {}, show: { transition: { staggerChildren: 0.025, delayChildren: 0.2 } }, leave: { transition: { staggerChildren: 0.018 } },
};

export function RoleCycler() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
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
      setStep((s) => s + 1);
      if (document.visibilityState === "visible") playSound("whoosh");
    }, 3200);
    return () => clearInterval(id);
  }, [playing]);

  const role = heroRoles[index] ?? heroRoles[0];
  const variant = step % 3;
  const btn = "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground/60 transition-colors hover:bg-secondary hover:text-foreground";
  return (
    <div className="mb-5 flex items-center gap-1.5">
      <div className="relative h-9 w-[17rem] overflow-hidden sm:h-10 sm:w-[23rem]" aria-live="polite">
        <AnimatePresence initial={false} custom={variant}>
          <motion.span key={`${role}-${step}`} variants={word} initial="enter" animate="show" exit="leave" custom={variant}
            aria-label={role}
            className="absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-lg font-bold uppercase tracking-[0.16em] text-primary/90 sm:text-2xl sm:tracking-[0.22em]">
            {[...role].map((c, i) => (
              <motion.span key={i} aria-hidden variants={letter} custom={variant} className="inline-block">{c === " " ? "\u00a0" : c}</motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
        {step > 0 && variant === 1 && (
          <span key={`sweep-${step}`} aria-hidden className="animate-role-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-card/80 to-transparent" />
        )}
        {step > 0 && variant === 2 && <Leaf key={`leaf-${step}`} />}
      </div>
      <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause role animation" : "Play role animation"} className={btn}>
        {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
      </button>
      <button type="button" onClick={() => { setSoundOn(!sound); if (!sound) setTimeout(() => playSound("click"), 40); }}
        aria-label={sound ? "Turn sound off" : "Turn sound on"} className={btn}>
        {sound ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
      </button>
    </div>
  );
}

/** Travels above the letters so it never covers the title. */
function Leaf() {
  return (
    <motion.svg viewBox="0 0 24 24" aria-hidden className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 text-accent"
      initial={{ x: -16, y: 2, rotate: -30, opacity: 0 }}
      animate={{ x: 340, y: [2, -1, 1, -2], rotate: [-30, 15, -5, 30], opacity: [0, 0.9, 0.9, 0] }}
      transition={{ duration: 1.3, ease: "easeInOut" }}>
      <path fill="currentColor" d="M5 19c0-8 6-14 15-14-1 9-7 15-15 14Z" />
    </motion.svg>
  );
}
