import { describe, expect, it } from "vitest";

import { contactLinks } from "@/components/site/ContactLinks";
import { siteConfig } from "@/data/siteConfig";

describe("Contact details", () => {
  it("offers the email, Instagram and LinkedIn the user supplied", () => {
    const byLabel: Record<string, { href: string; value: string }> = {};
    for (const link of contactLinks()) byLabel[link.label] = link;

    expect(byLabel["Email"]?.href).toBe("mailto:harshacreations14@gmail.com");
    expect(byLabel["Instagram"]?.href).toBe("https://www.instagram.com/_stark_ig._/");
    expect(byLabel["Instagram"]?.value).toBe("@_stark_ig._");
    expect(byLabel["LinkedIn"]?.href).toBe("https://www.linkedin.com/in/harsha-vardhan-321300312/");
    expect(byLabel["LinkedIn"]?.value).toBe("/in/harsha-vardhan-321300312");
    expect(byLabel["WhatsApp"]).toBeUndefined();
  });

  it("states the open-to cities and the page copy", () => {
    expect(siteConfig.location).toContain("Chennai");
    expect(siteConfig.location).toContain("Bengaluru");
    expect(siteConfig.location).toContain("Hyderabad");
    expect(siteConfig.contactPage.heading).toBe("Let’s Create Something Together.");
    expect(siteConfig.contactPage.closing).toBe("Let’s turn ideas into visual stories.");
  });
});
