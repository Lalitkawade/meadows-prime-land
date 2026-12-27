import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState, useEffect } from "react";
import { Search, SlidersHorizontal, X, Star, RotateCcw, Building2 } from "lucide-react";
import { z } from "zod";
import { SiteLayout } from "@/components/SiteLayout";
import { PropertyCard, PropertyCardSkeleton } from "@/components/PropertyCard";
import { supabase } from "@/integrations/supabase/client";

const searchSchema = z.object({
  q: z.string().optional().catch(""),
  location: z.string().optional().catch("all"),
  type: z.string().optional().catch("all"),
  price: z.string().optional().catch("all"),
  featured: z.string().optional().catch("all"),
  status: z.string().optional().catch("all"),
  sort: z.string().optional().catch("newest"),
});

const PRICE_LABELS: Record<string, string> = {
  u25: "Under ₹25 L",
  "25-50": "₹25 – 50 L",
  "50-1cr": "₹50 L – 1 Cr",
  "1cr+": "₹1 Cr+",
};

export const Route = createFileRoute("/properties")({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "NA Plots & Agricultural Land for Sale in Bidkin DMIC" },
      {
        name: "description",
        content:
          "Browse verified agricultural land & NA plots for sale near Bidkin DMIC and AURIC. Filter by price, area, and location. Buy clear-title investment land.",
      },
      { property: "og:title", content: "NA Plots & Agricultural Land for Sale in Bidkin DMIC" },
      {
        property: "og:description",
        content:
          "Browse verified agricultural land & NA plots for sale near Bidkin DMIC and AURIC. Filter by price, area, and location. Buy clear-title investment land.",
      },
    ],
    links: [{ rel: "canonical", href: "https://themeadowsrealestate.in/properties" }],
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState(search.q || "");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const location = search.location || "all";
  const type = search.type || "all";
  const price = search.price || "all";
  const featuredOnly = search.featured === "true";
  const status = search.status || "all";
  const sort = search.sort || "newest";

  useEffect(() => {
    setQ(search.q || "");
  }, [search.q]);

  const { data: properties = [], isLoading } = useQuery({
    queryKey: ["properties-all"],
    queryFn: async () => {
      const { data } = await supabase
        .from("properties")
        .select(
          "id,slug,title,location,price,area,status,cover_image,featured,property_type,created_at,property_images(image_url,sort_order)",
        )
        .order("created_at", { ascending: false });
      return (data ?? []).map((p: any) => ({
        ...p,
        cover_image:
          p.cover_image ||
          [...(p.property_images ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0]?.image_url ||
          null,
      }));
    },
  });

  const locations = useMemo(
    () => Array.from(new Set(properties.map((p) => p.location))).sort(),
    [properties],
  );

  const filtered = useMemo(() => {
    const list = properties.filter((p) => {
      if (q && !`${p.title} ${p.location} ${p.property_type || ""}`.toLowerCase().includes(q.toLowerCase()))
        return false;
      if (location !== "all" && p.location !== location) return false;
      if (type !== "all" && p.property_type !== type) return false;
      if (featuredOnly && !p.featured) return false;
      if (status !== "all" && (p.status || "").toLowerCase() !== status) return false;
      const price_n = Number(p.price);
      if (price === "u25" && price_n >= 2500000) return false;
      if (price === "25-50" && (price_n < 2500000 || price_n > 5000000)) return false;
      if (price === "50-1cr" && (price_n < 5000000 || price_n > 10000000)) return false;
      if (price === "1cr+" && price_n < 10000000) return false;
      return true;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    return list;
  }, [properties, q, location, type, featuredOnly, status, price, sort]);

  const activeChips: { label: string; clear: () => void }[] = [];
  if (q)
    activeChips.push({
      label: `Search: "${q}"`,
      clear: () => {
        setQ("");
        navigate({ search: (old) => ({ ...old, q: undefined }) });
      },
    });
  if (location !== "all")
    activeChips.push({
      label: location,
      clear: () => navigate({ search: (old) => ({ ...old, location: "all" }) }),
    });
  if (type !== "all")
    activeChips.push({
      label: type,
      clear: () => navigate({ search: (old) => ({ ...old, type: "all" }) }),
    });
  if (price !== "all")
    activeChips.push({
      label: PRICE_LABELS[price] ?? price,
      clear: () => navigate({ search: (old) => ({ ...old, price: "all" }) }),
    });
  if (status !== "all")
    activeChips.push({
      label: `Status: ${status}`,
      clear: () => navigate({ search: (old) => ({ ...old, status: "all" }) }),
    });
  if (featuredOnly)
    activeChips.push({
      label: "Featured Only",
      clear: () => navigate({ search: (old) => ({ ...old, featured: "all" }) }),
    });

  const resetAll = () => {
    setQ("");
    navigate({
      search: {
        q: undefined,
        location: "all",
        type: "all",
        price: "all",
        featured: "all",
        status: "all",
        sort: "newest",
      },
    });
  };

  const activeFilterCount =
    (location !== "all" ? 1 : 0) +
    (type !== "all" ? 1 : 0) +
    (price !== "all" ? 1 : 0) +
    (status !== "all" ? 1 : 0) +
    (featuredOnly ? 1 : 0);

  const selectClass =
    "h-11 px-3 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 transition-shadow";

  const QUICK_TYPES = [
    { value: "all", label: "All" },
    { value: "NA Plot", label: "NA Plots" },
    { value: "Agricultural Land", label: "Agricultural" },
    { value: "Commercial", label: "Commercial" },
    { value: "Industrial", label: "Industrial" },
  ];

  return (
    <SiteLayout>
      {/* Editorial Header Band */}
      <section className="relative bg-charcoal text-primary-foreground pt-12 sm:pt-20 pb-12 sm:pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,oklch(0.74_0.13_80),transparent_60%)]"
        />
        <div className="relative container mx-auto max-w-7xl px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-gold font-semibold">
              <span className="w-6 h-px bg-gold" /> Curated Portfolio
            </span>
            <h1 className="font-display text-3xl sm:text-6xl font-medium mt-2 sm:mt-3 leading-tight">
              Available Plots &amp; Land
            </h1>
            <p className="mt-2 sm:mt-3 text-primary-foreground/75 max-w-xl text-sm sm:text-base">
              Verified open plots, NA layouts, agricultural parcels, and commercial land across Bidkin,
              AURIC, and the DMIC growth corridor.
            </p>
          </div>
          {!isLoading && (
            <div className="shrink-0 self-start md:self-auto flex items-center gap-3 border border-white/15 bg-white/5 backdrop-blur-sm rounded-xl px-4 sm:px-5 py-2.5 sm:py-3">
              <span className="font-display text-2xl sm:text-3xl text-gold font-semibold tabular-nums leading-none">
                {filtered.length}
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-primary-foreground/70 leading-tight">
                Verified
                <br />
                {filtered.length === 1 ? "Listing" : "Listings"}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Elevated Filter Bar — collapsible on mobile so listings appear right away */}
      <section className="container mx-auto max-w-7xl px-4 sm:px-6 -mt-6 sm:-mt-8 relative z-10">
        <div className="bg-card rounded-xl shadow-luxury border border-border p-3.5 sm:p-5 space-y-3 sm:space-y-4">
          {/* Mobile Search + Filter Toggle Row */}
          <div className="flex gap-2 lg:hidden">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => {
                  const val = e.target.value;
                  setQ(val);
                  navigate({ search: (old) => ({ ...old, q: val || undefined }) });
                }}
                placeholder="Search village or plot…"
                className="w-full h-11 pl-10 pr-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-shadow"
              />
            </div>
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              aria-expanded={filtersOpen}
              className={`h-11 px-3.5 rounded-lg border text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-1.5 shrink-0 transition-colors ${
                filtersOpen || activeFilterCount > 0
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-primary border-input"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="ml-0.5 w-5 h-5 rounded-full bg-gold text-gold-foreground text-[10px] font-bold flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Horizontal quick category chips for 1-tap thumb filtering on mobile */}
          <div className="flex gap-2 overflow-x-auto pb-0.5 -mx-1 px-1 lg:hidden">
            {QUICK_TYPES.map((qt) => {
              const active = type === qt.value;
              return (
                <button
                  key={qt.value}
                  type="button"
                  onClick={() => navigate({ search: (old) => ({ ...old, type: qt.value }) })}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                    active
                      ? "bg-gold text-gold-foreground border-gold"
                      : "bg-secondary/60 text-foreground/80 border-border"
                  }`}
                >
                  {qt.label}
                </button>
              );
            })}
          </div>

          {/* Full Filter Grid (collapsible on mobile, always visible on lg+) */}
          <div className={`${filtersOpen ? "grid" : "hidden"} lg:grid gap-3 sm:grid-cols-2 lg:grid-cols-6`}>
            <div className="hidden lg:block lg:col-span-2 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => {
                  const val = e.target.value;
                  setQ(val);
                  navigate({ search: (old) => ({ ...old, q: val || undefined }) });
                }}
                placeholder="Search title, village or landmark…"
                className="w-full h-11 pl-10 pr-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-shadow"
              />
            </div>

            <select
              aria-label="Filter by location"
              value={location}
              onChange={(e) => navigate({ search: (old) => ({ ...old, location: e.target.value }) })}
              className={selectClass}
            >
              <option value="all">All Locations</option>
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by property type"
              value={type}
              onChange={(e) => navigate({ search: (old) => ({ ...old, type: e.target.value }) })}
              className={selectClass}
            >
              <option value="all">All Types</option>
              <option value="NA Plot">NA Plot</option>
              <option value="Agricultural Land">Agricultural Land</option>
              <option value="Commercial">Commercial Land</option>
              <option value="Industrial">Industrial Land</option>
            </select>

            <select
              aria-label="Filter by budget"
              value={price}
              onChange={(e) => navigate({ search: (old) => ({ ...old, price: e.target.value }) })}
              className={selectClass}
            >
              <option value="all">Any Budget</option>
              <option value="u25">Under ₹25 L</option>
              <option value="25-50">₹25 – 50 L</option>
              <option value="50-1cr">₹50 L – 1 Cr</option>
              <option value="1cr+">₹1 Cr+</option>
            </select>

            <select
              aria-label="Filter by status"
              value={status}
              onChange={(e) => navigate({ search: (old) => ({ ...old, status: e.target.value }) })}
              className={selectClass}
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </div>

          {/* Secondary toolbar: Featured toggle, Active chips, Sort */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/70">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  navigate({
                    search: (old) => ({ ...old, featured: featuredOnly ? "all" : "true" }),
                  })
                }
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                  featuredOnly
                    ? "bg-gold text-gold-foreground border-gold"
                    : "bg-background text-foreground/75 border-border hover:border-gold/60"
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${featuredOnly ? "fill-current" : ""}`} />
                Featured Only
              </button>

              {activeChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={chip.clear}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs bg-secondary text-primary font-medium hover:bg-secondary/80 transition-colors"
                >
                  {chip.label}
                  <X className="w-3 h-3 text-muted-foreground" />
                </button>
              ))}

              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary font-medium px-2 py-1"
                >
                  <RotateCcw className="w-3 h-3" /> Reset all
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground hidden sm:inline">Sort:</span>
              <select
                aria-label="Sort listings"
                value={sort}
                onChange={(e) => navigate({ search: (old) => ({ ...old, sort: e.target.value }) })}
                className="h-9 px-2.5 rounded-lg border border-input bg-background text-xs font-medium focus:outline-none focus:ring-2 focus:ring-gold/50"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="container mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
        {isLoading ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 px-6 border border-dashed border-border rounded-xl bg-card">
            <div className="w-14 h-14 rounded-full bg-secondary mx-auto flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6 text-gold" />
            </div>
            <h2 className="font-display text-2xl text-primary mb-2">No matching properties</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              We couldn&apos;t find listings matching your current filters. Try clearing one or more
              filters to explore all available land parcels.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <PropertyCard key={p.id} p={p as any} />
            ))}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
