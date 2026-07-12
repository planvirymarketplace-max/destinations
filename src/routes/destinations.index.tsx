import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CONTINENTS } from "@/data/destinations";
import { DestinationSearch } from "@/components/DestinationSearch";
import { Breadcrumbs, PageShell } from "@/components/SiteChrome";

export const Route = createFileRoute("/destinations/")({
  head: () => ({
    meta: [
      { title: "Destinations — Planviry" },
      {
        name: "description",
        content: "The full Planviry directory: continents, countries and cities.",
      },
      { property: "og:title", content: "Destinations — Planviry" },
      { property: "og:url", content: "/destinations" },
    ],
    links: [{ rel: "canonical", href: "/destinations" }],
  }),
  component: Directory,
});

function Directory() {
  const [active, setActive] = useState<string>("all");
  const sortedContinents = [...CONTINENTS].sort((a, b) => a.name.localeCompare(b.name));
  const list = active === "all" ? sortedContinents : sortedContinents.filter((c) => c.slug === active);

  return (
    <PageShell bgClass="bg-white">
      <section className="border-b-4 border-ink">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Destinations" }]} />
          <h1 className="mt-6 font-display text-5xl md:text-7xl tracking-tight">The Directory</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Every continent, every country, every city we cover — in one long index.
          </p>
          <div className="mt-8 max-w-3xl">
            <DestinationSearch size="lg" />
          </div>
        </div>
      </section>

      {/* Continent filter */}
      <div className="border-b border-ink sticky top-0 z-30 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-3 flex flex-wrap gap-x-6 gap-y-2 label-mono">
          <button
            onClick={() => setActive("all")}
            className={
              active === "all"
                ? "text-accent underline underline-offset-4"
                : "hover:text-ink text-muted-foreground"
            }
          >
            All
          </button>
          {sortedContinents.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActive(c.slug)}
              className={
                active === c.slug
                  ? "text-accent underline underline-offset-4"
                  : "hover:text-ink text-muted-foreground"
              }
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-14">
        {list.map((cont) => (
          <div key={cont.slug} className="mb-16">
            <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
              <h2 className="font-display text-4xl">
                <Link
                  to="/destinations/$continent"
                  params={{ continent: cont.slug }}
                  className="hover:text-accent"
                >
                  {cont.name}
                </Link>
              </h2>
              <span className="label-mono text-muted-foreground">
                {cont.countries.length} countries
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-2">
              {cont.countries.map((k) => (
                <Link
                  key={k.slug}
                  to="/destinations/$continent/$country"
                  params={{ continent: cont.slug, country: k.slug }}
                  className="flex items-baseline justify-between border-b border-ink/20 py-2 hover:text-accent"
                >
                  <span className="font-display text-lg">{k.name}</span>
                  {k.cities && k.cities.length > 0 && (
                    <span className="label-mono text-muted-foreground">{k.cities.length}</span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
