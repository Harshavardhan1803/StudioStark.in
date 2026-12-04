import { motion } from "framer-motion";
import { Image as ImageIcon, Play, Sparkles } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/data/types";

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  const vid = useRef<HTMLVideoElement>(null);
  const isVideo = project.projectType === "video";
  return (
    <motion.button
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      exit={{ opacity: 0, scale: 0.96 }}
      onClick={() => onOpen(project)}
      onMouseEnter={() => { void vid.current?.play().catch(() => {}); }}
      onMouseLeave={() => { if (vid.current) { vid.current.pause(); vid.current.currentTime = 0; } }}
      className="group overflow-hidden rounded-[1.75rem] bg-card text-left shadow-card transition-shadow duration-500 hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {isVideo && project.media && !project.thumbnail ? (
          <video ref={vid} src={project.media} muted playsInline preload="metadata" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : project.thumbnail ? (
          <img src={project.thumbnail} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground"><ImageIcon className="h-10 w-10" strokeWidth={1} /></div>
        )}
        {isVideo && (
          <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-primary">
            <Play className="h-4 w-4 fill-current" />
          </span>
        )}
      </div>
      <div className="p-6">
        <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground"><span aria-hidden className="h-px w-4 bg-accent transition-all duration-500 group-hover:w-8 group-hover:bg-primary" />{project.subcategory}</p>
        <h3 className="mt-2 text-2xl text-foreground">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
        {project.tools.length > 0 && (
          <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><Sparkles className="h-3 w-3" />{project.tools.slice(0, 3).join(" · ")}</p>
        )}
      </div>
    </motion.button>
  );
}

export function ComingSoon({ label }: { label: string }) {
  return (
    <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-dashed border-accent bg-secondary/50 p-6 text-center">
      <div className="orb-light h-14 w-14" />
      <p className="font-serif text-2xl text-foreground">Project coming soon</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
