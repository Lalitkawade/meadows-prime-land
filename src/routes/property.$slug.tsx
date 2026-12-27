import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "sonner";
import {
  MapPin,
  Maximize2,
  Phone,
  MessageCircle,
  ExternalLink,
  FileDown,
  ChevronLeft,
  ChevronRight,
  Check,
  Share2,
  X,
  Expand,
  Star,
  Tag,
  ShieldCheck,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PropertyCard } from "@/components/PropertyCard";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice, getPriceSubLabel, getYoutubeEmbedUrl, extractIframeSrc } from "@/lib/format";
import { waLink, telLink } from "@/lib/site";

export const Route = createFileRoute("/property/$slug")({
  head: ({ params }) => {
    const displayTitle = params.slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    return {
      meta: [
        { title: `${displayTitle} | Plots & Land near Bidkin DMIC` },
        {
          name: "description",
          content: `Price, photos, map and documents for ${displayTitle.toLowerCase()}. Verified NA plots and agricultural land near Bidkin DMIC & AURIC. Book site visit.`,
        },
        { property: "og:title", content: `${displayTitle} | Plots & Land near Bidkin DMIC` },
        {
          property: "og:description",
          content: `Price, photos, map and documents for ${displayTitle.toLowerCase()}. Verified NA plots and agricultural land near Bidkin DMIC & AURIC.`,
        },
      ],
      links: [{ rel: "canonical", href: `https://themeadowsrealestate.in/property/${params.slug}` }],
    };
  },
  component: PropertyDetail,
});

function PropertyDetail() {
  const { slug } = Route.useParams();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["property", slug],
    queryFn: async () => {
      const { data: prop } = await supabase
        .from("properties")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (!prop) return null;
      const [{ data: images }, { data: docs }, { data: related }] = await Promise.all([
        supabase.from("property_images").select("*").eq("property_id", prop.id).order("sort_order"),
        supabase.from("property_documents").select("*").eq("property_id", prop.id),
        supabase
          .from("properties")
          .select(
            "id,slug,title,location,price,area,status,cover_image,featured,property_type,property_images(image_url,sort_order)",
          )
          .neq("id", prop.id)
          .order("featured", { ascending: false })
          .order("created_at", { ascending: false })
          .limit(3),
      ]);
      const relatedMapped = (related ?? []).map((p: any) => ({
        ...p,
        cover_image:
          p.cover_image ||
          [...(p.property_images ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0]?.image_url ||
          null,
      }));
      return { prop, images: images ?? [], docs: docs ?? [], related: relatedMapped };
    },
  });

  const gallery = (() => {
    if (!data?.prop) return [];
    const list =
      data.images.length > 0
        ? data.images.map((i) => i.image_url)
        : data.prop.cover_image
          ? [data.prop.cover_image]
          : [];
    // Ensure cover image appears first if not already in images
    if (data.prop.cover_image && !list.includes(data.prop.cover_image)) {
      return [data.prop.cover_image, ...list];
    }
    return list;
  })();

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevPhoto = useCallback(
    () =>
      setLightboxIdx((cur) =>
        cur === null || gallery.length === 0 ? null : (cur - 1 + gallery.length) % gallery.length,
      ),
    [gallery.length],
  );
  const nextPhoto = useCallback(
    () =>
      setLightboxIdx((cur) =>
        cur === null || gallery.length === 0 ? null : (cur + 1) % gallery.length,
      ),
    [gallery.length],
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") prevPhoto();
      else if (e.key === "ArrowRight") nextPhoto();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, closeLightbox, prevPhoto, nextPhoto]);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share && data?.prop) {
        await navigator.share({ title: data.prop.title, text: data.prop.location, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast.success("Listing link copied to clipboard");
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        toast.success("Listing link copied to clipboard");
      } catch {
        toast.error("Unable to share link");
      }
    }
  };

  if (isLoading) {
    return (
      <SiteLayout>
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-10 animate-pulse space-y-8">
          <div className="h-4 w-32 bg-secondary rounded" />
          <div className="h-[420px] bg-secondary rounded-xl" />
          <div className="grid lg:grid-cols-[1.65fr_1fr] gap-10">
            <div className="space-y-4">
              <div className="h-10 w-2/3 bg-secondary rounded" />
              <div className="h-5 w-1/3 bg-secondary rounded" />
              <div className="h-28 bg-secondary rounded-xl" />
              <div className="h-40 bg-secondary rounded-xl" />
            </div>
            <div className="h-96 bg-secondary rounded-xl" />
          </div>
        </div>
      </SiteLayout>
    );
  }

  if (!data?.prop) throw notFound();

  const { prop, docs, related } = data;
  const waMsg = `Hi The Meadows, I'm interested in ${prop.title} at ${prop.location}.`;
  const youtubeEmbed = getYoutubeEmbedUrl((prop as any).video_url);
  const mapEmbedSrc = extractIframeSrc(prop.map_embed);
  const status = (prop.status || "available").toLowerCase();
  const isSold = status === "sold";
  const isReserved = status === "reserved";

  const statusClasses = isSold
    ? "bg-destructive/15 text-destructive border-destructive/20"
    : isReserved
      ? "bg-gold/20 text-primary border-gold/40"
      : "bg-secondary text-primary border-border";

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            name: prop.title,
            description:
              prop.description ||
              `${prop.property_type || "Plot"} for sale in ${prop.location} near Bidkin DMIC`,
            url: `https://themeadowsrealestate.in/property/${prop.slug}`,
            image: prop.cover_image,
            address: {
              "@type": "PostalAddress",
              addressLocality: prop.location,
              addressCountry: "IN",
            },
            offers: {
              "@type": "Offer",
              price: prop.price,
              priceCurrency: "INR",
            },
            about: {
              "@type": "Place",
              name: prop.title,
              address: {
                "@type": "PostalAddress",
                addressLocality: prop.location,
                addressCountry: "IN",
              },
              additionalProperty: [
                { "@type": "PropertyValue", name: "Area", value: prop.area },
                { "@type": "PropertyValue", name: "Type", value: prop.property_type },
              ],
            },
          }),
        }}
      />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 pt-5 sm:pt-8 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-12">
        {/* Top breadcrumb & share row */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <Link
            to="/properties"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Listings
          </Link>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-card text-xs font-medium text-foreground/80 hover:border-gold hover:text-primary transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-gold" /> Share Listing
          </button>
        </div>

        {/* FULL-WIDTH EDITORIAL GALLERY SHOWCASE */}
        <section className="mb-10">
          {gallery.length === 0 ? (
            <div className="aspect-[16/7] rounded-xl bg-secondary border border-border flex flex-col items-center justify-center gap-2 text-muted-foreground">
              <Maximize2 className="w-8 h-8 text-gold/70" />
              <span className="text-xs uppercase tracking-[0.2em]">Photos Coming Soon</span>
            </div>
          ) : gallery.length === 1 ? (
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group relative block w-full aspect-[16/10] sm:aspect-[16/8] rounded-xl overflow-hidden bg-secondary shadow-luxury cursor-zoom-in"
            >
              <img
                src={gallery[0]}
                alt={`${prop.title} in ${prop.location}`}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-charcoal/80 backdrop-blur-sm text-primary-foreground px-4 py-2 text-xs font-medium">
                <Expand className="w-3.5 h-3.5 text-gold" /> View Fullscreen
              </span>
            </button>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* Primary Hero Photo */}
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                className={`group relative block overflow-hidden rounded-xl bg-secondary shadow-luxury cursor-zoom-in aspect-[4/3] sm:aspect-[16/10] md:aspect-auto md:h-[440px] ${
                  gallery.length === 2 ? "md:col-span-7" : "md:col-span-8"
                }`}
              >
                <img
                  src={gallery[0]}
                  alt={`${prop.title} in ${prop.location} — main view`}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-charcoal/80 backdrop-blur-sm text-primary-foreground px-4 py-2 text-xs font-medium">
                  <Expand className="w-3.5 h-3.5 text-gold" /> View All {gallery.length} Photos
                </span>
              </button>

              {/* Side Previews */}
              {gallery.length === 2 ? (
                <button
                  type="button"
                  onClick={() => setLightboxIdx(1)}
                  className="group relative block overflow-hidden rounded-xl bg-secondary cursor-zoom-in md:col-span-5 aspect-[16/10] md:aspect-auto md:h-[440px]"
                >
                  <img
                    src={gallery[1]}
                    alt={`${prop.title} in ${prop.location} — view 2`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </button>
              ) : (
                <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-3 md:h-[440px]">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(1)}
                    className="group relative block overflow-hidden rounded-xl bg-secondary cursor-zoom-in aspect-[4/3] md:aspect-auto md:h-full"
                  >
                    <img
                      src={gallery[1]}
                      alt={`${prop.title} in ${prop.location} — view 2`}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(2)}
                    className="group relative block overflow-hidden rounded-xl bg-secondary cursor-zoom-in aspect-[4/3] md:aspect-auto md:h-full"
                  >
                    <img
                      src={gallery[2]}
                      alt={`${prop.title} in ${prop.location} — view 3`}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    />
                    {gallery.length > 3 && (
                      <div className="absolute inset-0 bg-charcoal/55 group-hover:bg-charcoal/45 transition-colors flex items-center justify-center">
                        <span className="text-primary-foreground font-display text-2xl sm:text-3xl font-medium">
                          +{gallery.length - 3} more
                        </span>
                      </div>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Scrollable Thumbnail Strip when > 3 images */}
          {gallery.length > 3 && (
            <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
              {gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  aria-label={`Open photo ${i + 1}`}
                  className="shrink-0 w-20 h-16 rounded-lg overflow-hidden border border-border hover:border-gold transition-colors cursor-zoom-in"
                >
                  <img
                    src={img}
                    alt={`${prop.title} thumbnail ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* BALANCED 2-COLUMN BODY — sticky sidebar stays alongside entire left content */}
        <div className="grid lg:grid-cols-[1.65fr_1fr] gap-10 xl:gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="min-w-0 space-y-10">
            {/* Title Header */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-gold font-semibold">
                  {prop.property_type || "Plot"}
                </span>
                {prop.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 border border-gold/30 text-primary text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 font-semibold">
                    <Star className="w-3 h-3 text-gold fill-gold" /> Featured
                  </span>
                )}
                <span
                  className={`rounded-full border text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 font-semibold capitalize ${statusClasses}`}
                >
                  {status}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-medium text-primary leading-[1.08]">
                {prop.title}
              </h1>

              <p className="flex items-center gap-1.5 text-muted-foreground mt-3 text-base">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                <span>{prop.location}</span>
              </p>
            </div>

            {/* Clean Specs Strip — single ₹ symbol, smart price unit label */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden border border-border">
              <div className="bg-card p-5">
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-medium">
                  Asking Price
                </div>
                <div className="font-display text-2xl sm:text-3xl text-primary font-semibold mt-1 tabular-nums leading-none">
                  {formatPrice(prop.price)}
                </div>
                <div className="text-[11px] text-gold mt-1.5 font-medium">
                  {getPriceSubLabel(prop.property_type)}
                </div>
              </div>

              <div className="bg-card p-5">
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-medium">
                  Total Area
                </div>
                <div className="font-display text-2xl text-primary font-semibold mt-1 flex items-center gap-1.5">
                  <Maximize2 className="w-4 h-4 text-gold shrink-0" />
                  <span>{prop.area || "—"}</span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-1.5">Plot / Parcel Size</div>
              </div>

              <div className="bg-card p-5">
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-medium">
                  Category
                </div>
                <div className="font-display text-xl text-primary font-semibold mt-1 flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-gold shrink-0" />
                  <span className="truncate">{prop.property_type || "Plot"}</span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-1.5">Property Type</div>
              </div>

              <div className="bg-card p-5">
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-medium">
                  Verification
                </div>
                <div className="font-display text-xl text-primary font-semibold mt-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                  <span>Clear Title</span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-1.5">Legal Checks Ready</div>
              </div>
            </div>

            {/* Description — rendered ONCE */}
            {prop.description && (
              <section className="pt-2">
                <h2 className="font-display text-2xl sm:text-3xl text-primary mb-4 font-medium">
                  About This Property
                </h2>
                <div className="w-12 h-px bg-gold mb-5" />
                <p className="text-foreground/80 leading-relaxed whitespace-pre-line text-[15px]">
                  {prop.description}
                </p>
              </section>
            )}

            {/* Video */}
            {(prop as any).video_url && (
              <section>
                <h2 className="font-display text-2xl sm:text-3xl text-primary mb-4 font-medium">
                  Property Walkthrough
                </h2>
                <div className="w-12 h-px bg-gold mb-5" />
                {youtubeEmbed ? (
                  <div className="aspect-video rounded-xl overflow-hidden border border-border shadow-sm bg-black">
                    <iframe
                      src={youtubeEmbed}
                      className="w-full h-full"
                      allowFullScreen
                      loading="lazy"
                      title={`${prop.title} video tour`}
                    />
                  </div>
                ) : (
                  <video
                    src={(prop as any).video_url}
                    controls
                    className="w-full rounded-xl border border-border shadow-sm bg-black"
                  />
                )}
              </section>
            )}

            {/* Amenities */}
            {(prop.amenities?.length ?? 0) > 0 && (
              <section>
                <h2 className="font-display text-2xl sm:text-3xl text-primary mb-4 font-medium">
                  Amenities &amp; Features
                </h2>
                <div className="w-12 h-px bg-gold mb-5" />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(prop.amenities ?? []).map((a: string) => (
                    <div
                      key={a}
                      className="bg-card border border-border rounded-lg p-4 hover:border-gold/50 transition-colors flex items-center gap-3"
                    >
                      <span className="w-7 h-7 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-gold" />
                      </span>
                      <span className="text-sm text-foreground font-medium">{a}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Nearby Landmarks */}
            {(prop.nearby_landmarks?.length ?? 0) > 0 && (
              <section>
                <h2 className="font-display text-2xl sm:text-3xl text-primary mb-4 font-medium">
                  Nearby Landmarks
                </h2>
                <div className="w-12 h-px bg-gold mb-5" />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(prop.nearby_landmarks ?? []).map((l: string) => (
                    <div
                      key={l}
                      className="bg-card border border-border rounded-lg p-4 hover:border-gold/50 transition-colors flex items-center gap-3"
                    >
                      <span className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center shrink-0">
                        <MapPin className="w-3.5 h-3.5 text-gold" />
                      </span>
                      <span className="text-sm text-foreground font-medium">{l}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Map — safe iframe src extraction */}
            {(mapEmbedSrc || prop.map_link) && (
              <section>
                <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl text-primary font-medium">
                      Location &amp; Connectivity
                    </h2>
                    <div className="w-12 h-px bg-gold mt-3" />
                  </div>
                  {prop.map_link && (
                    <a
                      href={prop.map_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-primary hover:text-gold transition-colors"
                    >
                      Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                {mapEmbedSrc ? (
                  <div className="aspect-video rounded-xl overflow-hidden border border-border shadow-sm bg-secondary">
                    <iframe
                      src={mapEmbedSrc}
                      className="w-full h-full border-0"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map of ${prop.title}`}
                    />
                  </div>
                ) : (
                  <a
                    href={prop.map_link ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 bg-card border border-border hover:border-gold/60 rounded-xl p-6 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-11 h-11 rounded-full bg-primary flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-gold" />
                      </span>
                      <div>
                        <div className="font-display text-xl text-primary">{prop.location}</div>
                        <div className="text-xs text-muted-foreground">
                          View exact pin and directions on Google Maps
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gold shrink-0" />
                  </a>
                )}
              </section>
            )}

            {/* Documents */}
            {docs.length > 0 && (
              <section>
                <h2 className="font-display text-2xl sm:text-3xl text-primary mb-4 font-medium">
                  Documents &amp; Approvals
                </h2>
                <div className="w-12 h-px bg-gold mb-5" />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {docs.map((d) => (
                    <a
                      key={d.id}
                      href={d.document_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-card border border-border rounded-xl p-5 hover:border-gold/60 hover:shadow-luxury transition-all flex items-center gap-4"
                    >
                      <div className="w-11 h-11 rounded-lg bg-gold/15 flex items-center justify-center shrink-0 group-hover:bg-gold/25 transition-colors">
                        <FileDown className="w-5 h-5 text-gold" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-foreground truncate">
                          {d.document_name}
                        </div>
                        <div className="text-[10px] text-gold font-semibold uppercase tracking-[0.18em] mt-0.5">
                          Download
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* RIGHT COLUMN — sticky advisor / inquiry card aligned along full content */}
          <aside id="inquiry-card" className="lg:sticky lg:top-28 scroll-mt-20 lg:scroll-mt-28">
            <div className="bg-card rounded-xl border border-border shadow-luxury overflow-hidden">
              <div className="bg-charcoal text-primary-foreground p-6 border-b border-gold/25">
                <p className="text-[10px] uppercase tracking-[0.26em] text-gold font-semibold">
                  Private Advisory
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium mt-1">
                  Schedule a Site Visit
                </h3>
                <p className="text-xs text-primary-foreground/70 mt-1.5 leading-relaxed">
                  Speak directly with our Bidkin &amp; AURIC specialist for clear documentation and
                  best negotiated pricing.
                </p>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid gap-2.5">
                  <a
                    href={telLink}
                    className="flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground py-3 rounded-lg font-semibold text-xs uppercase tracking-[0.18em] transition-colors"
                  >
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <a
                    href={waLink(waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-whatsapp text-whatsapp-foreground hover:opacity-95 py-3 rounded-lg font-semibold text-xs uppercase tracking-[0.18em] transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp Inquiry
                  </a>
                </div>

                <InquiryForm propertyId={prop.id} propertyTitle={prop.title} />
              </div>
            </div>
          </aside>
        </div>

        {/* RELATED PROPERTIES */}
        {related.length > 0 && (
          <section className="mt-20 pt-16 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold">
                  Continue Exploring
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-primary font-medium mt-2">
                  Similar Plots &amp; Land
                </h2>
              </div>
              <Link
                to="/properties"
                className="text-xs uppercase tracking-[0.2em] font-semibold text-primary hover:text-gold transition-colors"
              >
                View All Listings →
              </Link>
            </div>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <PropertyCard key={r.id} p={r as any} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* MOBILE STICKY BOTTOM CTA BAR — safe-area aware for iPhone/Android gesture bars */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur-md border-t border-border px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center gap-2.5 shadow-luxury">
        <a
          href={telLink}
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-primary text-primary-foreground py-3 rounded-lg text-[11px] uppercase tracking-[0.16em] font-semibold"
        >
          <Phone className="w-4 h-4" /> Call
        </a>
        <a
          href={waLink(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-whatsapp text-whatsapp-foreground py-3 rounded-lg text-[11px] uppercase tracking-[0.16em] font-semibold"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
        <a
          href="#inquiry-card"
          className="inline-flex items-center justify-center px-4 py-3 rounded-lg border border-gold text-primary text-[11px] uppercase tracking-[0.16em] font-semibold"
        >
          Inquire
        </a>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {lightboxIdx !== null && gallery[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Property image gallery"
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div className="w-full max-w-6xl flex items-center justify-between text-white/80 mb-4" onClick={(e) => e.stopPropagation()}>
            <span className="text-xs uppercase tracking-[0.2em] font-medium tabular-nums">
              {lightboxIdx + 1} / {gallery.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-6xl flex-1 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(deltaX) > 45) {
                if (deltaX < 0) nextPhoto();
                else prevPhoto();
              }
            }}
          >
            {gallery.length > 1 && (
              <button
                type="button"
                onClick={prevPhoto}
                aria-label="Previous photo"
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-gold hover:text-gold-foreground text-white flex items-center justify-center transition-colors border border-white/15"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <img
              src={gallery[lightboxIdx]}
              alt={`${prop.title} — photo ${lightboxIdx + 1}`}
              className="max-h-[76vh] max-w-full object-contain rounded-lg select-none"
            />

            {gallery.length > 1 && (
              <button
                type="button"
                onClick={nextPhoto}
                aria-label="Next photo"
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-gold hover:text-gold-foreground text-white flex items-center justify-center transition-colors border border-white/15"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {gallery.length > 1 && (
            <div
              className="mt-4 flex gap-2 overflow-x-auto max-w-full pb-1"
              onClick={(e) => e.stopPropagation()}
            >
              {gallery.map((g, i) => (
                <button
                  key={`${g}-lb-${i}`}
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  className={`shrink-0 w-16 h-12 rounded overflow-hidden border-2 transition-all ${
                    i === lightboxIdx
                      ? "border-gold opacity-100"
                      : "border-transparent opacity-45 hover:opacity-80"
                  }`}
                >
                  <img src={g} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </SiteLayout>
  );
}

function InquiryForm({ propertyId, propertyTitle }: { propertyId: string; propertyTitle: string }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: `I'm interested in ${propertyTitle}. Please share details and site visit slots.`,
  });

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
      toast.success("Inquiry sent! Our team will contact you shortly.");
      setForm({ name: "", phone: "", email: "", message: "" });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-shadow";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mut.mutate();
      }}
      className="space-y-3 pt-5 border-t border-border"
    >
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold font-semibold">
        Request Callback
      </p>
      <input
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Full name *"
        className={inputClass}
      />
      <input
        required
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        placeholder="Mobile number *"
        className={inputClass}
      />
      <input
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="Email address (optional)"
        className={inputClass}
      />
      <textarea
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        rows={3}
        placeholder="Your message or preferred visit date"
        className={`${inputClass} resize-none`}
      />
      <button
        disabled={mut.isPending}
        className="w-full bg-gold text-gold-foreground hover:opacity-90 py-3 rounded-lg font-semibold text-xs uppercase tracking-[0.2em] disabled:opacity-60 transition-opacity shadow-gold"
      >
        {mut.isPending ? "Sending…" : "Send Inquiry"}
      </button>
    </form>
  );
}
