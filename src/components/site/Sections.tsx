import { Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import type { ReactNode } from "react";
import { REVIEWS, SERVICES } from "./data";
import { ServiceIcon, ToothIcon } from "./icons";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-primary"><span className="h-px w-8 bg-primary/40" />{children}<span className="h-px w-8 bg-primary/40" /></p>;
}

export function PageHero({ eyebrow, title, accent, text }: { eyebrow: string; title: string; accent: string; text: string }) {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto max-w-3xl px-5 py-20 text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 text-5xl font-semibold text-foreground md:text-6xl">{title} <em className="font-normal text-primary">{accent}</em></h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}

export function ServiceGrid({ limit, detailed }: { limit?: number; detailed?: boolean }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${limit === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {list.map((s) => (
        <article key={s.title} className="group flex flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors hover:bg-primary hover:text-primary-foreground">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary-foreground group-hover:text-primary"><ServiceIcon name={s.icon} className="size-8" /></span>
          <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-primary-foreground/80">{detailed ? s.long : s.short}</p>
          <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-primary-foreground" aria-label={`Book ${s.title}`}>
            Book now <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function Stars({ n }: { n: number }) {
  return <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>{[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`size-4 ${i <= n ? "fill-star text-star" : "text-border"}`} />)}</div>;
}

export function ReviewGrid({ limit }: { limit?: number }) {
  const list = limit ? REVIEWS.slice(0, limit) : REVIEWS;
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {list.map((r) => (
        <figure key={r.name} className="group flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition-colors hover:bg-primary hover:text-primary-foreground">
          <span className="font-heading text-5xl leading-none text-primary/40">“</span>
          <blockquote className="mt-1 flex-1 text-foreground/85 transition-colors group-hover:text-primary-foreground/90">{r.text}</blockquote>
          <figcaption className="mt-6 flex items-center justify-between gap-3">
            <span className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-secondary font-heading font-semibold text-primary transition-colors group-hover:bg-primary-foreground group-hover:text-primary">{r.name[0]}</span>
              <span className="font-semibold">{r.name}</span>
            </span>
            <Stars n={r.rating} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-5">
      <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-[2rem] bg-primary px-8 py-12 text-primary-foreground md:flex-row md:px-14">
        <ToothIcon className="size-16 shrink-0 opacity-90" />
        <div className="flex-1 text-center md:border-l md:border-primary-foreground/25 md:pl-8 md:text-left">
          <h2 className="text-3xl font-semibold">Ready to get your perfect smile?</h2>
          <p className="mt-2 text-primary-foreground/80">Book your appointment today and take the first step towards a healthier smile.</p>
        </div>
        <Link to="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-background px-6 py-3 font-semibold text-primary transition hover:opacity-90">Book Appointment <ArrowRight className="size-4" /></Link>
      </div>
    </section>
  );
}
