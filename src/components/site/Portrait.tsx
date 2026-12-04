import { User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/siteConfig";

/** Shows public/media/portrait.jpg; falls back to a clean placeholder until you add it. */
export function Portrait({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // The image may fail before the page is interactive, so check once on mount too.
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <div className={`relative overflow-hidden rounded-[2.5rem] bg-secondary shadow-soft ${className}`}>
      {!failed ? (
        <img
          ref={img}
          src={siteConfig.portrait}
          alt={siteConfig.ownerName ? `Portrait of ${siteConfig.ownerName}` : "Studio Stark portrait"}
          className="h-full w-full object-cover"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted-foreground">
          <User className="h-16 w-16" strokeWidth={1} />
          <p className="px-6 text-center text-sm">Add your portrait at<br /><code>public/media/portrait.jpg</code></p>
        </div>
      )}
    </div>
  );
}
