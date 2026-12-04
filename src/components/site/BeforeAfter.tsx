import { useState } from "react";

export function BeforeAfter({ before, after, alt }: { before: string; after: string; alt: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-muted select-none">
      <img src={after} alt={`${alt} — after`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={`${alt} — before`} className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary-foreground" style={{ left: `${pos}%` }} />
      <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-xs">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-background/85 px-3 py-1 text-xs">After</span>
      <input
        type="range" min={0} max={100} value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Before and after comparison"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
