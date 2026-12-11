import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, MonitorSmartphone, ShieldCheck, Smile } from "lucide-react";
import hero from "@/assets/hero.png.asset.json";
import about from "@/assets/about.png.asset.json";
import { CtaBand, Eyebrow, ReviewGrid, ServiceGrid } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dentora Dental Clinic — Healthy Smile, Happier You" },
      { name: "description", content: "Expert dental care with a personal touch in Chennai. Book your appointment at Dentora today." },
      { property: "og:title", content: "Dentora Dental Clinic" },
      { property: "og:description", content: "Expert dental care with a personal touch for a brighter, healthier smile." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute -right-40 -top-20 size-[38rem] rounded-full bg-secondary/80 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold text-primary">Modern Dental Care</span>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.05] md:text-7xl">Healthy Smile,<br /><em className="font-normal text-primary">Happier You</em></h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">Expert dental care with a personal touch for a brighter, healthier smile.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-soft transition hover:opacity-90">Book Appointment <ArrowRight className="size-4" /></Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 font-semibold text-primary transition hover:bg-secondary">Our Services</Link>
            </div>
            <div className="mt-10 flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary"><Smile className="size-5" /></span>
              <p className="text-sm"><b className="font-semibold">10k+ Happy Patients</b><br /><span className="text-muted-foreground">Trusted since 2010</span></p>
            </div>
          </div>
          <div className="relative">
            <p className="absolute left-0 top-4 z-10 -rotate-12 font-heading text-2xl italic text-primary">Smile with confidence</p>
            <img src={hero.url} alt="Glossy white tooth illustration with a soft glow" width={1254} height={1254} fetchPriority="high" className="mx-auto w-full max-w-md rounded-[3rem]" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <Eyebrow>Our Services</Eyebrow>
        <h2 className="mt-4 text-center text-4xl font-semibold">Comprehensive Dental Care</h2>
        <div className="mt-12"><ServiceGrid limit={4} /></div>
        <div className="mt-8 text-center"><Link to="/services" className="inline-flex items-center gap-2 font-semibold text-primary">View all services <ArrowRight className="size-4" /></Link></div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_1fr]">
        <div className="relative">
          <img src={about.url} alt="Dentist examining a smiling patient" width={1536} height={1024} loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft" />
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-card px-5 py-4 shadow-soft">
            <ShieldCheck className="size-8 text-primary" />
            <p className="text-sm"><b>Safe & Trusted</b><br /><span className="text-muted-foreground">Since 2010</span></p>
          </div>
        </div>
        <div>
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold text-primary">About Dentora</span>
          <h2 className="mt-5 text-4xl font-semibold md:text-5xl">Your Trusted <em className="font-normal text-primary">Dental Clinic</em></h2>
          <p className="mt-5 text-muted-foreground">We combine advanced technology with personalised care to give you the best dental experience possible.</p>
          <ul className="mt-7 space-y-4">
            {[[Award, "Experienced Team", "Over 15 years"], [MonitorSmartphone, "Modern Technology", "Digital X-rays & 3D scans"], [Smile, "Comfortable Environment", "Relax, you're in good hands"]].map(([I, t, d]) => {
              const Icon = I as typeof Award;
              return (<li key={t as string} className="flex items-center gap-4"><span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="size-5" /></span><p className="text-sm"><b>{t as string}</b><br /><span className="text-muted-foreground">{d as string}</span></p></li>);
            })}
          </ul>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Learn More <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <Eyebrow>Testimonials</Eyebrow>
        <h2 className="mt-4 text-center text-4xl font-semibold">What Our Patients Say</h2>
        <div className="mt-12"><ReviewGrid limit={3} /></div>
      </section>
      <CtaBand />
    </>
  );
}
