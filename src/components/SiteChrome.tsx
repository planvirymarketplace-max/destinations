import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { DestinationSearch } from "./DestinationSearch";
import { SidebarControlCenter } from "./SidebarControlCenter";

export function SiteHeader({ compact = false, bgClass }: { compact?: boolean; bgClass?: string }) {
  return (
    <header className={`border-b-4 border-ink ${bgClass || "bg-paper"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link to="/" className="font-display text-2xl leading-none tracking-tight">
          Planviry<span className="text-accent">·</span>
        </Link>
        <nav className="hidden gap-6 label-mono md:flex">
          <Link to="/destinations" className="hover:underline underline-offset-4">
            Destinations
          </Link>
          <a href="#packages" className="hover:underline underline-offset-4">
            Packages
          </a>
          <a href="#journal" className="hover:underline underline-offset-4">
            Journal
          </a>
        </nav>
        <div className="hidden md:block w-72">
          {!compact && <DestinationSearch size="md" placeholder="Search…" />}
        </div>
      </div>
    </header>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="label-mono text-muted-foreground">
      {items.map((it, i) => (
        <span key={i}>
          {it.to ? (
            <Link to={it.to} className="hover:text-ink hover:underline underline-offset-4">
              {it.label}
            </Link>
          ) : (
            <span className="text-ink">{it.label}</span>
          )}
          {i < items.length - 1 && <span className="mx-2">/</span>}
        </span>
      ))}
    </nav>
  );
}

export function SiteFooter({ bgClass }: { bgClass?: string }) {
  return (
    <footer
      className={`mt-24 border-t-4 border-ink ${bgClass === "bg-white" ? "bg-white" : "bg-paper-warm"}`}
    >
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b-2 border-ink/20">
          {/* Main Info Column */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="font-display text-3xl leading-none tracking-tight block">
              Planviry<span className="text-accent">·</span>
            </Link>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed max-w-sm">
              A unified global platform for planning any event, anywhere. One booking. One payment.
              One itinerary.
            </p>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-5 md:col-span-8 gap-8">
            <div>
              <div className="label-mono uppercase tracking-wider text-xs font-bold mb-4 text-ink">
                Book
              </div>
              <ul className="space-y-2 text-sm font-sans">
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Concierge
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Plan
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Things to Do
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Food &amp; Drink
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Live Shows
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Travel
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Party
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Spaces
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Partners
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="label-mono uppercase tracking-wider text-xs font-bold mb-4 text-ink">
                Platform
              </div>
              <ul className="space-y-2 text-sm font-sans">
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Marketplace
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Plan Your Event
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Itinerary
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Unified Cart
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Search Partners
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    How it Works
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="label-mono uppercase tracking-wider text-xs font-bold mb-4 text-ink">
                For Partners
              </div>
              <ul className="space-y-2 text-sm font-sans">
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Partner Hub
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    List Your Business
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Partner Dashboard
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Marketing Tools
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Safety &amp; Security
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="label-mono uppercase tracking-wider text-xs font-bold mb-4 text-ink">
                Company
              </div>
              <ul className="space-y-2 text-sm font-sans">
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Our Vision
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Press Office
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="label-mono uppercase tracking-wider text-xs font-bold mb-4 text-ink">
                Discover
              </div>
              <ul className="space-y-2 text-sm font-sans">
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Popular Cities
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Popular Destinations
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    By Category
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    By Occasion
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    By Activity
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline hover:text-accent">
                    Find by Country
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 label-mono text-xs text-muted-foreground">
          <span>© 2026 Planviry Platform. All rights reserved.</span>
          <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center">
            <a href="#" className="hover:underline hover:text-ink">
              Legal Center
            </a>
            <span className="text-ink/10">|</span>
            <a href="#" className="hover:underline hover:text-ink">
              Privacy Policy
            </a>
            <span className="text-ink/10">|</span>
            <a href="#" className="hover:underline hover:text-ink">
              Terms of Service
            </a>
            <span className="text-ink/10">|</span>
            <a href="#" className="hover:underline hover:text-ink">
              Community Guidelines
            </a>
            <span className="text-ink/10">|</span>
            <a href="#" className="hover:underline hover:text-ink">
              AI Use Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({
  children,
  bgClass = "bg-paper",
}: {
  children: ReactNode;
  bgClass?: string;
}) {
  return (
    <div className={`min-h-screen flex flex-col sm:pl-16 ${bgClass} text-ink`}>
      <SidebarControlCenter />
      <SiteHeader compact={bgClass === "bg-white"} bgClass={bgClass} />
      <main className="flex-1">{children}</main>
      <SiteFooter bgClass={bgClass} />
    </div>
  );
}
