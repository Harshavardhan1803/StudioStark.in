import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/components/site/meta";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { toolCategories, tools } from "@/data/tools";

export const Route = createFileRoute("/tools")({
  head: () => pageMeta("Tools & Technologies", "The editing, AI, design, content and marketing tools used at Studio Stark."),
  component: Tools,
});

function Tools() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <SectionHeading eyebrow="Tools & Technologies" title="Organised by discipline." text="Each tool appears once, under the discipline it belongs to; tags show where it is also used." />
      <div className="mt-14 space-y-14">
        {toolCategories.map((cat) => {
          const list = tools.filter((t) => t.tags[0] === cat);
          const shared = tools.filter((t) => t.tags[0] !== cat && t.tags.includes(cat));
          return (
            <Reveal key={cat}>
              <div className="grid gap-6 border-t border-primary/15 pt-8 md:grid-cols-[1fr_3fr]">
                <div>
                  <h2 className="text-3xl">{cat}</h2>
                  {shared.length > 0 && <p className="mt-2 text-sm text-muted-foreground">Also used: {shared.map((s) => s.name).join(", ")}</p>}
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((t) => (
                    <div key={t.name} className="rounded-2xl bg-card p-5 shadow-card">
                      <p className="font-medium">{t.name}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {t.level && <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs text-primary-foreground">{t.level}</span>}
                        {t.tags.slice(1).map((tag) => <span key={tag} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs">{tag}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
