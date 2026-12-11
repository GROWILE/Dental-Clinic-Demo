import { createFileRoute } from "@tanstack/react-router";
import about from "@/assets/about.png.asset.json";
import team from "@/assets/g4.png.asset.json";
import { CtaBand, PageHero } from "@/components/site/Sections";

const STATS = [["15+", "Years of care"], ["10k+", "Happy patients"], ["6", "Specialists"], ["4.9", "Google rating"]];

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Us — Dentora Dental Clinic" },
    { name: "description", content: "Meet the Dentora team: experienced dentists using modern technology for gentle care since 2010." },
    { property: "og:title", content: "About Dentora Dental Clinic" },
    { property: "og:description", content: "Gentle, modern dental care since 2010." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Your trusted" accent="dental family" text="Since 2010, Dentora has been helping Chennai smile with honest advice, gentle hands and modern technology." />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <img src={about.url} alt="Dentist treating a patient" width={1536} height={1024} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
        <div>
          <h2 className="text-4xl font-semibold">Our story</h2>
          <p className="mt-5 text-muted-foreground">Dentora began with one chair and a simple promise: treat every patient like family. Today our team of specialists offers complete dental care, from preventive check-ups to implants and smile design.</p>
          <p className="mt-4 text-muted-foreground">We explain every option clearly, keep pricing transparent, and never recommend treatment you don't need.</p>
        </div>
      </section>
      <section className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-5 px-5 md:grid-cols-4">
        {STATS.map(([n, l]) => (
          <div key={l} className="rounded-3xl border border-border bg-card p-7 text-center shadow-soft">
            <p className="font-heading text-4xl font-semibold text-primary">{n}</p>
            <p className="mt-1 text-sm text-muted-foreground">{l}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto mt-20 grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="md:order-2"><img src={team.url} alt="The Dentora dental team" width={1312} height={1199} loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" /></div>
        <div>
          <h2 className="text-4xl font-semibold">Our mission</h2>
          <p className="mt-5 text-muted-foreground">To make quality dental care comfortable, affordable and stress-free, so every patient leaves with a healthier, more confident smile.</p>
          <ul className="mt-6 space-y-3 text-foreground/85">
            {["Sterilisation to international standards", "Digital X-rays with minimal radiation", "Pain-free, patient-first approach"].map((t) => <li key={t} className="flex gap-3"><span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />{t}</li>)}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
