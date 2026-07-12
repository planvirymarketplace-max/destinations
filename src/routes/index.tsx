import { createFileRoute, Link } from "@tanstack/react-router";
import { CONTINENTS } from "@/data/destinations";
import { DestinationSearch } from "@/components/DestinationSearch";
import { PageShell } from "@/components/SiteChrome";
import { BookingWidget } from "@/components/BookingWidget";
import { Star, Users, Compass } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Planviry — Premium Global Travel Booking & Guides" },
      {
        name: "description",
        content:
          "Book flights, hotels, vacation rentals, cars, trains, buses, and cruises. Explore curated city guides across nine continents.",
      },
      { property: "og:title", content: "Planviry — Premium Global Travel Booking & Guides" },
      {
        property: "og:description",
        content:
          "Book flights, hotels, vacation rentals, cars, trains, buses, and cruises. Explore curated city guides across nine continents.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell bgClass="bg-white">
      {/* Masthead / hero */}
      <section className="border-b-4 border-ink">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-12">
          <div className="flex items-center justify-between label-mono text-muted-foreground">
            <span>Vol. I · Issue 01</span>
            <span>Planviry Travel Navigator</span>
            <span>
              {new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
          <h1 className="mt-8 font-display text-6xl md:text-8xl leading-[0.95] tracking-tight">
            Planviry travel guide,
            <br />
            <span className="italic">at your service</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Book flights, luxury hotels, vacation rentals, rental cars, train tickets, buses, and
            oceanic cruises in one integrated experience.
          </p>

          {/* Main Booking Panel */}
          <div className="mt-12">
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* Continents grid */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-end justify-between border-b-2 border-ink pb-3">
          <h2 className="font-display text-3xl md:text-4xl">Browse by continent</h2>
          <Link to="/destinations" className="label-mono hover:underline underline-offset-4">
            All destinations →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {[...CONTINENTS]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((cont, i) => (
              <Link
                key={cont.slug}
                to="/destinations/$continent"
                params={{ continent: cont.slug }}
                className={`group flex flex-col justify-between border-ink p-6 min-h-[220px] border-b border-r ${i % 3 === 2 ? "lg:border-r-0" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <span className="label-mono text-muted-foreground">
                    No. {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="label-mono text-muted-foreground">
                    {cont.countries.length} countries
                  </span>
                </div>
                <div>
                  <div className="font-display text-4xl md:text-5xl tracking-tight group-hover:text-accent transition-colors">
                    {cont.name}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground max-w-sm">{cont.blurb}</p>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* Agents & Packages highlight section */}
      <section id="agents-packages" className="border-t-4 border-ink bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink pb-4 mb-10 gap-4">
            <div>
              <span className="label-mono uppercase text-xs tracking-wider text-accent font-bold">
                Featured Selections
              </span>
              <h2 className="font-display text-4xl md:text-5xl mt-1">
                Curated Travel Experts &amp; Packages
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-md md:text-right">
              Connect directly with verified Planviry agents or reserve an all-inclusive travel
              package tailored to your itinerary.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left side: Agents Grid */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center justify-between border-b border-ink/20 pb-2">
                <h3 className="label-mono uppercase tracking-wider text-xs font-bold text-ink flex items-center gap-2">
                  <Users className="w-4 h-4 text-accent" /> Verified Travel Advisors
                </h3>
                <span className="text-xs label-mono text-muted-foreground">Direct connection</span>
              </div>

              <div className="grid gap-6">
                {[
                  {
                    name: "Sophia Vance",
                    role: "Senior Rail & Continental Expert",
                    specialty: "European Sleeper Trains & Historical Routes",
                    rating: "4.9",
                    reviews: 142,
                    image:
                      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
                  },
                  {
                    name: "Marcus Chen",
                    role: "Island & Coastal Specialist",
                    specialty: "Mediterranean Cruising & Luxury Beach Stays",
                    rating: "4.8",
                    reviews: 98,
                    image:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
                  },
                  {
                    name: "Elena Rostova",
                    role: "Polar & Wilderness Planner",
                    specialty: "Nordic Safaris, Scenic Cabins & Self-Drives",
                    rating: "5.0",
                    reviews: 84,
                    image:
                      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
                  },
                ].map((agent, i) => (
                  <div
                    key={i}
                    className="flex gap-4 p-4 border-2 border-ink bg-paper shadow-brutal hover:-translate-y-0.5 transition-all"
                  >
                    <img
                      src={agent.image}
                      alt={agent.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-cover border-2 border-ink grayscale"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-display text-lg font-bold truncate">{agent.name}</h4>
                        <div className="flex items-center gap-1 shrink-0 bg-ink text-paper px-1.5 py-0.5 text-[10px] font-mono">
                          <Star className="w-3 h-3 fill-accent text-accent" />
                          <span>{agent.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs font-semibold text-accent label-mono mt-0.5">
                        {agent.role}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-1 italic font-sans">
                        Specializes in {agent.specialty}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-[11px] label-mono">
                        <span className="text-muted-foreground">
                          {agent.reviews} successful itineraries
                        </span>
                        <a
                          href="#contact"
                          className="text-ink hover:text-accent font-bold underline underline-offset-2"
                        >
                          Consult Expert →
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Packages Grid */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between border-b border-ink/20 pb-2">
                <h3 className="label-mono uppercase tracking-wider text-xs font-bold text-ink flex items-center gap-2">
                  <Compass className="w-4 h-4 text-accent" /> Exclusive Member Packages
                </h3>
                <span className="text-xs label-mono text-muted-foreground">
                  Curated itineraries
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Twelve Nights on the Sleeper Trains of Europe",
                    destination: "Kraków to Lisbon by rail, fully booked",
                    price: "$1,450",
                    days: "12 Days",
                    type: "Rail Journey",
                    image:
                      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&auto=format&fit=crop&q=80",
                    badge: "Best Seller",
                  },
                  {
                    title: "Morocco, From the Medina Outward",
                    destination: "Nine days, three riads & private driver",
                    price: "$1,890",
                    days: "9 Days",
                    type: "Cultural Tour",
                    image:
                      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=400&auto=format&fit=crop&q=80",
                    badge: "Highly Rated",
                  },
                ].map((pkg, i) => (
                  <article
                    key={i}
                    className="border-2 border-ink bg-paper shadow-brutal hover:-translate-y-1 transition-all flex flex-col h-full"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-ink">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                      />
                      <span className="absolute top-2 left-2 bg-accent text-paper px-2 py-0.5 text-[10px] label-mono uppercase font-bold tracking-wider">
                        {pkg.badge}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-[11px] label-mono text-muted-foreground mb-1.5">
                          <span>{pkg.type}</span>
                          <span>{pkg.days}</span>
                        </div>
                        <h4 className="font-display text-xl leading-tight hover:text-accent cursor-pointer">
                          {pkg.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                          {pkg.destination}
                        </p>
                      </div>
                      <div className="mt-6 pt-3 border-t border-ink/10 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] label-mono text-muted-foreground leading-none">
                            FROM
                          </div>
                          <div className="font-display text-2xl font-bold">{pkg.price}</div>
                        </div>
                        <button className="border-2 border-ink px-3 py-1.5 label-mono text-xs hover:bg-ink hover:text-paper transition-all cursor-pointer select-none">
                          View Deal
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
