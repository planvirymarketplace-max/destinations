import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getContinent } from "@/data/destinations";
import { DestinationSearch } from "@/components/DestinationSearch";
import { Breadcrumbs, PageShell } from "@/components/SiteChrome";
import { BookingWidget } from "@/components/BookingWidget";

export const Route = createFileRoute("/destinations/$continent/")({
  loader: ({ params }) => {
    const cont = getContinent(params.continent);
    if (!cont) throw notFound();
    return { cont };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData)
      return { meta: [{ title: "Not found — Planviry" }, { name: "robots", content: "noindex" }] };
    const title = `Explore ${loaderData.cont.name} | Travel guides, packages & itineraries`;
    return {
      meta: [
        { title },
        {
          name: "description",
          content: `${loaderData.cont.name}: ${loaderData.cont.countries.length} countries, curated packages and city guides.`,
        },
        { property: "og:title", content: title },
        { property: "og:url", content: `/destinations/${params.continent}` },
      ],
      links: [{ rel: "canonical", href: `/destinations/${params.continent}` }],
    };
  },
  notFoundComponent: () => (
    <PageShell>
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="font-display text-4xl">Continent not found</h1>
      </div>
    </PageShell>
  ),
  errorComponent: () => (
    <PageShell>
      <div className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="font-display text-4xl">Something went wrong</h1>
      </div>
    </PageShell>
  ),
  component: ContinentPage,
});

function ContinentPage() {
  const { cont } = Route.useLoaderData();
  return (
    <PageShell bgClass="bg-white">
      <section className="border-b-4 border-ink bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Destinations", to: "/destinations" },
              { label: cont.name },
            ]}
          />
          <div className="mt-6 flex items-end justify-between gap-6 flex-wrap">
            <h1 className="font-display text-6xl md:text-8xl tracking-tight">{cont.name}</h1>
            <span className="label-mono text-muted-foreground">
              {cont.countries.length} countries
            </span>
          </div>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{cont.blurb}</p>
          <div className="mt-8 max-w-2xl">
            <DestinationSearch placeholder={`Search a country or city in ${cont.name}…`} />
          </div>

          <div className="mt-12 border-t-2 border-ink pt-10">
            <h2 className="font-display text-3xl mb-2">Book Travels in {cont.name}</h2>
            <p className="text-muted-foreground mb-6">
              Book accommodation, flights, local transfers, and cruise packages instantly with
              Planviry.
            </p>
            <BookingWidget initialTo={cont.name} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex items-end justify-between border-b-2 border-ink pb-2">
          <h2 className="font-display text-3xl">Countries</h2>
          <span className="label-mono text-muted-foreground">A → Z</span>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {cont.countries.map((k: { name: string; slug: string; cities?: string[] }, i: number) => (
            <Link
              key={k.slug}
              to="/destinations/$continent/$country"
              params={{ continent: cont.slug, country: k.slug }}
              className={`group flex items-baseline justify-between border-b border-ink p-5 ${i % 3 !== 2 ? "lg:border-r" : ""} ${i % 2 === 0 ? "sm:border-r lg:border-r" : ""} border-r`}
            >
              <div>
                <span className="label-mono text-muted-foreground">
                  No. {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mt-1 font-display text-2xl group-hover:text-accent">{k.name}</div>
              </div>
              <span className="label-mono text-muted-foreground">
                {k.cities?.length ? `${k.cities.length} cities` : "—"}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
