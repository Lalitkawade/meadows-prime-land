import { b as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider, u as useQuery, a as useMutation } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent, d as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as Toaster, t as toast } from "../_libs/sonner.mjs";
import { s as supabase } from "./client-J2hmDGqV.mjs";
import { C as ChevronLeft, X, U as Upload, F as FileText, V as Video } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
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
const appCss = "/assets/styles-CvdnNxgN.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-7xl text-primary", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "mt-6 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90", children: "Back to Home" })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl text-primary", children: "Something went wrong" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: error.message }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "rounded-md border px-4 py-2 text-sm", children: "Go home" })
    ] })
  ] }) });
}
const Route$c = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "The Meadows Real Estate — Premium Open Plots & Land Investments" },
      { name: "description", content: "Verified open plots, residential and commercial land in prime growth corridors. Clear documentation, trusted service." },
      { property: "og:title", content: "The Meadows Real Estate" },
      { property: "og:description", content: "Premium open plots and land investment opportunities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Inter:wght@400;500;600;700&display=swap" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$c.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "top-center", richColors: true })
  ] });
}
const $$splitComponentImporter$b = () => import("./properties-hCLQL8Dl.mjs");
const searchSchema = objectType({
  q: stringType().optional().catch(""),
  location: stringType().optional().catch("all"),
  type: stringType().optional().catch("all"),
  price: stringType().optional().catch("all")
});
const Route$b = createFileRoute("/properties")({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [{
      title: "Available Plot/Lands — The Meadows Real Estate"
    }, {
      name: "description",
      content: "Browse all available open Plot/Lands, residential and commercial land. Filter by location, price and size."
    }, {
      property: "og:title",
      content: "Available Plot/Lands — The Meadows Real Estate"
    }, {
      property: "og:description",
      content: "Verified open Plot/Lands in prime growth corridors."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./contact-C9V6HJdQ.mjs");
const Route$a = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — The Meadows Real Estate"
    }, {
      name: "description",
      content: "Get in touch with The Meadows Real Estate. Call, WhatsApp or send us a message about land investments."
    }, {
      property: "og:title",
      content: "Contact The Meadows Real Estate"
    }, {
      property: "og:description",
      content: "Reach our team for Plot/Land inquiries, site visits and investment advice."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./admin-D7lKBmGN.mjs");
const Route$9 = createFileRoute("/admin")({
  head: () => ({
    meta: [{
      title: "Admin — The Meadows"
    }, {
      name: "robots",
      content: "noindex,nofollow"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./about-DUNGnoMo.mjs");
const Route$8 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About — The Meadows Real Estate"
    }, {
      name: "description",
      content: "Learn about The Meadows Real Estate — our mission, vision, experience and commitment to premium land investments."
    }, {
      property: "og:title",
      content: "About The Meadows Real Estate"
    }, {
      property: "og:description",
      content: "Trusted premium land investment partner."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const FAQS = [{
  q: "Where exactly are The Meadows Plot/Lands located in Aurangabad?",
  a: "Our Plot/Lands are located near Bidkin, AURIC (Aurangabad Industrial City) and the DMIC corridor in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra — within close reach of Toyota, Ather, JSW, Piramal Group, Godawari Energy and the Shendra–Bidkin Industrial Area, covering villages like Tondoli, Jainpur, Sompuri, Aliyabad, Shekta, Gidhada, Kawadgaon and Lohgaon."
}, {
  q: "Are these NA (Non-Agricultural) Plot/Lands with clear titles?",
  a: "Yes. Every plot we list is title-verified, legally cleared and ready for registration. We provide 7/12 extracts, mutation entries, NA orders (where applicable) and complete documentation so you can buy with full transparency."
}, {
  q: "Why invest in Plot/Lands near Bidkin DMIC and AURIC?",
  a: "Bidkin AURIC is India's first greenfield smart industrial city under the Delhi–Mumbai Industrial Corridor (DMIC). With anchor investments from Toyota Kirloskar, Ather Energy, JSW, Piramal and others, land in this corridor has historically appreciated 2–4× over 5 years, making it one of Maharashtra's strongest land-investment markets."
}, {
  q: "What is the minimum budget to buy a plot near Bidkin / AURIC?",
  a: "Entry-level residential Plot/Lands start up-to ₹10 Lakh, while commercial/industrial Plot/Lands. range starts from ₹50 Lakh to ₹1 Crore+. Use our on-site EMI & price calculator to compare price per Guntha, Acre, Square Foot and Square Meter."
}, {
  q: "Do you offer residential, commercial, agricultural and industrial Plot/Lands?",
  a: "Yes. The Meadows Real Estate deals in all four categories — residential NA Plot/Lands, commercial frontage Plot/Lands, agricultural land and industrial parcels suited for warehousing, MSME units and DMIC ancillary businesses."
}, {
  q: "How do I schedule a site visit or talk to The Meadows team?",
  a: "Call or WhatsApp us at 8888544242, or use the Contact page to book a free site visit. With 24+ years of experience around the Shendra–Bidkin DMIC area, our team personally accompanies every buyer."
}, {
  q: "Can NRIs and out-of-state buyers purchase land in Bidkin Aurangabad?",
  a: "Yes. NRIs and buyers from across India regularly invest with us. We handle remote documentation, power-of-attorney guidance, registration and post-sale support end-to-end."
}];
const heroDmicInterchange = "/assets/hero-dmic-interchange-BW3ApplE.jpg";
const $$splitComponentImporter$7 = () => import("./index-B2_XpsfI.mjs");
const Route$7 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "The Meadows Real Estate — Open Plot/Lands in Bidkin, AURIC & DMIC Corridor, Aurangabad"
    }, {
      name: "description",
      content: "NA / N.A. open Plot/Lands for sale near Bidkin, AURIC Aurangabad Industrial City and the DMIC corridor in Sompuri, Aurangabad. Title-clear residential, commercial and investment land."
    }, {
      name: "keywords",
      content: "Bidkin Plot/Lands, AURIC Plot/Lands, DMIC Plot/Lands, Aurangabad open Plot/Lands, Sompuri land, NA plots Aurangabad, Bidkin DMIC investment, Aurangabad Industrial City land, residential Plot/Lands Bidkin, commercial Plot/Lands AURIC"
    }, {
      property: "og:title",
      content: "The Meadows Real Estate — Bidkin · AURIC · DMIC Plots"
    }, {
      property: "og:description",
      content: "Verified open Plot/Lands near Bidkin AURIC and the DMIC corridor in Aurangabad, Maharashtra."
    }, {
      property: "og:image",
      content: heroDmicInterchange
    }, {
      property: "og:url",
      content: "/"
    }],
    links: [{
      rel: "canonical",
      href: "/"
    }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a
          }
        }))
      })
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./admin.index-C8qKx-2s.mjs");
const Route$6 = createFileRoute("/admin/")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./property._slug-B3Da7hqn.mjs");
const Route$5 = createFileRoute("/property/$slug")({
  head: ({
    params
  }) => ({
    meta: [{
      title: `${params.slug.replace(/-/g, " ")} — The Meadows Real Estate`
    }, {
      name: "description",
      content: `View details, gallery, and documents for ${params.slug.replace(/-/g, " ")}. Premium open plot from The Meadows Real Estate.`
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./admin.properties-CwFXGJWU.mjs");
const Route$4 = createFileRoute("/admin/properties")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./admin.login-B83Vf9b8.mjs");
const Route$3 = createFileRoute("/admin/login")({
  head: () => ({
    meta: [{
      title: "Admin Login — The Meadows"
    }, {
      name: "robots",
      content: "noindex,nofollow"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./admin.inquiries-BtGEgyIR.mjs");
const Route$2 = createFileRoute("/admin/inquiries")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
function formatPrice(n) {
  if (n == null || n === "") return "Price on request";
  const num = typeof n === "string" ? Number(n) : n;
  if (!isFinite(num)) return "Price on request";
  if (num >= 1e7) return `₹${(num / 1e7).toFixed(2)} Cr`;
  if (num >= 1e5) return `₹${(num / 1e5).toFixed(2)} L`;
  return `₹${num.toLocaleString("en-IN")}`;
}
function slugify(s) {
  return s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").slice(0, 80);
}
const $$splitComponentImporter$1 = () => import("./admin.properties.new-DEp8Vl25.mjs");
const Route$1 = createFileRoute("/admin/properties/new")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
function PropertyForm({
  mode,
  id
}) {
  const navigate = useNavigate();
  const [form, setForm] = reactExports.useState({
    title: "",
    location: "",
    price: "",
    area: "",
    property_type: "residential",
    description: "",
    status: "available",
    map_link: "",
    map_embed: "",
    featured: false,
    amenities: "",
    nearby_landmarks: "",
    cover_image: "",
    video_url: ""
  });
  const [gallery, setGallery] = reactExports.useState([]);
  const [docs, setDocs] = reactExports.useState([]);
  const [uploading, setUploading] = reactExports.useState(false);
  const {
    data: existing
  } = useQuery({
    queryKey: ["property-edit", id],
    queryFn: async () => {
      if (!id) return null;
      const [{
        data: p
      }, {
        data: imgs
      }, {
        data: ds
      }] = await Promise.all([supabase.from("properties").select("*").eq("id", id).single(), supabase.from("property_images").select("*").eq("property_id", id).order("sort_order"), supabase.from("property_documents").select("*").eq("property_id", id)]);
      return {
        p,
        imgs: imgs ?? [],
        ds: ds ?? []
      };
    },
    enabled: mode === "edit" && !!id
  });
  reactExports.useEffect(() => {
    if (existing?.p) {
      const p = existing.p;
      setForm({
        title: p.title,
        location: p.location,
        price: String(p.price),
        area: p.area ?? "",
        property_type: p.property_type,
        description: p.description ?? "",
        status: p.status,
        map_link: p.map_link ?? "",
        map_embed: p.map_embed ?? "",
        featured: p.featured,
        amenities: (p.amenities ?? []).join(", "),
        nearby_landmarks: (p.nearby_landmarks ?? []).join(", "),
        cover_image: p.cover_image ?? "",
        video_url: p.video_url ?? ""
      });
      setGallery(existing.imgs);
      setDocs(existing.ds);
    }
  }, [existing]);
  async function uploadFile(bucket, file) {
    const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const {
      error
    } = await supabase.storage.from(bucket).upload(path, file);
    if (error) throw error;
    const {
      data
    } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  }
  async function onCoverUpload(file) {
    setUploading(true);
    try {
      const url = await uploadFile("property-images", file);
      setForm((f) => ({
        ...f,
        cover_image: url
      }));
      toast.success("Cover uploaded");
    } catch (e) {
      toast.error(e.message);
    }
    setUploading(false);
  }
  async function onGalleryUpload(files) {
    setUploading(true);
    try {
      for (const f of Array.from(files)) {
        const url = await uploadFile("property-images", f);
        setGallery((g) => [...g, {
          image_url: url
        }]);
      }
      toast.success("Images uploaded");
    } catch (e) {
      toast.error(e.message);
    }
    setUploading(false);
  }
  async function onDocUpload(file) {
    setUploading(true);
    try {
      const url = await uploadFile("property-documents", file);
      setDocs((d) => [...d, {
        document_name: file.name,
        document_url: url
      }]);
    } catch (e) {
      toast.error(e.message);
    }
    setUploading(false);
  }
  const save = useMutation({
    mutationFn: async () => {
      if (!form.title || !form.location || !form.price) throw new Error("Please fill all required fields");
      const payload = {
        title: form.title.trim(),
        slug: slugify(form.title),
        location: form.location.trim(),
        price: Number(form.price),
        area: form.area.trim() || null,
        property_type: form.property_type,
        description: form.description.trim() || null,
        status: form.status,
        map_link: form.map_link.trim() || null,
        map_embed: form.map_embed.trim() || null,
        video_url: form.video_url.trim() || null,
        featured: form.featured,
        amenities: form.amenities.split(",").map((s) => s.trim()).filter(Boolean),
        nearby_landmarks: form.nearby_landmarks.split(",").map((s) => s.trim()).filter(Boolean),
        cover_image: form.cover_image || null
      };
      let propertyId = id;
      if (mode === "new") {
        const {
          data,
          error
        } = await supabase.from("properties").insert(payload).select("id").single();
        if (error) throw error;
        propertyId = data.id;
      } else {
        const {
          error
        } = await supabase.from("properties").update(payload).eq("id", id);
        if (error) throw error;
      }
      if (mode === "edit" && existing) {
        const existingIds = existing.imgs.map((i) => i.id);
        const keptIds = gallery.filter((g) => g.id).map((g) => g.id);
        const toDelete = existingIds.filter((i) => !keptIds.includes(i));
        if (toDelete.length) await supabase.from("property_images").delete().in("id", toDelete);
      }
      const newImgs = gallery.filter((g) => !g.id).map((g, i) => ({
        property_id: propertyId,
        image_url: g.image_url,
        sort_order: i
      }));
      if (newImgs.length) await supabase.from("property_images").insert(newImgs);
      if (mode === "edit" && existing) {
        const existingDocIds = existing.ds.map((i) => i.id);
        const keptDocIds = docs.filter((d) => d.id).map((d) => d.id);
        const toDelete = existingDocIds.filter((i) => !keptDocIds.includes(i));
        if (toDelete.length) await supabase.from("property_documents").delete().in("id", toDelete);
      }
      const newDocs = docs.filter((d) => !d.id).map((d) => ({
        property_id: propertyId,
        document_name: d.document_name,
        document_url: d.document_url
      }));
      if (newDocs.length) await supabase.from("property_documents").insert(newDocs);
    },
    onSuccess: () => {
      toast.success("Saved");
      navigate({
        to: "/admin/properties"
      });
    },
    onError: (e) => toast.error(e.message)
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin/properties", className: "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
      " Back"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-primary mb-8", children: mode === "new" ? "Add Property" : "Edit Property" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
      e.preventDefault();
      save.mutate();
    }, className: "space-y-6 bg-card rounded-2xl p-6 border border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Property Name *", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.title, onChange: (e) => setForm({
          ...form,
          title: e.target.value
        }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Location *", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.location, onChange: (e) => setForm({
          ...form,
          location: e.target.value
        }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Deal Final Offer per acer ₹ per acer (Negotiable) *", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "number", value: form.price, onChange: (e) => setForm({
          ...form,
          price: e.target.value
        }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Area", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "e.g. 200 sq yd", value: form.area, onChange: (e) => setForm({
          ...form,
          area: e.target.value
        }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Type", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: form.property_type, onChange: (e) => setForm({
          ...form,
          property_type: e.target.value
        }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "residential", children: "Residential" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "commercial", children: "Commercial" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "agricultural", children: "Agricultural" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "industrial", children: "Industrial" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Status", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: form.status, onChange: (e) => setForm({
          ...form,
          status: e.target.value
        }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "available", children: "Available" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "reserved", children: "Reserved" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "sold", children: "Sold" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: form.description, onChange: (e) => setForm({
        ...form,
        description: e.target.value
      }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Amenities (comma separated)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.amenities, onChange: (e) => setForm({
        ...form,
        amenities: e.target.value
      }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Nearby Landmarks (comma separated)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: form.nearby_landmarks, onChange: (e) => setForm({
        ...form,
        nearby_landmarks: e.target.value
      }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Google Maps Location Link (URL)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "https://maps.app.goo.gl/…", value: form.map_link, onChange: (e) => setForm({
        ...form,
        map_link: e.target.value
      }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Google Maps Embed (iframe HTML)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 2, value: form.map_embed, onChange: (e) => setForm({
        ...form,
        map_embed: e.target.value
      }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background font-mono text-xs" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Property Video URL (YouTube or uploaded link)", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "https://youtube.com/… or upload below", value: form.video_url, onChange: (e) => setForm({
        ...form,
        video_url: e.target.value
      }), className: "w-full px-3 py-2.5 rounded-md border border-input bg-background" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: form.featured, onChange: (e) => setForm({
          ...form,
          featured: e.target.checked
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "Featured Property" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Cover Image (shown on listing card)", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
        form.cover_image ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: form.cover_image, className: "w-40 h-28 object-cover rounded border border-border", alt: "" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setForm({
            ...form,
            cover_image: ""
          }), className: "absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-40 h-28 rounded border border-dashed border-border bg-secondary flex items-center justify-center text-xs text-muted-foreground", children: "No cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex items-center gap-2 cursor-pointer bg-primary text-primary-foreground px-4 py-2.5 rounded-md text-sm font-medium hover:opacity-90", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
          " ",
          form.cover_image ? "Replace cover image" : "Upload cover image",
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", onChange: (e) => e.target.files?.[0] && onCoverUpload(e.target.files[0]), className: "hidden" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Field, { label: "Gallery Images", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-4 gap-2 mb-3", children: gallery.map((g, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square rounded overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: g.image_url, className: "w-full h-full object-cover", alt: "" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setGallery(gallery.filter((_, idx) => idx !== i)), className: "absolute top-1 right-1 bg-destructive text-white rounded-full p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }) })
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex items-center gap-2 cursor-pointer bg-secondary px-4 py-2 rounded-md text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
          " Upload images",
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", multiple: true, onChange: (e) => e.target.files && onGalleryUpload(e.target.files), className: "hidden" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Field, { label: "Documents (Brochure, Layout, Approvals)", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 mb-3", children: docs.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-secondary rounded p-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
            d.document_name
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setDocs(docs.filter((_, idx) => idx !== i)), className: "text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }) })
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex items-center gap-2 cursor-pointer bg-secondary px-4 py-2 rounded-md text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
          " Upload document",
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", onChange: (e) => e.target.files?.[0] && onDocUpload(e.target.files[0]), className: "hidden" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Upload Property Video (MP4, WebM)", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        form.video_url && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-secondary rounded p-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 truncate", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: form.video_url })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setForm({
            ...form,
            video_url: ""
          }), className: "text-destructive", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex items-center gap-2 cursor-pointer bg-secondary px-4 py-2 rounded-md text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
          " Upload video file",
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "video/*", onChange: async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setUploading(true);
            try {
              const url = await uploadFile("property-images", file);
              setForm((f) => ({
                ...f,
                video_url: url
              }));
              toast.success("Video uploaded");
            } catch (err) {
              toast.error(err.message);
            }
            setUploading(false);
          }, className: "hidden" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: save.isPending || uploading, className: "w-full bg-primary text-primary-foreground py-3 rounded-md font-medium disabled:opacity-60", children: save.isPending ? "Saving…" : uploading ? "Uploading…" : "Save Property" })
    ] })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-wider text-muted-foreground font-medium mb-2 block", children: label }),
    children
  ] });
}
const $$splitComponentImporter = () => import("./admin.properties._id.edit-Z2Q9bPlm.mjs");
const Route = createFileRoute("/admin/properties/$id/edit")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const PropertiesRoute = Route$b.update({
  id: "/properties",
  path: "/properties",
  getParentRoute: () => Route$c
});
const ContactRoute = Route$a.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$c
});
const AdminRoute = Route$9.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$c
});
const AboutRoute = Route$8.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$c
});
const IndexRoute = Route$7.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$c
});
const AdminIndexRoute = Route$6.update({
  id: "/",
  path: "/",
  getParentRoute: () => AdminRoute
});
const PropertySlugRoute = Route$5.update({
  id: "/property/$slug",
  path: "/property/$slug",
  getParentRoute: () => Route$c
});
const AdminPropertiesRoute = Route$4.update({
  id: "/properties",
  path: "/properties",
  getParentRoute: () => AdminRoute
});
const AdminLoginRoute = Route$3.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => AdminRoute
});
const AdminInquiriesRoute = Route$2.update({
  id: "/inquiries",
  path: "/inquiries",
  getParentRoute: () => AdminRoute
});
const AdminPropertiesNewRoute = Route$1.update({
  id: "/new",
  path: "/new",
  getParentRoute: () => AdminPropertiesRoute
});
const AdminPropertiesIdEditRoute = Route.update({
  id: "/$id/edit",
  path: "/$id/edit",
  getParentRoute: () => AdminPropertiesRoute
});
const AdminPropertiesRouteChildren = {
  AdminPropertiesNewRoute,
  AdminPropertiesIdEditRoute
};
const AdminPropertiesRouteWithChildren = AdminPropertiesRoute._addFileChildren(
  AdminPropertiesRouteChildren
);
const AdminRouteChildren = {
  AdminInquiriesRoute,
  AdminLoginRoute,
  AdminPropertiesRoute: AdminPropertiesRouteWithChildren,
  AdminIndexRoute
};
const AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AdminRoute: AdminRouteWithChildren,
  ContactRoute,
  PropertiesRoute,
  PropertySlugRoute
};
const routeTree = Route$c._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  FAQS as F,
  PropertyForm as P,
  Route$b as R,
  Route$5 as a,
  Route as b,
  formatPrice as f,
  heroDmicInterchange as h,
  router as r,
  slugify as s
};
