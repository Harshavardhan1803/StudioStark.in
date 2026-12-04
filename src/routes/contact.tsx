import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { contactLinks } from "@/components/site/ContactLinks";
import { pageMeta } from "@/components/site/meta";
import { Reveal } from "@/components/site/Reveal";
import { Shapes } from "@/components/site/Shapes";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("Contact", "Start a collaboration with Studio Stark."),
  component: Contact,
});

function Contact() {
  const links = contactLinks();
  return (
    <div className="relative mx-auto max-w-7xl px-6 py-12">
      <Shapes variant="soft" />
      <Reveal className="relative max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">Contact</p>
        <h1 className="text-5xl leading-[1.02] md:text-7xl">Let’s make something worth watching.</h1>
        <p className="mt-6 text-lg text-muted-foreground">Have a film, a brand or an idea that needs shaping? I’d love to hear about it.</p>
      </Reveal>
      <div className="relative mt-14 grid gap-4 md:grid-cols-2">
        {links.length === 0 && (
          <p className="rounded-[2rem] border border-dashed border-accent bg-secondary/50 p-8 text-muted-foreground">Contact details coming soon.</p>
        )}
        {links.map(({ label, value, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-[2rem] bg-card p-8 shadow-card transition-transform hover:-translate-y-1">
            <span className="flex items-center gap-4"><Icon className="h-6 w-6 text-muted-foreground" /><span><span className="block font-serif text-2xl">{label}</span><span className="text-sm text-muted-foreground">{value}</span></span></span>
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        ))}
      </div>
    </div>
  );
}
