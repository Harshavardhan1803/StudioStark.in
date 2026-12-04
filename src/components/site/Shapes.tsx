/** Organic floating "3D" shapes drawn with gradients — light on performance. */
export function Shapes({ variant = "hero" }: { variant?: "hero" | "soft" }) {
  if (variant === "soft") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="orb-light animate-float absolute -right-16 top-10 h-56 w-56 opacity-70" />
        <div className="orb animate-float absolute -left-10 bottom-10 h-24 w-24 opacity-60 [animation-delay:-3s]" />
      </div>
    );
  }
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="orb animate-float absolute left-[4%] top-[18%] h-20 w-20 md:h-28 md:w-28" />
      <div className="orb-light animate-float absolute right-[6%] top-[8%] h-40 w-40 [animation-delay:-2s] md:h-64 md:w-64" />
      <div className="orb animate-float absolute bottom-[10%] right-[38%] h-12 w-12 [animation-delay:-5s]" />
      <div className="animate-float absolute bottom-[18%] left-[40%] h-24 w-40 rotate-12 rounded-[50%_50%_45%_55%/60%_40%_60%_40%] bg-accent/70 shadow-soft [animation-delay:-4s]" />
      <div className="animate-float absolute right-[2%] bottom-[24%] h-16 w-28 -rotate-12 rounded-full border-[10px] border-accent/80 [animation-delay:-6s]" />
    </div>
  );
}
