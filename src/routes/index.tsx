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
      <section className="relative overflow-hidden bg-background">
        <img src={heroImg.url} alt="Studio Stark portrait with film reels and sage shapes" width={903} height={847} fetchPriority="high"
          className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[56%] object-cover object-left lg:block" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[44%] hidden w-[18%] bg-linear-to-r from-background to-transparent lg:block" />
        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-12 pt-32">
          <div className="max-w-2xl">
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">Video Editor &nbsp;•&nbsp; AI Creator &nbsp;•&nbsp; Digital Designer</p>
            <h1
              className="font-serif text-5xl leading-[0.95] text-foreground sm:text-6xl md:text-7xl xl:text-8xl"
            >
              Where <em className="text-primary/70">Creativity</em><br />Meets Technology.
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-foreground/80">
              Crafting visual stories, cinematic experiences and digital identities through creativity and technology.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/portfolio" className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-primary-foreground shadow-card transition-transform hover:-translate-y-0.5">
                Explore My Work <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-3 rounded-full border border-foreground/40 px-8 py-4 text-foreground transition-colors hover:bg-secondary">
                Get in Touch <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <img src={heroImg.url} alt="" aria-hidden className="mt-12 w-full rounded-[2rem] object-cover lg:hidden" />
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
