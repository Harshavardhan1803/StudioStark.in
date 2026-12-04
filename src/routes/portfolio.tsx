import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ComingSoon, ProjectCard } from "@/components/site/ProjectCard";
import { ProjectDialog } from "@/components/site/ProjectDialog";
import { SectionHeading } from "@/components/site/Reveal";
import { galleries } from "@/data/portfolio";
import type { Project } from "@/data/types";

export const Route = createFileRoute("/portfolio")({
  validateSearch: (search: Record<string, unknown>): { gallery?: string; sub?: string } => {
    const out: { gallery?: string; sub?: string } = {};
    if (typeof search["gallery"] === "string") out.gallery = search["gallery"];
    if (typeof search["sub"] === "string") out.sub = search["sub"];
    return out;
  },
  head: () => ({
    meta: [
      { title: "Portfolio — Studio Stark" },
      { name: "description", content: "Video editing, AI video, photography, design and marketing work by Studio Stark." },
      { property: "og:title", content: "Portfolio — Studio Stark" },
      { property: "og:description", content: "Video editing, AI video, photography, design and marketing work by Studio Stark." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState<Project | null>(null);
  const gallery = galleries.find((g) => g.id === search.gallery) ?? galleries[0]!;
  const sub = search.sub && gallery.subcategories.includes(search.sub) ? search.sub : "All";
  const visible = sub === "All" ? gallery.projects : gallery.projects.filter((p) => p.subcategory === sub);
  const emptySubs = sub === "All" ? gallery.subcategories.filter((s) => !gallery.projects.some((p) => p.subcategory === s)) : visible.length ? [] : [sub];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <SectionHeading eyebrow="Portfolio" title="The work." text="Choose a gallery, then filter by discipline. Open any project for full details." />

      <div className="mt-12 flex gap-2 overflow-x-auto pb-2">
        {galleries.map((g) => (
          <button key={g.id} onClick={() => navigate({ search: { gallery: g.id } })}
            className={`shrink-0 rounded-full px-5 py-3 text-sm transition-colors ${g.id === gallery.id ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`}>
            <span className="mr-2 font-serif">{g.letter}</span>{g.title}
          </button>
        ))}
      </div>

      <div className="mt-10 rounded-[2rem] bg-secondary/60 p-6 md:p-10">
        <h2 className="text-3xl md:text-5xl">{gallery.title}</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">{gallery.blurb}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {["All", ...gallery.subcategories].map((s) => (
            <button key={s} onClick={() => navigate({ search: s === "All" ? { gallery: gallery.id } : { gallery: gallery.id, sub: s } })}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${s === sub ? "border-primary bg-background text-foreground" : "border-transparent text-muted-foreground hover:bg-background/60"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => <ProjectCard key={p.id} project={p} onOpen={setOpen} />)}
        </AnimatePresence>
        {emptySubs.map((s) => <ComingSoon key={s} label={s} />)}
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </div>
  );
}
