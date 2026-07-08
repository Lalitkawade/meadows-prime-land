import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { MapPin, Maximize2, Phone, MessageCircle, ExternalLink, FileDown, ChevronLeft, Check } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/lib/format";
import { site, waLink, telLink } from "@/lib/site";

export const Route = createFileRoute("/property/$slug")({
  head: ({ params }) => {
    const displayTitle = params.slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    return {
      meta: [
        { title: `${displayTitle} | Plots & Land near Bidkin DMIC` },
        { name: "description", content: `Price, photos, map and documents for ${displayTitle.toLowerCase()}. Verified NA plots and agricultural land near Bidkin DMIC & AURIC. Book site visit.` },
        { property: "og:title", content: `${displayTitle} | Plots & Land near Bidkin DMIC` },
        { property: "og:description", content: `Price, photos, map and documents for ${displayTitle.toLowerCase()}. Verified NA plots and agricultural land near Bidkin DMIC & AURIC.` },
      ],
      links: [
        { rel: "canonical", href: `https://themeadowsrealestate.in/property/${params.slug}` }
      ]
    };
  },
  component: PropertyDetail,
});

function PropertyDetail() {
  const { slug } = Route.useParams();
  const [active, setActive] = useState(0);

  const { data, isLoading } = useQuery({
    queryKey: ["property", slug],
    queryFn: async () => {
      const { data: prop } = await supabase
        .from("properties")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (!prop) return null;
      const [{ data: images }, { data: docs }] = await Promise.all([
        supabase.from("property_images").select("*").eq("property_id", prop.id).order("sort_order"),
        supabase.from("property_documents").select("*").eq("property_id", prop.id),
      ]);
      return { prop, images: images ?? [], docs: docs ?? [] };
    },
  });

  if (isLoading) return <SiteLayout><div className="container mx-auto px-6 py-32 text-center text-muted-foreground">Loading…</div></SiteLayout>;
  if (!data?.prop) throw notFound();

  const { prop, images, docs } = data;
  const gallery = images.length > 0 ? images.map((i) => i.image_url) : prop.cover_image ? [prop.cover_image] : [];
  const mainImg = gallery[active] ?? null;
  const waMsg = `Hi, I'm interested in ${prop.title} at ${prop.location}.`;

  return (
    <SiteLayout>
      {prop && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateListing",
              "name": prop.title,
              "description": prop.description || `${prop.property_type || "Plot"} for sale in ${prop.location} near Bidkin DMIC`,
              "url": `https://themeadowsrealestate.in/property/${prop.slug}`,
              "image": prop.cover_image,
              "address": {
                "@type": "PostalAddress",
                "addressLocality": prop.location,
                "addressCountry": "IN"
              },
              "offers": {
                "@type": "Offer",
                "price": prop.price,
                "priceCurrency": "INR"
              },
              "about": {
                "@type": "Place",
                "name": prop.title,
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": prop.location,
                  "addressCountry": "IN"
                },
                "additionalProperty": [
                  {
                    "@type": "PropertyValue",
                    "name": "Area",
                    "value": prop.area
                  },
                  {
                    "@type": "PropertyValue",
                    "name": "Type",
                    "value": prop.property_type
                  }
                ]
              }
            })
          }}
        />
      )}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <Link to="/properties" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
          <ChevronLeft className="w-4 h-4" /> Back to listings
        </Link>

        {/* TOP HORIZONTAL ROW: Cover photo | Details | Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-10 items-start">
          {/* Cover photo */}
          <div className="space-y-2 lg:space-y-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted shadow-luxury">
              {mainImg ? <img src={mainImg} alt={`${prop.property_type || "Plot"} for sale in ${prop.location} near Bidkin DMIC`} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-muted-foreground">No image</div>}
            </div>
            {gallery.length > 1 && (
              <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-8 gap-2">
                {gallery.slice(0, 12).map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 hover:shadow-md ${
                      i === active ? "border-gold shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={g} alt={`${prop.property_type || "Plot"} for sale in ${prop.location} near Bidkin DMIC - view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
              <div className="min-w-0">
                <span className="text-xs uppercase tracking-wider text-gold font-medium">{prop.property_type}</span>
                <h1 className="font-display text-3xl sm:text-4xl text-primary mt-1 leading-tight">{prop.title}</h1>
                <p className="flex items-center gap-1.5 text-muted-foreground mt-3"><MapPin className="w-4 h-4 text-gold shrink-0" />{prop.location}</p>
              </div>
              <span className={`shrink-0 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold ${prop.status === "available" ? "bg-emerald-600 text-white" : prop.status === "sold" ? "bg-destructive text-destructive-foreground" : "bg-gold text-gold-foreground"}`}>
                {prop.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 my-4 p-5 bg-card rounded-2xl border border-border hover:border-gold/30 transition-colors">
              <div className="space-y-1 text-center sm:text-left">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Deal Final Offer</div>
                <div className="font-display text-2xl text-gold font-semibold">₹ {formatPrice(prop.price)}</div>
                <div className="text-xs text-muted-foreground font-medium">per Acre (Negotiable)</div>
              </div>
              <div className="space-y-1 text-center sm:text-left border-l border-border pl-4">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Area</div>
                <div className="font-display text-2xl text-primary font-semibold flex items-center justify-center sm:justify-start gap-1.5">
                  <Maximize2 className="w-5 h-5 text-gold shrink-0" />
                  {prop.area || "—"}
                </div>
                <div className="text-xs text-muted-foreground font-medium">Total Size</div>
              </div>
              <div className="col-span-2 border-t border-border pt-4 space-y-1">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium mb-1">Type</div>
                <div className="font-display text-sm text-primary font-semibold capitalize px-3 py-1.5 bg-primary/5 rounded-md inline-block">
                  {prop.property_type}
                </div>
              </div>
            </div>

            {prop.description && (
              <div className="text-sm text-foreground/80 leading-relaxed line-clamp-4 whitespace-pre-line">
                {prop.description}
              </div>
            )}
          </div>

          {/* Contact details */}
          <aside className="lg:sticky lg:top-24 self-start">
            <div className="bg-card rounded-2xl border border-border p-4 shadow-luxury">
              <h3 className="font-display text-xl text-primary mb-1">Interested?</h3>
              <p className="text-xs text-muted-foreground mb-4">Reach out for a site visit, pricing details or documentation.</p>
              <div className="grid gap-2 mb-4">
                <a href={telLink} className="flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 py-2.5 rounded-md font-medium text-sm">
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a href={waLink(waMsg)} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 bg-[#25D366] text-white hover:opacity-90 py-2.5 rounded-md font-medium text-sm">
                  <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Inquiry
                </a>
                {prop.map_link && (
                  <a href={prop.map_link} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:bg-accent py-2.5 rounded-md font-medium text-sm border border-border">
                    <MapPin className="w-4 h-4" /> View on Maps
                  </a>
                )}
              </div>
              <InquiryForm propertyId={prop.id} propertyTitle={prop.title} />
            </div>
          </aside>
        </div>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-10">
          <div>
            {prop.description && (
              <section className="mb-10">
                <h2 className="font-display text-2xl text-primary mb-3">About this property</h2>
                <p className="text-foreground/80 leading-relaxed whitespace-pre-line">{prop.description}</p>
              </section>
            )}

            {(prop as any).video_url && (
              <section className="mb-10">
                <h2 className="font-display text-2xl text-primary mb-4">Property Video</h2>
                {/youtube\.com|youtu\.be/.test((prop as any).video_url) ? (
                  <div className="aspect-video rounded-2xl overflow-hidden border border-border">
                    <iframe
                      src={(prop as any).video_url.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/")}
                      className="w-full h-full" allowFullScreen title="Property video"
                    />
                  </div>
                ) : (
                  <video src={(prop as any).video_url} controls className="w-full rounded-2xl border border-border" />
                )}
              </section>
            )}


            {(prop.amenities?.length ?? 0) > 0 && (
              <section className="mb-10">
                <h2 className="font-display text-2xl text-primary mb-6">Amenities & Features</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(prop.amenities ?? []).map((a: string) => (
                    <div key={a} className="bg-card border border-border rounded-lg p-4 hover:border-gold/50 transition-colors flex items-start gap-3">
                      <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground font-medium">{a}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(prop.nearby_landmarks?.length ?? 0) > 0 && (
              <section className="mb-10">
                <h2 className="font-display text-2xl text-primary mb-6">Nearby Landmarks</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(prop.nearby_landmarks ?? []).map((l: string) => (
                    <div key={l} className="bg-card border border-border rounded-lg p-4 hover:border-gold/50 transition-colors flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground font-medium">{l}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(prop.map_embed || prop.map_link) && (
              <section className="mb-10">
                <h2 className="font-display text-2xl text-primary mb-4">Location</h2>
                {prop.map_embed ? (
                  <div className="aspect-video rounded-2xl overflow-hidden border border-border" dangerouslySetInnerHTML={{ __html: prop.map_embed }} />
                ) : (
                  <a href={prop.map_link ?? "#"} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-primary font-medium">
                    View on Google Maps <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </section>
            )}

            {docs.length > 0 && (
              <section className="mb-10">
                <h2 className="font-display text-2xl text-primary mb-6">Documents</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {docs.map((d) => (
                    <a key={d.id} href={d.document_url} target="_blank" rel="noopener" className="group bg-card border border-border rounded-lg p-5 hover:border-gold/50 hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-colors">
                        <FileDown className="w-6 h-6 text-gold" />
                      </div>
                      <span className="text-sm font-medium text-foreground mb-2 line-clamp-2">{d.document_name}</span>
                      <span className="text-xs text-gold font-semibold uppercase tracking-wider">Download</span>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}

function InquiryForm({ propertyId, propertyTitle }: { propertyId: string; propertyTitle: string }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: `I'm interested in ${propertyTitle}.` });

  const mut = useMutation({
    mutationFn: async () => {
      if (!form.name.trim() || !form.phone.trim()) throw new Error("Name and phone are required");
      const { error } = await supabase.from("inquiries").insert({
        name: form.name.trim().slice(0, 100),
        phone: form.phone.trim().slice(0, 20),
        email: form.email.trim().slice(0, 200) || null,
        message: form.message.trim().slice(0, 1000) || null,
        property_id: propertyId,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Inquiry sent! We'll get back to you shortly.");
      setForm({ name: "", phone: "", email: "", message: "" });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); mut.mutate(); }} className="space-y-2 pt-3 border-t border-border">
      <p className="text-xs uppercase tracking-wider text-gold font-medium mb-2">Quick Inquiry</p>
      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm" />
      <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Mobile number" className="w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm" />
      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email (optional)" className="w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm" />
      <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={2} placeholder="Message" className="w-full px-3 py-2.5 rounded-md border border-input bg-background text-sm resize-none" />
      <button disabled={mut.isPending} className="w-full bg-gold text-gold-foreground hover:opacity-90 py-2.5 rounded-md font-medium text-sm disabled:opacity-60">
        {mut.isPending ? "Sending…" : "Send Inquiry"}
      </button>
    </form>
  );
}
