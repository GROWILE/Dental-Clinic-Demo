import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { CLINIC, SERVICES } from "@/components/site/data";
import { PageHero } from "@/components/site/Sections";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact & Book Appointment — Dentora Dental Clinic" },
    { name: "description", content: "Book a dental appointment at Dentora, T. Nagar, Chennai. Call, WhatsApp or send a request." },
    { property: "og:title", content: "Book an Appointment — Dentora" },
    { property: "og:description", content: "Visit us in T. Nagar, Chennai or book online." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Contact,
});

const field = "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-hidden focus:border-primary focus:ring-2 focus:ring-ring/30";

function Contact() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    if (name.length < 2) return setError("Please enter your name.");
    if (!/^[+\d\s-]{8,15}$/.test(phone)) return setError("Please enter a valid phone number.");
    setError("");
    const msg = `Hello ${CLINIC.name}, I'd like to book an appointment.\nName: ${name}\nPhone: ${phone}\nService: ${f.get("service")}\nPreferred date: ${f.get("date") || "Any"}\n${f.get("message") ? `Note: ${f.get("message")}` : ""}`;
    window.open(`https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setSent(true);
  }
  const info = [
    [Phone, "Call us", <a href={`tel:${CLINIC.phoneRaw}`}>{CLINIC.phone}</a>],
    [Mail, "Email", <a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>],
    [MapPin, "Address", CLINIC.address],
    [Clock, "Hours", CLINIC.hours.map((h) => `${h.day}: ${h.time}`).join(" · ")],
  ] as const;
  return (
    <>
      <PageHero eyebrow="Contact" title="Book your" accent="visit" text="Send us your details and we'll confirm your appointment on WhatsApp." />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          {info.map(([Icon, t, v]) => (
            <div key={t} className="flex gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="size-5" /></span>
              <div className="min-w-0 text-sm"><p className="font-semibold">{t}</p><div className="mt-0.5 break-words text-muted-foreground">{v}</div></div>
            </div>
          ))}
          <iframe title="Clinic location map" loading="lazy" className="h-64 w-full rounded-3xl border border-border" src="https://www.google.com/maps?q=3%2F1713%2C+New+Guruvayurappan+nagar%2C+Vavipalayam%2C+Tirupur&output=embed" />
          <a href="https://maps.app.goo.gl/JiZfsDBVfSydEyX49" target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-primary underline-offset-4 hover:underline">Open location in Google Maps</a>
        </div>
        <form onSubmit={submit} noValidate className="rounded-[2rem] border border-border bg-card p-7 shadow-soft md:p-10">
          <h2 className="text-3xl font-semibold">Request an appointment</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium">Full name<input name="name" required maxLength={80} className={field} placeholder="Your name" /></label>
            <label className="text-sm font-medium">Phone number<input name="phone" type="tel" required maxLength={15} className={field} placeholder="98765 43210" /></label>
            <label className="text-sm font-medium">Service<select name="service" className={field}>{SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}</select></label>
            <label className="text-sm font-medium">Preferred date<input name="date" type="date" className={field} /></label>
            <label className="text-sm font-medium sm:col-span-2">Message (optional)<textarea name="message" rows={4} maxLength={500} className={field} placeholder="Tell us about your concern" /></label>
          </div>
          {error && <p role="alert" className="mt-4 text-sm font-medium text-destructive">{error}</p>}
          {sent && !error && <p role="status" className="mt-4 text-sm font-medium text-primary">WhatsApp opened with your request — just tap send and we'll confirm shortly.</p>}
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-soft transition hover:opacity-90">
            <Send className="size-4" /> Send via WhatsApp
          </button>
        </form>
      </section>
    </>
  );
}
