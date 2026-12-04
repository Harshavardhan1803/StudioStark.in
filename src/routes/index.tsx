import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Portrait } from "@/components/site/Portrait";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { Shapes } from "@/components/site/Shapes";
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
      <section className="relative overflow-hidden">
        <Shapes />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 md:pt-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            {siteConfig.available && (
              <p className="mb-8 inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm text-muted-foreground shadow-card">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent" /><span className="relative inline-flex h-2 w-2 rounded-full bg-primary" /></span>
                {siteConfig.availabilityText}
              </p>
            )}
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl font-light leading-[0.98] text-foreground sm:text-6xl md:text-7xl xl:text-8xl"
            >
              Where <em className="text-muted-foreground">Creativity</em> Meets Technology.
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {siteConfig.intro}
            </motion.p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-primary-foreground transition-transform hover:-translate-y-0.5">
                Explore My Work <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-7 py-4 text-foreground transition-colors hover:bg-secondary">
                Contact
              </Link>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative mx-auto w-full max-w-md">
            <div className="orb absolute -left-8 -top-8 h-24 w-24 animate-float" aria-hidden />
            <Portrait priority className="aspect-[4/5] w-full" />
            <div className="absolute -bottom-6 -right-4 rounded-3xl bg-card px-6 py-4 shadow-card">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{siteConfig.category}</p>
              <p className="font-serif text-xl">{siteConfig.brand}</p>
            </div>
          </motion.div>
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
