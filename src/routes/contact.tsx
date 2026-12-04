import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { contactLinks } from "@/components/site/ContactLinks";
import { pageMeta } from "@/components/site/meta";
import { Reveal } from "@/components/site/Reveal";
import { Shapes } from "@/components/site/Shapes";
import { siteConfig } from "@/data/siteConfig";

const copy = siteConfig.contactPage;

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("Contact", `${copy.intro} ${copy.openTo}`),
  component: Contact,
});

function Contact() {
  const links = contactLinks();
  return (
    <div className="relative mx-auto max-w-7xl px-6 py-12">
      <Shapes variant="soft" />
      <Reveal className="relative max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">Contact</p>
        <h1 className="text-5xl leading-[1.02] md:text-7xl">{copy.heading}</h1>
        <p className="mt-6 text-lg text-muted-foreground">{copy.intro}</p>
        <p className="mt-3 max-w-xl text-lg text-muted-foreground">{copy.openTo}</p>
      </Reveal>
      <div className="relative mt-14 grid gap-4 md:grid-cols-2">
        {links.length === 0 && (
          <p className="rounded-[2rem] border border-dashed border-accent bg-secondary/50 p-8 text-muted-foreground">
            Contact details coming soon.
          </p>
        )}
        {links.map(({ label, value, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-4 rounded-[2rem] bg-card p-8 shadow-card transition-transform hover:-translate-y-1"
          >
            <span className="flex min-w-0 items-center gap-4">
              <Icon className="h-6 w-6 shrink-0 text-muted-foreground" />
              <span className="min-w-0">
                <span className="block font-serif text-2xl">{label}</span>
                <span className="block truncate text-sm text-muted-foreground">{value}</span>
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        ))}
        {siteConfig.location && (
          <div className="flex items-center gap-4 rounded-[2rem] bg-secondary p-8">
            <MapPin className="h-6 w-6 shrink-0 text-muted-foreground" />
            <span>
              <span className="block font-serif text-2xl">Location</span>
              <span className="block text-sm text-muted-foreground">{siteConfig.location}</span>
            </span>
          </div>
        )}
      </div>
      <p className="relative mt-14 font-serif text-3xl italic text-muted-foreground md:text-4xl">{copy.closing}</p>
    </div>
  );
}
