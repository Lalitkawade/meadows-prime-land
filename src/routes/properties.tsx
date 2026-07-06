import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState, useEffect } from "react";
import { Search } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PropertyCard } from "@/components/PropertyCard";
import { supabase } from "@/integrations/supabase/client";

import { z } from "zod";

const searchSchema = z.object({
  q: z.string().optional().catch(""),
  location: z.string().optional().catch("all"),
  type: z.string().optional().catch("all"),
  price: z.string().optional().catch("all"),
  featured: z.string().optional().catch("all"),
});

export const Route = createFileRoute("/properties")({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "NA Plots & Agricultural Land for Sale in Bidkin DMIC" },
      { name: "description", content: "Browse verified agricultural land & NA plots for sale near Bidkin DMIC and AURIC. Filter by price, area, and location. Buy clear-title investment land." },
      { property: "og:title", content: "NA Plots & Agricultural Land for Sale in Bidkin DMIC" },
      { property: "og:description", content: "Browse verified agricultural land & NA plots for sale near Bidkin DMIC and AURIC. Filter by price, area, and location. Buy clear-title investment land." },
    ],
    links: [{ rel: "canonical", href: "https://themeadowsrealestate.in/properties" }],
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState(search.q || "");

  const location = search.location || "all";
  const type = search.type || "all";
  const price = search.price || "all";

  useEffect(() => {
    setQ(search.q || "");
  }, [search.q]);

  const { data: properties = [] } = useQuery({
    queryKey: ["properties-all"],
    queryFn: async () => {
      const { data } = await supabase
        .from("properties")
        .select("id,slug,title,location,price,area,status,cover_image,featured,property_type,property_images(image_url,sort_order)")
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

  const filtered = properties.filter((p) => {
    if (q && !`${p.title} ${p.location}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (location !== "all" && p.location !== location) return false;
    if (type !== "all" && p.property_type !== type) return false;
    if (search.featured === "true" && !p.featured) return false;
    const price_n = Number(p.price);
    if (price === "u25" && price_n >= 2500000) return false;
    if (price === "25-50" && (price_n < 2500000 || price_n > 5000000)) return false;
    if (price === "50-1cr" && (price_n < 5000000 || price_n > 10000000)) return false;
    if (price === "1cr+" && price_n < 10000000) return false;
    return true;
  });

  return (
    <SiteLayout>
      <section className="bg-primary text-primary-foreground pt-20 pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs uppercase tracking-[0.18em] text-gold font-medium">Listings</span>
          <h1 className="font-display text-5xl sm:text-6xl mt-2">Available Plots & Land</h1>
          <p className="mt-4 text-primary-foreground/75 max-w-xl">Explore our curated collection of verified open plots & land investments.</p>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-4 sm:px-6 -mt-8 relative z-10">
        <div className="bg-card rounded-2xl shadow-luxury border border-border p-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => {
                const val = e.target.value;
                setQ(val);
                navigate({ search: (old) => ({ ...old, q: val || undefined }) });
              }}
              placeholder="Search by plot & land name or location"
              className="w-full pl-9 pr-3 py-2.5 rounded-md border border-input bg-background text-sm"
            />
          </div>
          <select
            value={location}
            onChange={(e) => navigate({ search: (old) => ({ ...old, location: e.target.value }) })}
            className="px-3 py-2.5 rounded-md border border-input bg-background text-sm"
          >
            <option value="all">All Locations</option>
            {locations.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <select
            value={type}
            onChange={(e) => navigate({ search: (old) => ({ ...old, type: e.target.value }) })}
            className="px-3 py-2.5 rounded-md border border-input bg-background text-sm"
          >
            <option value="all">All Types</option>
            <option value="NA Plot">NA Plot</option>
            <option value="Agricultural Land">Agricultural Land</option>
            <option value="Commercial">Commercial Land</option>
            <option value="Industrial">Industrial Land</option>
          </select>
          <select
            value={price}
            onChange={(e) => navigate({ search: (old) => ({ ...old, price: e.target.value }) })}
            className="px-3 py-2.5 rounded-md border border-input bg-background text-sm"
          >
            <option value="all">Any Price</option>
            <option value="u25">Under ₹25 L</option>
            <option value="25-50">₹25 – 50 L</option>
            <option value="50-1cr">₹50 L – 1 Cr</option>
            <option value="1cr+">₹1 Cr+</option>
          </select>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <p className="text-sm text-muted-foreground mb-6">{filtered.length} {filtered.length === 1 ? "Plot & Land" : "Plots & Land"} found</p>
        {filtered.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-border rounded-2xl">
            <p className="text-muted-foreground">No plots & land match your filters. Try adjusting your search.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => <PropertyCard key={p.id} p={p as any} />)}
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
