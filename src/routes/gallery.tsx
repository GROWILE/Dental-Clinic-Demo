import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { CtaBand, PageHero } from "@/components/site/Sections";

const PHOTOS = [
  { src: "/gallery-reception.jpg", alt: "Dental clinic reception", w: 736, h: 1104 },
  { src: "/gallery-waiting-room.jpg", alt: "Dental clinic waiting room", w: 736, h: 981 },
  { src: "/gallery-treatment-room.jpg", alt: "Modern dental treatment room", w: 736, h: 981 },
  { src: "/gallery-clinic.jpg", alt: "Contemporary dental clinic", w: 736, h: 981 },
  { src: "/gallery-operatory.jpg", alt: "Dental operatory", w: 736, h: 981 },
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
          <button key={p.alt} onClick={() => setOpen(i)} className="group overflow-hidden rounded-[10%] shadow-soft" aria-label={`View ${p.alt}`}>
            <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" className="aspect-[4/3] w-full rounded-[10%] object-contain transition duration-500 group-hover:scale-105" />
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
