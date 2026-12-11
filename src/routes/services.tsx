import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, ServiceGrid } from "@/components/site/Sections";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [
    { title: "Dental Services — Dentora Dental Clinic" },
    { name: "description", content: "General dentistry, braces, implants, whitening, root canal and kids dentistry at Dentora." },
    { property: "og:title", content: "Dental Services — Dentora" },
    { property: "og:description", content: "Complete dental care for the whole family under one roof." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Our Services" title="Care for every" accent="smile" text="From routine check-ups to complete smile makeovers, everything your family needs under one roof." />
      <section className="mx-auto max-w-6xl px-5"><ServiceGrid detailed /></section>
      <CtaBand />
    </>
  ),
});
