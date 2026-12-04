import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/components/site/meta";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { skillGroups } from "@/data/skills";

export const Route = createFileRoute("/skills")({
  head: () => pageMeta("Skills", "Video, AI filmmaking, design, photography, content and marketing skills at Studio Stark."),
  component: Skills,
});

function Skills() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <SectionHeading eyebrow="Skills" title="Six disciplines, one point of view." />
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.05} className={`rounded-[2rem] p-8 shadow-card ${i % 3 === 1 ? "bg-secondary" : "bg-card"}`}>
            <p className="font-serif text-3xl text-accent">0{i + 1}</p>
            <h2 className="mt-6 text-2xl">{g.title}</h2>
            <ul className="mt-5 space-y-2 text-muted-foreground">
              {g.items.map((it) => <li key={it} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{it}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
