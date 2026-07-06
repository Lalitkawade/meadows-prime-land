import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery, a as useMutation } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { s as supabase } from "./client-J2hmDGqV.mjs";
import { s as slugify } from "./router-wB6FEOPP.mjs";
import { C as ChevronLeft, X, U as Upload, F as FileText, V as Video } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/zod.mjs";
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
const SplitComponent = () => /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyForm, { mode: "new" });
export {
  PropertyForm,
  SplitComponent as component
};
