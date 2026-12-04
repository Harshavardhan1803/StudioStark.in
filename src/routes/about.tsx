import { createFileRoute } from "@tanstack/react-router";
import { contactLinks } from "@/components/site/ContactLinks";
import { pageMeta } from "@/components/site/meta";
import { Portrait } from "@/components/site/Portrait";
import { Reveal } from "@/components/site/Reveal";
import { Shapes } from "@/components/site/Shapes";
import { skillGroups } from "@/data/skills";
import { siteConfig } from "@/data/siteConfig";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About", "Meet Studio Stark, a creative digital studio where creativity meets technology."),
  component: About,
});

function About() {
  const links = contactLinks();
  return (
    <div className="relative mx-auto max-w-7xl px-6 py-12">
      <Shapes variant="soft" />
      <div className="relative grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <Reveal><Portrait priority className="aspect-[4/5] w-full max-w-md" /></Reveal>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">About</p>
          <h1 className="text-5xl leading-[1.02] md:text-7xl">{siteConfig.ownerName || siteConfig.brand}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{siteConfig.category}</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed">
            {siteConfig.bio.map((b) => <p key={b}>{b}</p>)}
          </div>
          <h2 className="mt-12 text-2xl">Creative interests</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {siteConfig.interests.map((i) => <span key={i} className="rounded-full bg-secondary px-4 py-2 text-sm">{i}</span>)}
          </div>
          <h2 className="mt-12 text-2xl">Core capabilities</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {skillGroups.map((g) => <li key={g.title} className="border-b border-primary/15 py-3">{g.title}</li>)}
          </ul>
          {links.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-3">
              {links.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm shadow-card hover:bg-secondary">
                  <Icon className="h-4 w-4" />{label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
