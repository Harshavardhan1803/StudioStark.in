import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/components/site/meta";
import { SectionHeading } from "@/components/site/Reveal";
import { toolCategories, type Tool } from "@/data/tools";

export const Route = createFileRoute("/tools")({
  validateSearch: (search: Record<string, unknown>): { cat?: string } =>
    typeof search["cat"] === "string" ? { cat: search["cat"] } : {},
  head: () => pageMeta("Tools & Technologies", "The AI, design, video, web and 3D tools used at Studio Stark."),
  component: Tools,
});

function Logo({ tool, i }: { tool: Tool; i: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className="group flex min-w-0 flex-col items-center gap-3 text-center"
    >
      <div className={i % 4 === 1 ? "animate-float" : undefined} style={{ animationDelay: `${(i % 3) * 0.8}s` }}>
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-card shadow-card transition-all duration-300 group-hover:scale-110 group-hover:shadow-soft md:h-24 md:w-24">
          {failed ? (
            <span className="font-serif text-2xl text-primary">{tool.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
          ) : (
            <img src={tool.logo} alt={`${tool.name} logo`} loading="lazy" width={56} height={56} onError={() => setFailed(true)} className="h-11 w-11 object-contain md:h-14 md:w-14" />
          )}
        </div>
      </div>
      <p className="text-sm text-foreground">{tool.name}</p>
    </motion.li>
  );
}

function Tools() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = toolCategories.find((c) => c.id === search.cat) ?? toolCategories[0];
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <SectionHeading eyebrow="Tools & Technologies" title="The toolkit." text="Software and AI tools across five disciplines." />
      <div className="mt-12 flex gap-2 overflow-x-auto pb-2">
        {toolCategories.map((c) => (
          <Button key={c.id} variant="ghost" aria-pressed={c.id === active.id} onClick={() => navigate({ search: { cat: c.id }, replace: true })}
            className={`press h-auto shrink-0 rounded-full px-5 py-3 text-sm ${c.id === active.id ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`}>
            {c.label}
          </Button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.ul key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {active.tools.map((t, i) => <Logo key={t.name} tool={t} i={i} />)}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}
