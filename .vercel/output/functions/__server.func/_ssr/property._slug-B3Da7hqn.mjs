import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { Q as notFound } from "../_libs/tanstack__router-core.mjs";
import { u as useQuery, a as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { S as SiteLayout, t as telLink, w as waLink } from "./SiteLayout-D1s1uDfY.mjs";
import { s as supabase } from "./client-J2hmDGqV.mjs";
import { a as Route$5, f as formatPrice } from "./router-wB6FEOPP.mjs";
import { C as ChevronLeft, c as MapPin, u as Maximize2, P as Phone, M as MessageCircle, g as Check, v as ExternalLink, w as FileDown } from "../_libs/lucide-react.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__query-core.mjs";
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
function PropertyDetail() {
  const {
    slug
  } = Route$5.useParams();
  const [active, setActive] = reactExports.useState(0);
  const {
    data,
    isLoading
  } = useQuery({
    queryKey: ["property", slug],
    queryFn: async () => {
      const {
        data: prop2
      } = await supabase.from("properties").select("*").eq("slug", slug).maybeSingle();
      if (!prop2) return null;
      const [{
        data: images2
      }, {
        data: docs2
      }] = await Promise.all([supabase.from("property_images").select("*").eq("property_id", prop2.id).order("sort_order"), supabase.from("property_documents").select("*").eq("property_id", prop2.id)]);
      return {
        prop: prop2,
        images: images2 ?? [],
        docs: docs2 ?? []
      };
    }
  });
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SiteLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6 py-32 text-center text-muted-foreground", children: "Loading…" }) });
  if (!data?.prop) throw notFound();
  const {
    prop,
    images,
    docs
  } = data;
  const gallery = images.length > 0 ? images.map((i) => i.image_url) : prop.cover_image ? [prop.cover_image] : [];
  const mainImg = gallery[active] ?? null;
  const waMsg = `Hi, I'm interested in ${prop.title} at ${prop.location}.`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SiteLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-7xl px-4 sm:px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/properties", className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
      " Back to listings"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] rounded-2xl overflow-hidden bg-muted shadow-luxury", children: mainImg ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: mainImg, alt: prop.title, className: "w-full h-full object-cover" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-muted-foreground", children: "No image" }) }),
        gallery.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 sm:grid-cols-6 gap-2", children: gallery.slice(0, 8).map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActive(i), className: `aspect-square rounded-lg overflow-hidden border-2 transition-all ${i === active ? "border-gold" : "border-transparent opacity-70 hover:opacity-100"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: g, alt: "", className: "w-full h-full object-cover" }) }, i)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-wider text-gold font-medium", children: prop.property_type }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl text-primary mt-1 leading-tight", children: prop.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5 text-muted-foreground mt-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-gold shrink-0" }),
              prop.location
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `shrink-0 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold ${prop.status === "available" ? "bg-emerald-600 text-white" : prop.status === "sold" ? "bg-destructive text-destructive-foreground" : "bg-gold text-gold-foreground"}`, children: prop.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 my-6 p-4 bg-card rounded-2xl border border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: "Deal Final Offer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-lg text-primary mt-1", children: [
              formatPrice(prop.price),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal text-muted-foreground", children: "per acer" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: "Area" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-lg text-primary mt-1 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { className: "w-4 h-4 text-gold shrink-0" }),
              prop.area || "—"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg text-primary mt-1 capitalize", children: prop.property_type })
          ] })
        ] }),
        prop.description && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-foreground/80 leading-relaxed line-clamp-6 whitespace-pre-line", children: prop.description })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "lg:sticky lg:top-24 self-start", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border p-5 shadow-luxury", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-primary mb-1", children: "Interested?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Reach out for a site visit, pricing details or documentation." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: telLink, className: "flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-md font-medium text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
            " Call Now"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waLink(waMsg), target: "_blank", rel: "noopener", className: "flex items-center justify-center gap-2 bg-[#25D366] text-white hover:opacity-90 py-3 rounded-md font-medium text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 fill-white" }),
            " WhatsApp Inquiry"
          ] }),
          prop.map_link && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: prop.map_link, target: "_blank", rel: "noopener", className: "flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:bg-accent py-3 rounded-md font-medium text-sm border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4" }),
            " View on Maps"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InquiryForm, { propertyId: prop.id, propertyTitle: prop.title })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid lg:grid-cols-[2fr_1fr] gap-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      prop.description && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-primary mb-3", children: "About this property" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/80 leading-relaxed whitespace-pre-line", children: prop.description })
      ] }),
      prop.video_url && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-primary mb-4", children: "Property Video" }),
        /youtube\.com|youtu\.be/.test(prop.video_url) ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video rounded-2xl overflow-hidden border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { src: prop.video_url.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/"), className: "w-full h-full", allowFullScreen: true, title: "Property video" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("video", { src: prop.video_url, controls: true, className: "w-full rounded-2xl border border-border" })
      ] }),
      (prop.amenities?.length ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-primary mb-4", children: "Amenities & Features" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-2", children: (prop.amenities ?? []).map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-gold" }),
          a
        ] }, a)) })
      ] }),
      (prop.nearby_landmarks?.length ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-primary mb-4", children: "Nearby Landmarks" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-2", children: (prop.nearby_landmarks ?? []).map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-gold" }),
          l
        ] }, l)) })
      ] }),
      (prop.map_embed || prop.map_link) && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-primary mb-4", children: "Location" }),
        prop.map_embed ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video rounded-2xl overflow-hidden border border-border", dangerouslySetInnerHTML: {
          __html: prop.map_embed
        } }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: prop.map_link ?? "#", target: "_blank", rel: "noopener", className: "inline-flex items-center gap-2 text-primary font-medium", children: [
          "View on Google Maps ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4" })
        ] })
      ] }),
      docs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-primary mb-4", children: "Documents" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-2", children: docs.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: d.document_url, target: "_blank", rel: "noopener", className: "flex items-center justify-between bg-card border border-border hover:border-gold/40 rounded-lg p-4 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-3 text-sm font-medium", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileDown, { className: "w-4 h-4 text-gold" }),
            d.document_name
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Download" })
        ] }, d.id)) })
      ] })
    ] }) })
  ] }) });
}
function InquiryForm({
  propertyId,
  propertyTitle
}) {
  const [form, setForm] = reactExports.useState({
    name: "",
    phone: "",
    email: "",
    message: `I'm interested in ${propertyTitle}.`
  });
  const mut = useMutation({
    mutationFn: async () => {
      if (!form.name.trim() || !form.phone.trim()) throw new Error("Name and phone are required");
      const {
        error
      } = await supabase.from("inquiries").insert({
        name: form.name.trim().slice(0, 100),
        phone: form.phone.trim().slice(0, 20),
        email: form.email.trim().slice(0, 200) || null,
        message: form.message.trim().slice(0, 1e3) || null,
        property_id: propertyId
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Inquiry sent! We'll get back to you shortly.");
      setForm({
        name: "",
        phone: "",
        email: "",
        message: ""
      });
    },
    onError: (e) => toast.error(e.message)
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
    e.preventDefault();
    mut.mutate();
  }, className: "space-y-2.5 pt-5 border-t border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider text-gold font-medium mb-3", children: "Quick Inquiry" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.name, onChange: (e) => setForm({
      ...form,
      name: e.target.value
    }), placeholder: "Your name", className: "w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.phone, onChange: (e) => setForm({
      ...form,
      phone: e.target.value
    }), placeholder: "Mobile number", className: "w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", value: form.email, onChange: (e) => setForm({
      ...form,
      email: e.target.value
    }), placeholder: "Email (optional)", className: "w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: form.message, onChange: (e) => setForm({
      ...form,
      message: e.target.value
    }), rows: 3, placeholder: "Message", className: "w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm resize-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: mut.isPending, className: "w-full bg-gold text-gold-foreground hover:opacity-90 py-3 rounded-md font-medium text-sm disabled:opacity-60", children: mut.isPending ? "Sending…" : "Send Inquiry" })
  ] });
}
export {
  PropertyDetail as component
};
