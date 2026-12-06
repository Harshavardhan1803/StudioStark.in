import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { imageAssets } from "@/data/imageAssets";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { galleries } from "@/data/portfolio";
import { processSteps } from "@/data/skills";
import { siteConfig } from "@/data/siteConfig";
import { RoleCycler } from "@/components/site/RoleCycler";
import { playSound } from "@/lib/sound";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Studio Stark — Where Creativity Meets Technology" },
      { name: "description", content: siteConfig.intro },
      { property: "og:title", content: "Studio Stark — Where Creativity Meets Technology" },
      { property: "og:description", content: siteConfig.intro },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-x-clip overflow-y-hidden bg-background">
        <HeroPortrait />
        <HeroMotion />
        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-12 pt-32">
          <div className="relative z-10 max-w-2xl lg:max-w-[44%]">
            <RoleCycler />
            <h1
              className="transition-transform duration-500 ease-out hover:translate-x-1 font-serif text-[2.3rem] leading-[1.04] tracking-tight text-foreground [text-wrap:balance] sm:text-[3.3rem] md:text-[4rem] lg:text-[3.75rem] xl:text-[4.6rem] 2xl:text-[5.25rem]"
            >
              Where <em className="text-primary/80 transition-colors duration-500 hover:text-primary">Creativity</em><br />Meets Technology.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/80">
              Crafting visual stories, cinematic experiences and digital identities through creativity and technology.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/portfolio" onClick={() => playSound("click")} className="group inline-flex items-center gap-3 press rounded-full bg-primary px-7 py-4 text-primary-foreground shadow-card hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring  sm:px-8">
                Explore My Work <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" onClick={() => playSound("click")} className="group inline-flex items-center gap-3 rounded-full border border-foreground/40 bg-background/40 px-7 py-4 text-foreground backdrop-blur-sm press hover:border-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring  sm:px-8">
                Get in Touch <Mail className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
              </Link>
            </div>
          </div>
          <img src={imageAssets.studio_stark_hero_portrait} alt="" aria-hidden width={903} height={847} loading="lazy" decoding="async" className="mt-12 h-auto w-full max-w-xl self-center rounded-[2rem] object-cover lg:hidden" />
          <p className="mt-16 font-serif text-lg italic text-muted-foreground">Let's Create Something Amazing Together.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading eyebrow="Portfolio" title="Five galleries, one studio." text="Every discipline lives in its own gallery, so the work can speak clearly." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {galleries.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.06}>
              <Link to="/portfolio" search={{ gallery: g.id }}
                className={`group flex h-full flex-col justify-between rounded-[2rem] p-8 shadow-card transition-transform duration-500 hover:-translate-y-1 ${i % 2 ? "bg-secondary" : "bg-card"}`}>
                <div className="flex items-start justify-between">
                  <span className="font-serif text-5xl text-accent">{g.letter}</span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <div className="mt-16">
                  <h3 className="text-2xl text-foreground">{g.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{g.blurb}</p>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <Link to="/tools" className="flex h-full flex-col justify-between rounded-[2rem] bg-inverse p-8 text-inverse-foreground shadow-card">
              <span className="font-serif text-5xl opacity-60">+</span>
              <div className="mt-16"><h3 className="text-2xl">Tools & Technologies</h3><p className="mt-2 text-sm opacity-70">The software and AI behind the work.</p></div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading eyebrow="Creative process" title="From idea to delivery." />
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {processSteps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} className="border-t border-primary/20 pt-6">
              <p className="font-serif text-4xl text-accent">{s.n}</p>
              <h3 className="mt-4 text-2xl">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

/** Floating sage shapes and film strips: CSS float loop + mouse parallax (desktop) + scroll drift. Kept clear of headline and face. */
function HeroMotion() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const { scrollY } = useScroll();
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-ambient absolute -left-[10%] top-[10%] h-[60vh] w-[45vw] rounded-full bg-secondary/50 blur-3xl" />
      <Layer depth={14} sx={sx} sy={sy} scroll={scrollY} speed={-0.08} className="bottom-[3%] left-[32%] hidden lg:block">
        <div className="orb animate-float h-12 w-12 opacity-80" />
      </Layer>
      <Layer depth={30} sx={sx} sy={sy} scroll={scrollY} speed={-0.2} className="right-[4%] top-[14%] hidden lg:block">
        <div className="orb-light animate-float h-24 w-24 opacity-80 [animation-delay:-3s]" />
      </Layer>
      <Layer depth={22} sx={sx} sy={sy} scroll={scrollY} speed={-0.14} className="bottom-[12%] right-[46%] hidden lg:block">
        <div className="orb animate-float h-8 w-8 [animation-delay:-5s]" />
      </Layer>
      <Layer depth={10} sx={sx} sy={sy} scroll={scrollY} speed={-0.05} className="bottom-[22%] left-[38%] hidden xl:block">
        <div className="animate-float h-10 w-16 rotate-12 rounded-[50%_50%_45%_55%/60%_40%_60%_40%] bg-card shadow-soft [animation-delay:-4s] [animation-duration:13s]" />
      </Layer>
      <Layer depth={40} sx={sx} sy={sy} scroll={scrollY} speed={-0.25} className="bottom-[8%] right-[6%] hidden lg:block">
        <div className="animate-float [animation-delay:-2s] [animation-duration:12s]"><FilmStrip className="h-10 w-52 -rotate-12" /></div>
      </Layer>
      <div className="orb-light animate-float absolute -right-6 bottom-[4%] h-16 w-16 opacity-70 lg:hidden" />
    </div>
  );
}

function Layer({ depth, sx, sy, scroll, speed, className, children }: {
  depth: number; sx: MotionValue<number>; sy: MotionValue<number>; scroll: MotionValue<number>; speed: number; className: string; children: ReactNode;
}) {
  const x = useTransform(sx, (v) => v * depth);
  const mouseY = useTransform(sy, (v) => v * depth);
  const scrollOffset = useTransform(scroll, (v) => v * speed);
  const y = useTransform([mouseY, scrollOffset], ([a, b]) => (a as number) + (b as number));
  return <motion.div style={{ x, y }} className={`absolute ${className}`}>{children}</motion.div>;
}

function FilmStrip({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 40" className={`text-primary drop-shadow-md ${className ?? ""}`}>
      <rect width="200" height="40" rx="4" fill="currentColor" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} className="fill-background">
          <rect x={6 + i * 16} y="4" width="8" height="5" rx="1" />
          <rect x={6 + i * 16} y="31" width="8" height="5" rx="1" />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={8 + i * 48} y="12" width="40" height="16" rx="2" className="fill-accent" />)}
    </svg>
  );
}

/** Desktop portrait with a very slight pointer parallax; static for touch and reduced motion. */
function HeroPortrait() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(useTransform(mx, (v) => v * -10), { stiffness: 50, damping: 20 });
  const y = useSpring(useTransform(my, (v) => v * -6), { stiffness: 50, damping: 20 });
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) return;
    const onMove = (e: PointerEvent) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);
  return (
    <motion.img src={imageAssets.studio_stark_hero_portrait} alt="Studio Stark portrait with film reels and sage shapes" width={903} height={847} fetchPriority="high" decoding="async"
      style={{ x, y, scale: 1.02, maskImage: "linear-gradient(to right, transparent 0%, black 32%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 32%)" }}
      className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[60%] origin-right object-cover object-left lg:block" />
  );
}
