import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/data/types";
import { canShowComparison } from "@/data/projectRules";
import { BeforeAfter } from "./BeforeAfter";
import { BrandShowcaseView } from "./BrandShowcase";

export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={!!project} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto rounded-3xl bg-card p-0 duration-500 data-[state=open]:zoom-in-90 data-[state=open]:slide-in-from-bottom-4">
        {project && (
          <>
            <div className="bg-secondary">
              {canShowComparison(project) && project.before && project.after ? (
                <BeforeAfter before={project.before} after={project.after} alt={project.title} />
              ) : project.projectType === "video" && project.media ? (
                <video src={project.media} poster={project.thumbnail} controls playsInline preload="metadata" className="aspect-video w-full bg-primary" />
              ) : project.media || project.thumbnail ? (
                <img src={project.media ?? project.thumbnail} alt={project.title} className="w-full object-contain" />
              ) : null}
            </div>
            <div className="space-y-6 p-8">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{project.subcategory}</p>
                <DialogTitle className="mt-2 font-serif text-3xl font-normal md:text-4xl">{project.title}</DialogTitle>
                <DialogDescription className="mt-3 text-base">{project.description}</DialogDescription>
              </div>
              {project.showcase && <BrandShowcaseView showcase={project.showcase} title={project.title} />}
              {project.tools.length > 0 && (
                <div>
                  <h4 className="mb-2 text-sm font-medium">Software & tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-sm">{t}</span>)}
                  </div>
                </div>
              )}
              {project.workflow && (
                <div><h4 className="mb-2 text-sm font-medium">Production workflow</h4><p className="text-sm text-muted-foreground">{project.workflow}</p></div>
              )}
              {project.details && (
                <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {Object.entries(project.details).map(([k, v]) => (
                    <div key={k}><dt className="text-xs uppercase tracking-wider text-muted-foreground">{k}</dt><dd className="mt-1">{v}</dd></div>
                  ))}
                </dl>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
