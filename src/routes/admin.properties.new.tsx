import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ChevronLeft, Upload, X, FileText, Video } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { slugify } from "@/lib/format";

export const Route = createFileRoute("/admin/properties/new")({
  component: () => <PropertyForm mode="new" />,
});

type Props = { mode: "new" } | { mode: "edit"; id: string };

export function PropertyForm({ mode, id }: { mode: "new" | "edit"; id?: string }) {
  const navigate = useNavigate();
  const defaultForm = {
    title: "", location: "", price: "", area: "", property_type: "residential",
    description: "", status: "available", map_link: "", map_embed: "", featured: false,
    amenities: "", nearby_landmarks: "", cover_image: "", video_url: "",
  };

  const [form, setForm] = useState(defaultForm);
  const [gallery, setGallery] = useState<{ id?: string; image_url: string }[]>([]);
  const [docs, setDocs] = useState<{ id?: string; document_name: string; document_url: string }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [showDraft, setShowDraft] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const saveDraft = () => {
    if (mode !== "new" || typeof window === "undefined") return;
    const storageKey = "property-form-draft";
    try {
      const payload = { form, gallery, docs };
      console.debug("[draft] saving draft", payload);
      localStorage.setItem(storageKey, JSON.stringify(payload));
      setLastSavedAt(new Date().toISOString());
    } catch (e) {
      console.error("[draft] failed to save draft:", e);
    }
  };

  useEffect(() => {
    if (mode !== "new" || typeof window === "undefined") return;

    try {
      const saved = localStorage.getItem("property-form-draft");
      console.debug("[draft] raw saved payload:", saved);
      if (saved) {
        const parsed = JSON.parse(saved);
        console.debug("[draft] parsed payload:", parsed);
        if (parsed) {
          setForm(parsed.form ?? defaultForm);
          setGallery(parsed.gallery ?? []);
          setDocs(parsed.docs ?? []);
          setDraftRestored(true);
        }
      }
    } catch (e) {
      console.error("[draft] Failed to restore draft from localStorage:", e);
    } finally {
      setIsReady(true);
    }
  }, [mode]);

  useEffect(() => {
    if (!isReady || mode !== "new" || typeof window === "undefined") return;
    saveDraft();
  }, [form, gallery, docs, mode, isReady]);

  useEffect(() => {
    if (mode !== "new" || typeof window === "undefined") return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") saveDraft();
    };
    const handleBeforeUnload = () => saveDraft();
    const handlePageHide = () => saveDraft();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [form, gallery, docs, mode, isReady]);

  const { data: existing } = useQuery({
    queryKey: ["property-edit", id],
    queryFn: async () => {
      if (!id) return null;
      const [{ data: p }, { data: imgs }, { data: ds }] = await Promise.all([
        supabase.from("properties").select("*").eq("id", id).single(),
        supabase.from("property_images").select("*").eq("property_id", id).order("sort_order"),
        supabase.from("property_documents").select("*").eq("property_id", id),
      ]);
      return { p, imgs: imgs ?? [], ds: ds ?? [] };
    },
    enabled: mode === "edit" && !!id,
  });

  useEffect(() => {
    if (existing?.p) {
      const p = existing.p;
      setForm({
        title: p.title, location: p.location, price: String(p.price), area: p.area ?? "",
        property_type: p.property_type, description: p.description ?? "", status: p.status,
        map_link: p.map_link ?? "", map_embed: p.map_embed ?? "", featured: p.featured,
        amenities: (p.amenities ?? []).join(", "),
        nearby_landmarks: (p.nearby_landmarks ?? []).join(", "),
        cover_image: p.cover_image ?? "",
        video_url: (p as any).video_url ?? "",
      });
      setGallery(existing.imgs);
      setDocs(existing.ds);
    }
  }, [existing]);

  async function uploadFile(bucket: string, file: File): Promise<string> {
    const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const { error } = await supabase.storage.from(bucket).upload(path, file);
    if (error) throw error;
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  }

  async function onCoverUpload(file: File) {
    setUploading(true);
    try {
      const url = await uploadFile("property-images", file);
      setForm((f) => ({ ...f, cover_image: url }));
      toast.success("Cover uploaded");
    } catch (e: any) { toast.error(e.message); }
    setUploading(false);
  }

  async function onGalleryUpload(files: FileList) {
    setUploading(true);
    try {
      for (const f of Array.from(files)) {
        const url = await uploadFile("property-images", f);
        setGallery((g) => [...g, { image_url: url }]);
      }
      toast.success("Images uploaded");
    } catch (e: any) { toast.error(e.message); }
    setUploading(false);
  }

  async function onDocUpload(file: File) {
    setUploading(true);
    try {
      const url = await uploadFile("property-documents", file);
      setDocs((d) => [...d, { document_name: file.name, document_url: url }]);
    } catch (e: any) { toast.error(e.message); }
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
        cover_image: form.cover_image || null,
      };

      let propertyId = id;
      if (mode === "new") {
        const { data, error } = await supabase.from("properties").insert(payload).select("id").single();
        if (error) throw error;
        propertyId = data.id;
      } else {
        const { error } = await supabase.from("properties").update(payload).eq("id", id!);
        if (error) throw error;
      }

      // sync gallery: delete missing, insert new
      if (mode === "edit" && existing) {
        const existingIds = existing.imgs.map((i) => i.id);
        const keptIds = gallery.filter((g) => g.id).map((g) => g.id!);
        const toDelete = existingIds.filter((i) => !keptIds.includes(i));
        if (toDelete.length) await supabase.from("property_images").delete().in("id", toDelete);
      }
      const newImgs = gallery.filter((g) => !g.id).map((g, i) => ({ property_id: propertyId!, image_url: g.image_url, sort_order: i }));
      if (newImgs.length) await supabase.from("property_images").insert(newImgs);

      // docs
      if (mode === "edit" && existing) {
        const existingDocIds = existing.ds.map((i) => i.id);
        const keptDocIds = docs.filter((d) => d.id).map((d) => d.id!);
        const toDelete = existingDocIds.filter((i) => !keptDocIds.includes(i));
        if (toDelete.length) await supabase.from("property_documents").delete().in("id", toDelete);
      }
      const newDocs = docs.filter((d) => !d.id).map((d) => ({ property_id: propertyId!, document_name: d.document_name, document_url: d.document_url }));
      if (newDocs.length) await supabase.from("property_documents").insert(newDocs);
    },
    onSuccess: () => { 
      toast.success("Saved"); 
      if (mode === "new") localStorage.removeItem("property-form-draft");
      navigate({ to: "/admin/properties" }); 
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="max-w-4xl">
      {draftRestored && mode === "new" && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <p className="text-sm text-blue-900">✓ Your draft has been restored. Continue where you left off!</p>
            <div className="flex items-center gap-3">
              {lastSavedAt && <span className="text-xs text-muted-foreground">Last saved: {new Date(lastSavedAt).toLocaleString()}</span>}
              <button type="button" onClick={() => setShowDraft((s) => !s)} className="text-xs text-blue-700 hover:text-blue-900 font-medium">
                {showDraft ? "Hide Draft" : "Show Draft"}
              </button>
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem("property-form-draft");
                  setDraftRestored(false);
                  setForm({
                    title: "", location: "", price: "", area: "", property_type: "residential",
                    description: "", status: "available", map_link: "", map_embed: "", featured: false,
                    amenities: "", nearby_landmarks: "", cover_image: "", video_url: "",
                  });
                  setGallery([]);
                  setDocs([]);
                  setLastSavedAt(null);
                }}
                className="text-xs text-blue-700 hover:text-blue-900 font-medium"
              >
                Start Fresh
              </button>
            </div>
          </div>
          {showDraft && (
            <pre className="mt-3 max-h-48 overflow-auto text-xs bg-white p-2 rounded border border-border">{JSON.stringify({ form, gallery, docs }, null, 2)}</pre>
          )}
        </div>
      )}
      <Link to="/admin/properties" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-4"><ChevronLeft className="w-4 h-4" /> Back</Link>
      <h1 className="font-display text-4xl text-primary mb-8">{mode === "new" ? "Add Property" : "Edit Property"}</h1>

      <form onSubmit={(e) => { e.preventDefault(); save.mutate(); }} className="space-y-6 bg-card rounded-2xl p-6 border border-border">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Property Name *"><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background" /></Field>
          <Field label="Location *"><input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background" /></Field>
          <Field label="Deal Final Offer per acer ₹ per acer (Negotiable) *"><input required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background" /></Field>
          <Field label="Area"><input placeholder="e.g. 200 sq yd" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background" /></Field>
          <Field label="Type"><select value={form.property_type} onChange={(e) => setForm({ ...form, property_type: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background"><option value="residential">Residential</option><option value="commercial">Commercial</option><option value="agricultural">Agricultural</option><option value="industrial">Industrial</option></select></Field>
          <Field label="Status"><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background"><option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option></select></Field>
        </div>

        <Field label="Description"><textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background" /></Field>
        <Field label="Amenities (comma separated)"><input value={form.amenities} onChange={(e) => setForm({ ...form, amenities: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background" /></Field>
        <Field label="Nearby Landmarks (comma separated)"><input value={form.nearby_landmarks} onChange={(e) => setForm({ ...form, nearby_landmarks: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background" /></Field>
        <Field label="Google Maps Location Link (URL)"><input placeholder="https://maps.app.goo.gl/…" value={form.map_link} onChange={(e) => setForm({ ...form, map_link: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background" /></Field>
        <Field label="Google Maps Embed (iframe HTML)"><textarea rows={2} value={form.map_embed} onChange={(e) => setForm({ ...form, map_embed: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background font-mono text-xs" /></Field>
        <Field label="Property Video URL (YouTube or uploaded link)"><input placeholder="https://youtube.com/… or upload below" value={form.video_url} onChange={(e) => setForm({ ...form, video_url: e.target.value })} className="w-full px-3 py-2.5 rounded-md border border-input bg-background" /></Field>

        <label className="flex items-center gap-2"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /><span className="text-sm">Featured Property</span></label>

        <Field label="Cover Image (shown on listing card)">
          <div className="flex items-start gap-4">
            {form.cover_image ? (
              <div className="relative">
                <img src={form.cover_image} className="w-40 h-28 object-cover rounded border border-border" alt="" />
                <button type="button" onClick={() => setForm({ ...form, cover_image: "" })} className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1"><X className="w-3 h-3" /></button>
              </div>
            ) : (
              <div className="w-40 h-28 rounded border border-dashed border-border bg-secondary flex items-center justify-center text-xs text-muted-foreground">No cover</div>
            )}
            <label className="inline-flex items-center gap-2 cursor-pointer bg-primary text-primary-foreground px-4 py-2.5 rounded-md text-sm font-medium hover:opacity-90">
              <Upload className="w-4 h-4" /> {form.cover_image ? "Replace cover image" : "Upload cover image"}
              <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && onCoverUpload(e.target.files[0])} className="hidden" />
            </label>
          </div>
        </Field>

        <Field label="Gallery Images">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-3">
            {gallery.map((g, i) => (
              <div key={i} className="relative aspect-square rounded overflow-hidden">
                <img src={g.image_url} className="w-full h-full object-cover" alt="" />
                <button type="button" onClick={() => setGallery(gallery.filter((_, idx) => idx !== i))} className="absolute top-1 right-1 bg-destructive text-white rounded-full p-1"><X className="w-3 h-3" /></button>
              </div>
            ))}
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer bg-secondary px-4 py-2 rounded-md text-sm">
            <Upload className="w-4 h-4" /> Upload images
            <input type="file" accept="image/*" multiple onChange={(e) => e.target.files && onGalleryUpload(e.target.files)} className="hidden" />
          </label>
        </Field>

        <Field label="Documents (Brochure, Layout, Approvals)">
          <div className="space-y-2 mb-3">
            {docs.map((d, i) => (
              <div key={i} className="flex items-center justify-between bg-secondary rounded p-3 text-sm">
                <span className="flex items-center gap-2"><FileText className="w-4 h-4" />{d.document_name}</span>
                <button type="button" onClick={() => setDocs(docs.filter((_, idx) => idx !== i))} className="text-destructive"><X className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer bg-secondary px-4 py-2 rounded-md text-sm">
            <Upload className="w-4 h-4" /> Upload document
            <input type="file" onChange={(e) => e.target.files?.[0] && onDocUpload(e.target.files[0])} className="hidden" />
          </label>
        </Field>
        <Field label="Upload Property Video (MP4, WebM)">
          <div className="space-y-2">
            {form.video_url && (
              <div className="flex items-center justify-between bg-secondary rounded p-3 text-sm">
                <span className="flex items-center gap-2 truncate"><Video className="w-4 h-4" /><span className="truncate">{form.video_url}</span></span>
                <button type="button" onClick={() => setForm({ ...form, video_url: "" })} className="text-destructive"><X className="w-4 h-4" /></button>
              </div>
            )}
            <label className="inline-flex items-center gap-2 cursor-pointer bg-secondary px-4 py-2 rounded-md text-sm">
              <Upload className="w-4 h-4" /> Upload video file
              <input type="file" accept="video/*" onChange={async (e) => {
                const file = e.target.files?.[0]; if (!file) return;
                setUploading(true);
                try {
                  const url = await uploadFile("property-images", file);
                  setForm((f) => ({ ...f, video_url: url }));
                  toast.success("Video uploaded");
                } catch (err: any) { toast.error(err.message); }
                setUploading(false);
              }} className="hidden" />
            </label>
          </div>
        </Field>

        <button disabled={save.isPending || uploading} className="w-full bg-primary text-primary-foreground py-3 rounded-md font-medium disabled:opacity-60">
          {save.isPending ? "Saving…" : uploading ? "Uploading…" : "Save Property"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="text-xs uppercase tracking-wider text-muted-foreground font-medium mb-2 block">{label}</span>{children}</label>;
}
