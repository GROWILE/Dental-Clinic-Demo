import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, Menu, X } from "lucide-react";
import { CLINIC } from "./data";
import { ToothIcon } from "./icons";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-primary">
      <ToothIcon className="size-8" />
      <span className="font-heading text-2xl font-semibold">{CLINIC.name}</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
              className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "bg-primary text-primary-foreground hover:text-primary-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90 sm:inline-flex">
          <CalendarDays className="size-4" /> Book Appointment
        </Link>
        <button className="rounded-full p-2 text-primary lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 pb-5 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
              className="block border-b border-border/60 py-3 font-medium" activeProps={{ className: "text-primary" }}>
              {n.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="mt-4 flex justify-center rounded-full bg-primary py-3 font-semibold text-primary-foreground">Book Appointment</Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">{CLINIC.tagline} Gentle, modern dental care for the whole family.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {NAV.map((n) => (<li key={n.to}><Link to={n.to} className="hover:text-primary">{n.label}</Link></li>))}
          </ul>
        </div>
        <div className="text-sm text-muted-foreground">
          <h3 className="text-lg font-semibold text-foreground">Visit us</h3>
          <p className="mt-3">{CLINIC.address}</p>
          <p className="mt-2"><a href={`tel:${CLINIC.phoneRaw}`} className="hover:text-primary">{CLINIC.phone}</a></p>
          <p><a href={`mailto:${CLINIC.email}`} className="hover:text-primary">{CLINIC.email}</a></p>
        </div>
      </div>
      <p className="border-t border-border py-5 text-center text-xs text-muted-foreground">© 2026 {CLINIC.name} Dental Clinic. All rights reserved. Design &amp; Developed by <a href="https://growile.com/" target="_blank" rel="noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">Growile</a>.</p>
    </footer>
  );
}
