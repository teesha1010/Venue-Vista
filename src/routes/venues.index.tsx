import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { LayoutGrid, List, SearchX, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { venues, filterVenues, type VenueFilters } from "@/data/venues";
import { PageHeader } from "@/components/site/PageHeader";
import { Filters } from "@/components/site/Filters";
import { VenueCard } from "@/components/site/VenueCard";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  q: fallback(z.string().optional(), undefined),
  location: fallback(z.string().optional(), undefined),
  type: fallback(z.string().optional(), undefined),
  guests: fallback(z.number().optional(), undefined),
  min: fallback(z.number().optional(), undefined),
  max: fallback(z.number().optional(), undefined),
  sort: fallback(z.string().optional(), undefined),
  view: fallback(z.string().optional(), undefined),
});

export const Route = createFileRoute("/venues/")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Explore Venues — VenueVista" },
      { name: "description", content: "Filter wedding, corporate and party venues by location, occasion, guests and budget." },
      { property: "og:title", content: "Explore Venues — VenueVista" },
      { property: "og:description", content: "Filter curated event venues across Mumbai, Pune, Jaipur, Goa and Udaipur." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VenuesPage,
});

function VenuesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const results = filterVenues(venues, search);
  const view = search.view === "list" ? "list" : "grid";

  const patch = (p: Partial<VenueFilters & { view: string }>) =>
    navigate({ to: ".", search: (prev) => ({ ...prev, ...p }), replace: true, resetScroll: false });
  const clear = () => navigate({ to: ".", search: { view: search.view }, replace: true, resetScroll: false });

  return (
    <>
      <PageHeader eyebrow="Explore venues" title="Discover Spaces Worth Celebrating In." intro="Browse handpicked palaces, ballrooms, gardens and beachfront estates. Refine by city, occasion, guest count and budget." />
      <section className="px-5 py-14 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[300px_1fr]">
          <aside className={cn("lg:sticky lg:top-24 lg:block lg:self-start", showFilters ? "block" : "hidden")}>
            <Filters value={search} onChange={patch} onClear={clear} />
          </aside>
          <div>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                <span className="font-display text-2xl text-foreground">{results.length}</span> {results.length === 1 ? "venue" : "venues"} found
              </p>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setShowFilters((s) => !s)} className="flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm lg:hidden">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </button>
                <label htmlFor="sort" className="sr-only">Sort venues</label>
                <select id="sort" value={search.sort ?? "recommended"} onChange={(e) => patch({ sort: e.target.value === "recommended" ? undefined : e.target.value })} className="rounded-full border border-border bg-card px-4 py-2.5 text-sm outline-hidden focus:border-gold">
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <div className="hidden rounded-full border border-border p-1 sm:flex">
                  <button type="button" aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => patch({ view: undefined })} className={cn("rounded-full p-2 transition-colors", view === "grid" && "bg-primary text-primary-foreground")}><LayoutGrid className="h-4 w-4" /></button>
                  <button type="button" aria-label="List view" aria-pressed={view === "list"} onClick={() => patch({ view: "list" })} className={cn("rounded-full p-2 transition-colors", view === "list" && "bg-primary text-primary-foreground")}><List className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
            {results.length === 0 ? (
              <div className="animate-fade-up rounded-3xl border border-dashed border-border bg-secondary/60 px-6 py-20 text-center">
                <SearchX className="mx-auto h-12 w-12 text-gold" strokeWidth={1.25} />
                <h2 className="mt-6 text-3xl">No venues match just yet</h2>
                <p className="mx-auto mt-3 max-w-md text-muted-foreground">Try widening your budget, lowering the guest count or choosing another city.</p>
                <button type="button" onClick={clear} className="mt-8 rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">Clear all filters</button>
              </div>
            ) : (
              <div className={cn("grid gap-8", view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
                {results.map((v, i) => (
                  <div key={v.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 6) * 70}ms` }}>
                    <VenueCard venue={v} layout={view} eager={i < 3} />
                  </div>
                ))}
              </div>
            )}
            <p className="mt-12 text-center text-sm text-muted-foreground">
              Can't find what you're looking for? <Link to="/contact" className="text-primary underline-offset-4 hover:underline">Tell us about your event</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
