import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { S as SiteLayout } from "./SiteLayout-D1s1uDfY.mjs";
import { P as PropertyCard } from "./PropertyCard-DyURjuzr.mjs";
import { s as supabase } from "./client-J2hmDGqV.mjs";
import { R as Route$b } from "./router-wB6FEOPP.mjs";
import "../_libs/sonner.mjs";
import { S as Search } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/zod.mjs";
function PropertiesPage() {
  const search = Route$b.useSearch();
  const [q, setQ] = reactExports.useState(search.q || "");
  const [location, setLocation] = reactExports.useState(search.location || "all");
  const [type, setType] = reactExports.useState(search.type || "all");
  const [price, setPrice] = reactExports.useState(search.price || "all");
  const {
    data: properties = []
  } = useQuery({
    queryKey: ["properties-all"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("properties").select("id,slug,title,location,price,area,status,cover_image,featured,property_type,property_images(image_url,sort_order)").order("created_at", {
        ascending: false
      });
      return (data ?? []).map((p) => ({
        ...p,
        cover_image: p.cover_image || [...p.property_images ?? []].sort((a, b) => a.sort_order - b.sort_order)[0]?.image_url || null
      }));
    }
  });
  const locations = reactExports.useMemo(() => Array.from(new Set(properties.map((p) => p.location))).sort(), [properties]);
  const filtered = properties.filter((p) => {
    if (q && !`${p.title} ${p.location}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (location !== "all" && p.location !== location) return false;
    if (type !== "all" && p.property_type !== type) return false;
    const price_n = Number(p.price);
    if (price === "u25" && price_n >= 25e5) return false;
    if (price === "25-50" && (price_n < 25e5 || price_n > 5e6)) return false;
    if (price === "50-1cr" && (price_n < 5e6 || price_n > 1e7)) return false;
    if (price === "1cr+" && price_n < 1e7) return false;
    return true;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary text-primary-foreground pt-20 pb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-7xl px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-[0.18em] text-gold font-medium", children: "Listings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl sm:text-6xl mt-2", children: "Available Plot/Lands" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-primary-foreground/75 max-w-xl", children: "Explore our curated collection of verified open Plot/Lands and land investments." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container mx-auto max-w-7xl px-4 sm:px-6 -mt-8 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl shadow-luxury border border-border p-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search by Plot/Land name or location", className: "w-full pl-9 pr-3 py-2.5 rounded-md border border-input bg-background text-sm" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: location, onChange: (e) => setLocation(e.target.value), className: "px-3 py-2.5 rounded-md border border-input bg-background text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All Locations" }),
        locations.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: l, children: l }, l))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: type, onChange: (e) => setType(e.target.value), className: "px-3 py-2.5 rounded-md border border-input bg-background text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All Types" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "residential", children: "Residential" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "commercial", children: "Commercial" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "agricultural", children: "Agricultural" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "industrial", children: "Industrial" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: price, onChange: (e) => setPrice(e.target.value), className: "px-3 py-2.5 rounded-md border border-input bg-background text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "Any Price" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "u25", children: "Under ₹25 L" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "25-50", children: "₹25 – 50 L" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "50-1cr", children: "₹50 L – 1 Cr" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "1cr+", children: "₹1 Cr+" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto max-w-7xl px-4 sm:px-6 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-6", children: [
        filtered.length,
        " Plot/Land",
        filtered.length === 1 ? "" : "s",
        " found"
      ] }),
      filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-20 border border-dashed border-border rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "No Plot/Lands match your filters. Try adjusting your search." }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-3", children: filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyCard, { p }, p.id)) })
    ] })
  ] });
}
export {
  PropertiesPage as component
};
