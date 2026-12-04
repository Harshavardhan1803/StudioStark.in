import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/components/site/meta";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { processSteps } from "@/data/skills";

export const Route = createFileRoute("/process")({
  head: () => pageMeta("Creative Process", "Discover, Create, Refine, Deliver — how Studio Stark works."),
  component: Process,
});

function Process() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <SectionHeading eyebrow="Creative process" title="Four steps, carefully taken." />
      <div className="mt-14 space-y-5">
        {processSteps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.05}>
            <div className={`grid items-center gap-6 rounded-[2rem] p-8 md:grid-cols-[auto_1fr_2fr] md:p-12 ${i % 2 ? "bg-secondary" : "bg-card"} shadow-card`}>
              <span className="font-serif text-6xl text-accent md:text-8xl">{s.n}</span>
              <h2 className="text-4xl md:text-5xl">{s.title}</h2>
              <p className="text-lg text-muted-foreground">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
