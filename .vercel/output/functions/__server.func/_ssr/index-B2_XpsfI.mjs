import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { h as heroDmicInterchange, F as FAQS } from "./router-wB6FEOPP.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { S as SiteLayout } from "./SiteLayout-D1s1uDfY.mjs";
import { P as PropertyCard } from "./PropertyCard-DyURjuzr.mjs";
import { s as supabase } from "./client-J2hmDGqV.mjs";
import "../_libs/sonner.mjs";
import { o as ArrowRight, p as Star, l as ShieldCheck, c as MapPin, q as TrendingUp, S as Search, B as Building2, F as FileText, r as Lock, Q as Quote } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/zod.mjs";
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
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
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
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
const heroDmicCorridor = "/assets/hero-dmic-corridor-FzKaA6xL.jpg";
const heroBidkinMasterplan = "/assets/hero-bidkin-masterplan-DAyij8Lq.jpg";
const HERO_SLIDES = [{
  src: heroDmicInterchange,
  alt: "Bidkin DMIC corridor highway interchange and planned industrial development near Aurangabad",
  caption: "DMIC Interchange"
}, {
  src: heroBidkinMasterplan,
  alt: "Plotted development near Bidkin AURIC and DMIC corridor",
  caption: "Bidkin Masterplan"
}, {
  src: heroDmicCorridor,
  alt: "Bidkin DMIC corridor highway and planned industrial development near Aurangabad",
  caption: "DMIC Corridor"
}];
function HomePage() {
  const {
    data: featured
  } = useQuery({
    queryKey: ["featured-properties"],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("properties").select("id,slug,title,location,price,area,status,cover_image,featured,property_type,property_images(image_url,sort_order)").eq("featured", true).order("created_at", {
        ascending: false
      }).limit(6);
      return (data ?? []).map((p) => ({
        ...p,
        cover_image: p.cover_image || [...p.property_images ?? []].sort((a, b) => a.sort_order - b.sort_order)[0]?.image_url || null
      }));
    }
  });
  const [q, setQ] = reactExports.useState({
    type: "",
    location: "",
    budget: ""
  });
  const [slide, setSlide] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 7e3);
    return () => clearInterval(id);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-[78vh] flex items-center overflow-hidden bg-secondary", children: [
        HERO_SLIDES.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: s.src, alt: s.alt, width: 1920, height: 1080, loading: i === 0 ? "eager" : "lazy", className: `absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-out ${i === slide ? "opacity-100 scale-100" : "opacity-0 scale-105"}` }, s.src)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/55" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background/15 via-transparent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative container mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-3xl bg-background/30 backdrop-blur-md border border-border/30 rounded-sm p-8 sm:p-12 shadow-luxury relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-foreground/80 font-medium mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 h-px bg-primary" }),
            " Bidkin · AURIC · DMIC Corridor"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-primary italic font-normal text-3xl sm:text-5xl lg:text-6xl mb-3", children: "Divine Deeds" }),
            "Open Plot/Lands Near ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary italic font-normal", children: "Bidkin & AURIC" }),
            ", Aurangabad"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-base sm:text-lg text-foreground/75 leading-relaxed", children: "Strategically located near Toyota, Ather, JSW, Piramal Group, DMIC Bidkin and Shendra Industrial Area. Clear titles, prime locations, and strong investment potential." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/properties", className: "inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground px-8 py-3.5 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold transition-all", children: [
              "Explore Plot/Lands ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "inline-flex items-center gap-2 bg-card border border-primary/20 text-primary hover:bg-secondary px-8 py-3.5 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold transition-all", children: "Schedule Site Visit" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-border/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4.5 h-4.5 text-gold mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground leading-tight", children: "24+ Years" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground leading-tight", children: "Real Estate Exp." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4.5 h-4.5 text-gold mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground leading-tight", children: "Clear Titles" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground leading-tight", children: "Verified Land" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4.5 h-4.5 text-gold mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground leading-tight", children: "Prime Zone" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground leading-tight", children: "DMIC · AURIC" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4.5 h-4.5 text-gold mt-0.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground leading-tight", children: "High Growth" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground leading-tight", children: "Fast Appreciation" })
              ] })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-24 right-6 sm:right-12 md:right-16 z-20 flex items-center gap-3", children: HERO_SLIDES.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSlide(i), "aria-label": `Show ${s.caption}`, className: `h-[3px] transition-all duration-500 ${i === slide ? "w-12 bg-gold" : "w-6 bg-primary/30 hover:bg-primary/60"}` }, s.src)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto max-w-7xl px-4 sm:px-6 -mt-14 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-md shadow-luxury border border-border p-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: q.type, onChange: (e) => setQ({
          ...q,
          type: e.target.value
        }), className: "px-3 py-3 rounded-sm border border-input bg-background text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Property Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "residential", children: "Residential" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "commercial", children: "Commercial" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "agricultural", children: "Agricultural" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "industrial", children: "Industrial" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q.location, onChange: (e) => setQ({
          ...q,
          location: e.target.value
        }), placeholder: "Bidkin, AURIC, Sompuri…", className: "px-3 py-3 rounded-sm border border-input bg-background text-sm" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: q.budget, onChange: (e) => setQ({
          ...q,
          budget: e.target.value
        }), className: "px-3 py-3 rounded-sm border border-input bg-background text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Budget" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "u25", children: "Under ₹25 L" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "25-50", children: "₹25 – 50 L" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "50-1cr", children: "₹50 L – 1 Cr" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "1cr+", children: "₹1 Cr+" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/properties", search: {
          q: "",
          location: q.location || "all",
          type: q.type || "all",
          price: q.budget || "all"
        }, className: "bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold transition-all", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" }),
          " Search"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 container mx-auto max-w-7xl px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.32em] text-gold font-semibold", children: "Curated Selection" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-5xl text-foreground mt-3 font-medium", children: "Featured Bidkin Properties" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-4 w-16 h-px bg-gold" })
      ] }),
      featured && featured.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-3", children: featured.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyCard, { p }, p.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20 border border-dashed border-border rounded-2xl bg-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-12 h-12 mx-auto text-gold mb-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Featured Plot/Lands will appear here. Add some from the admin panel." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/properties", className: "mt-4 inline-block text-primary font-medium", children: "Browse all Plot/Lands →" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/properties", className: "inline-flex items-center px-8 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-[0.2em] font-semibold transition-all", children: "View All Properties" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary text-primary-foreground py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-5xl px-4 sm:px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.32em] text-gold font-semibold", children: "DMIC Corridor Specialists" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl sm:text-4xl mt-3 mb-5 font-medium", children: "Sell or Purchase Plot/Lands Near the DMIC Front Gate" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary-foreground/85 leading-relaxed", children: [
        "Looking to sell or purchase properties near the front gate of DMIC, Technocraft, Toyota, JSW, Ather, Piramal Group, Godawari Energy and the Greenfield Highway? We deal in prime parcels across the villages of",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: "Tondoli, Jainpur, Sompuri, Aliyabad, Shekta, Gidhada, Kawadgaon, Lohgaon and Bidkin" }),
        ". Talk to us for verified, title-clear opportunities."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 flex flex-wrap gap-3 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "bg-gold text-gold-foreground px-7 py-3 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold", children: "Connect With Us" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/properties", className: "border border-gold/60 text-gold px-7 py-3 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold", children: "Browse Listings" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-7xl px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-2xl mx-auto mb-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.32em] text-gold font-semibold", children: "Why Choose Us" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-5xl text-foreground mt-3 font-medium", children: "Trust Built on Transparency" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-4 w-16 h-px bg-gold" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-4", children: [{
        i: ShieldCheck,
        t: "Verified Properties",
        d: "Every Plot/Land is title-verified and legally cleared."
      }, {
        i: FileText,
        t: "Clear Documentation",
        d: "Transparent paperwork, zero hidden charges."
      }, {
        i: MapPin,
        t: "Prime Locations",
        d: "Strategic Plot/Lands in high-appreciation zones."
      }, {
        i: Star,
        t: "Trusted Service",
        d: "1000+ happy investors and counting."
      }].map(({
        i: Icon,
        t,
        d
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background rounded-md p-7 border border-border hover:border-gold/40 hover:shadow-luxury transition-all", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-gold" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl text-primary mb-2", children: t }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: d })
      ] }, t)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 container mx-auto max-w-7xl px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.32em] text-gold font-semibold", children: "Investment Benefits" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-5xl text-foreground mt-3 mb-6 font-medium", children: "Land That Appreciates With Time" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-8", children: "Open plots remain one of the most secure long-term investments. We help you place your capital in zones marked for future infrastructure and development growth." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: [{
          i: TrendingUp,
          t: "High Growth Areas",
          d: "Plot/Lands in corridors with proven appreciation trends."
        }, {
          i: Lock,
          t: "Secure Investment",
          d: "Title-clear, RERA-aware, and fully transparent."
        }, {
          i: Building2,
          t: "Future Development Zones",
          d: "Located near planned infrastructure & smart-city zones."
        }].map(({
          i: Icon,
          t,
          d
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-md gradient-gold flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg text-primary", children: t }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: d })
          ] })
        ] }, t)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5] rounded-md overflow-hidden shadow-luxury", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroBidkinMasterplan, alt: "Investment growth in Bidkin DMIC corridor", className: "w-full h-full object-cover", loading: "lazy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-8 left-8 right-8 text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-5xl text-gold", children: "2-4x" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Average 5-year appreciation in our growth corridors." })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-7xl px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-2xl mx-auto mb-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.32em] text-gold font-semibold", children: "Testimonials" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-5xl mt-3 font-medium", children: "What Our Investors Say" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-4 w-16 h-px bg-gold" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: [{
        n: "Rajesh K.",
        r: "Hyderabad",
        q: "The Meadows team made my first land purchase seamless. Clean paperwork and prime location."
      }, {
        n: "Sneha M.",
        r: "Bengaluru",
        q: "Excellent service and very transparent. Already seeing strong appreciation on my plot."
      }, {
        n: "Arun T.",
        r: "Chennai",
        q: "Trustworthy and professional. Highly recommend for anyone looking at land investment."
      }].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary-foreground/5 backdrop-blur rounded-md p-7 border border-primary-foreground/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "w-7 h-7 text-gold mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/85 leading-relaxed mb-5", children: t.q }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-base", children: t.n }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-primary-foreground/60 uppercase tracking-wider", children: t.r })
      ] }, t.n)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-4xl px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.32em] text-gold font-semibold", children: "Frequently Asked Questions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-5xl text-foreground mt-3 font-medium", children: "Buying Plot/Lands Near Bidkin DMIC & AURIC" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-4 w-16 h-px bg-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground", children: "Quick answers for buyers, investors and NRIs exploring Aurangabad's DMIC corridor." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: FAQS.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "group bg-background border border-border rounded-md p-5 open:shadow-luxury open:border-gold/40 transition-all", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { className: "cursor-pointer list-none flex items-start justify-between gap-4 font-display text-base sm:text-lg text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: f.q }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold text-2xl leading-none mt-0.5 transition-transform group-open:rotate-45", children: "+" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed", children: f.a })
      ] }, i)) })
    ] }) })
  ] });
}
export {
  HomePage as component
};
