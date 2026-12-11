import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import g1 from "@/assets/g1.png.asset.json";
import g2 from "@/assets/g2.png.asset.json";
import g3 from "@/assets/g3.png.asset.json";
import g4 from "@/assets/g4.png.asset.json";
import about from "@/assets/about.png.asset.json";
import hero from "@/assets/hero.png.asset.json";
import { CtaBand, PageHero } from "@/components/site/Sections";

const PHOTOS = [
  { src: g1.url, alt: "Clinic reception area", w: 1536, h: 1024 },
  { src: g2.url, alt: "Modern treatment room", w: 1312, h: 1199 },
  { src: g3.url, alt: "Bright smile after whitening", w: 1312, h: 1199 },
  { src: about.url, alt: "Dentist with a patient", w: 1536, h: 1024 },
  { src: g4.url, alt: "Our dental team", w: 1312, h: 1199 },
  { src: hero.url, alt: "Healthy tooth illustration", w: 1254, h: 1254 },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [
    { title: "Gallery — Dentora Dental Clinic" },
    { name: "description", content: "Take a look inside Dentora: our clinic, treatment rooms, team and happy smiles." },
    { property: "og:title", content: "Gallery — Dentora" },
    { property: "og:description", content: "Inside our modern dental clinic." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Gallery,
});

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const current = open === null ? undefined : PHOTOS[open];
  return (
    <>
      <PageHero eyebrow="Gallery" title="A look" accent="inside" text="Calm spaces, modern equipment and the smiles that make our day." />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {PHOTOS.map((p, i) => (
          <button key={p.alt} onClick={() => setOpen(i)} className="group overflow-hidden rounded-3xl shadow-soft" aria-label={`View ${p.alt}`}>
            <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
          </button>
        ))}
      </section>
      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.alt} onClick={() => setOpen(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-5">
          <button className="absolute right-5 top-5 rounded-full bg-background p-2 text-primary" aria-label="Close"><X /></button>
          <img src={current.src} alt={current.alt} className="max-h-[85vh] max-w-full rounded-2xl" />
        </div>
      )}
      <CtaBand />
    </>
  );
}
