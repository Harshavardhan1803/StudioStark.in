import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import heroImg from "@/assets/studio_stark_hero_portrait.jpg.asset.json";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { galleries } from "@/data/portfolio";
import { processSteps } from "@/data/skills";
import { siteConfig } from "@/data/siteConfig";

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
        <img src={heroImg.url} alt="Studio Stark portrait with film reels and sage shapes" width={903} height={847} fetchPriority="high" decoding="async"
          className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[56%] object-cover object-left lg:block" />
        <HeroMotion />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[44%] hidden w-[18%] bg-linear-to-r from-background to-transparent lg:block" />
        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-12 pt-32">
          <div className="relative z-10 max-w-2xl lg:max-w-[44%]">
            <p className="mb-6 text-[0.65rem] font-medium sm:text-xs uppercase tracking-[0.3em] text-muted-foreground">Video Editor &nbsp;•&nbsp; AI Creator &nbsp;•&nbsp; Digital Designer</p>
            <h1
              className="font-serif text-[2.6rem] leading-[1.02] tracking-tight text-foreground [text-wrap:balance] sm:text-6xl md:text-7xl lg:text-[4.25rem] xl:text-[5.25rem] 2xl:text-8xl"
            >
              Where <em className="text-primary/80">Creativity</em><br />Meets Technology.
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-foreground/80">
              Crafting visual stories, cinematic experiences and digital identities through creativity and technology.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/portfolio" className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-primary-foreground shadow-card transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-soft hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:translate-y-0 sm:px-8">
                Explore My Work <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="group inline-flex items-center gap-3 rounded-full border border-foreground/40 bg-background/40 px-7 py-4 text-foreground backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:translate-y-0 sm:px-8">
                Get in Touch <Mail className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
              </Link>
            </div>
          </div>
          <img src={heroImg.url} alt="" aria-hidden width={903} height={847} loading="lazy" decoding="async" className="mt-12 h-auto w-full max-w-xl self-center rounded-[2rem] object-cover lg:hidden" />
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
            <Link to="/tools" className="flex h-full flex-col justify-between rounded-[2rem] bg-primary p-8 text-primary-foreground shadow-card">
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

/** Subtle floating sage shapes and film strips over the hero (CSS only, off when reduced motion is on). */
function HeroMotion() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="orb animate-float absolute bottom-[6%] left-[3%] hidden h-12 w-12 opacity-80 lg:block" />
      <div className="orb-light animate-float absolute right-[4%] top-[14%] hidden h-24 w-24 opacity-80 [animation-delay:-3s] lg:block" />
      <div className="orb animate-float absolute bottom-[12%] right-[46%] hidden h-8 w-8 [animation-delay:-5s] lg:block" />
      <div className="animate-float absolute bottom-[8%] right-[6%] hidden lg:block [animation-delay:-2s] [animation-duration:12s]">
        <FilmStrip className="h-10 w-52 -rotate-12" />
      </div>
    </div>
  );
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
