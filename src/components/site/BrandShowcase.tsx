import type { BrandShowcase } from "@/data/types";

function Label({ children }: { children: string }) {
  return <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">{children}</h4>;
}

export function BrandShowcaseView({ showcase, title }: { showcase: BrandShowcase; title: string }) {
  // The first gallery image (logo) is the dialog's cover, so it is not repeated here.
  const rest = showcase.gallery.slice(1).filter((g) => !g.portrait);
  const posters = showcase.gallery.slice(1).filter((g) => g.portrait);
  return (
    <div className="space-y-10 border-t border-border pt-8">
      <p className="rounded-2xl bg-secondary px-4 py-3 text-sm text-muted-foreground">{showcase.note}</p>

      {(showcase.tagline || showcase.personality) && (
        <div className="grid gap-6 sm:grid-cols-2">
          {showcase.tagline && <div><Label>Tagline</Label><p className="font-serif text-3xl italic text-foreground">{showcase.tagline}</p></div>}
          {showcase.personality && (
            <div><Label>Personality</Label>
              <div className="flex flex-wrap gap-2">{showcase.personality.map((p) => <span key={p} className="rounded-full border border-border px-3 py-1 text-sm">{p}</span>)}</div>
            </div>
          )}
        </div>
      )}

      <div><Label>Brand colours</Label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {showcase.palette.map((c) => (
            <div key={c.hex} className="flex aspect-[3/2] flex-col justify-end rounded-2xl border border-border p-4" style={{ backgroundColor: c.hex, color: c.ink }}>
              <p className="font-serif text-lg">{c.name}</p>
              <p className="text-xs uppercase tracking-widest opacity-80">{c.hex}</p>
            </div>
          ))}
        </div>
      </div>

      <div><Label>Typography</Label>
        <div className="grid gap-3 sm:grid-cols-2">
          {showcase.typography.map((t) => (
            <div key={t.role} className="min-w-0 rounded-2xl p-6" style={{ backgroundColor: showcase.palette[0]?.hex, color: showcase.palette[1]?.hex }}>
              <p className="text-xs uppercase tracking-[0.2em] opacity-70">{t.role}</p>
              <p className={t.style === "serif" ? "mt-3 break-words font-serif text-4xl tracking-[0.3em]" : "mt-3 break-words font-sans text-3xl"}>{t.sample}</p>
              <p className="mt-3 text-sm opacity-80">{t.family}</p>
            </div>
          ))}
        </div>
      </div>

      {rest.map((g) => (
        <figure key={g.src}><Label>{g.caption.split(" — ")[0] ?? title}</Label>
          <img src={g.src} alt={g.alt} loading="lazy" width={1472} height={1104} className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <figcaption className="mt-2 text-sm text-muted-foreground">{g.caption}</figcaption>
        </figure>
      ))}

      {posters.length > 0 && (
        <div><Label>Posters</Label>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {posters.map((g) => (
              <figure key={g.src} className="min-w-0">
                <img src={g.src} alt={g.alt} loading="lazy" width={1104} height={1472} className="aspect-[3/4] w-full rounded-2xl object-cover" />
                <figcaption className="mt-2 text-sm text-muted-foreground">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
