import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, ReviewGrid, Stars } from "@/components/site/Sections";

export const Route = createFileRoute("/reviews")({
  head: () => ({ meta: [
    { title: "Patient Reviews — Dentora Dental Clinic" },
    { name: "description", content: "Read what our patients say about their experience at Dentora Dental Clinic." },
    { property: "og:title", content: "Patient Reviews — Dentora" },
    { property: "og:description", content: "Rated 4.9 by thousands of happy patients." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (
    <>
      <PageHero eyebrow="Reviews" title="What our patients" accent="say" text="Real words from the families who trust us with their smiles." />
      <div className="-mt-8 mb-12 flex flex-col items-center gap-2">
        <Stars n={5} />
        <p className="text-sm text-muted-foreground"><b className="text-foreground">4.9 / 5</b> average from 1,200+ reviews</p>
      </div>
      <section className="mx-auto max-w-6xl px-5"><ReviewGrid /></section>
      <CtaBand />
    </>
  ),
});
