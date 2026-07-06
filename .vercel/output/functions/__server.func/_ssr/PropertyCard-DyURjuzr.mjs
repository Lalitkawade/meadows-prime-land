import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { f as formatPrice } from "./router-wB6FEOPP.mjs";
import { c as MapPin } from "../_libs/lucide-react.mjs";
function PropertyCard({ p }) {
  const isSold = p.status === "sold";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group bg-card rounded-lg overflow-hidden border border-border hover:shadow-luxury transition-all duration-300 flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/property/$slug", params: { slug: p.slug }, className: "block aspect-[4/3] relative overflow-hidden bg-muted", children: [
      p.cover_image ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: p.cover_image,
          alt: p.title,
          loading: "lazy",
          className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gradient-to-br from-primary/15 to-gold/15 flex items-center justify-center text-muted-foreground text-sm", children: "No image" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" }),
      p.featured && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 font-semibold", children: "Featured" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute bottom-3 left-3 text-primary-foreground font-display text-xl font-semibold drop-shadow", children: [
        "₹ ",
        formatPrice(p.price),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal opacity-80", children: "per acer (Negotiable)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute bottom-3 right-3 text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 font-semibold ${isSold ? "bg-destructive text-destructive-foreground" : "bg-gold text-gold-foreground"}`, children: isSold ? "Sold" : "For Sale" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex-1 flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg text-primary mb-2 line-clamp-1", children: p.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center text-sm text-muted-foreground gap-1.5 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 text-gold" }),
        " ",
        p.location
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 text-[11px] py-3 border-t border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "uppercase tracking-wider text-muted-foreground/70 mb-0.5", children: "Area" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground", children: p.area || "—" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "uppercase tracking-wider text-muted-foreground/70 mb-0.5", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground capitalize", children: p.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "uppercase tracking-wider text-muted-foreground/70 mb-0.5", children: "Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground capitalize", children: p.property_type ?? "Plot/Land" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/property/$slug",
          params: { slug: p.slug },
          className: "mt-4 text-center bg-primary text-primary-foreground rounded-sm py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-gold hover:text-gold-foreground transition-colors",
          children: "Contact Dealer"
        }
      )
    ] })
  ] });
}
export {
  PropertyCard as P
};
