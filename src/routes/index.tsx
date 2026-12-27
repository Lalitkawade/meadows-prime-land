import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  ShieldCheck,
  FileText,
  MapPin,
  TrendingUp,
  Lock,
  Building2,
  Star,
  Search,
  Quote,
  Home,
  Sprout,
  Store,
  Factory,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PropertyCard, PropertyCardSkeleton } from "@/components/PropertyCard";
import { supabase } from "@/integrations/supabase/client";
import heroCorridorReal from "@/assets/hero-corridor-real.jpg";
import heroPlotsReal from "@/assets/hero-plots-real.jpg";

const HERO_SLIDES = [
  {
    src: heroPlotsReal,
    alt: "Developed residential NA open plot layout near Bidkin and AURIC in Aurangabad, Maharashtra",
    caption: "NA Open Plots",
  },
  {
    src: heroCorridorReal,
    alt: "Four-lane highway corridor passing through open land near Bidkin DMIC, Maharashtra",
    caption: "DMIC Corridor",
  },
];

const CATEGORIES = [
  {
    title: "NA Plots",
    type: "NA Plot",
    desc: "Residential, title-clear plots ready for construction or appreciation.",
    icon: Home,
  },
  {
    title: "Agricultural Land",
    type: "Agricultural Land",
    desc: "Fertile and highway-touch acreage across Bidkin & Paithan belt.",
    icon: Sprout,
  },
  {
    title: "Commercial Land",
    type: "Commercial",
    desc: "Prime frontage parcels ideal for showrooms, retail, and offices.",
    icon: Store,
  },
  {
    title: "Industrial Land",
    type: "Industrial",
    desc: "Strategic DMIC & AURIC ancillary parcels for warehousing and MSMEs.",
    icon: Factory,
  },
];

const FAQS = [
  {
    q: "Where exactly are The Meadows Plots & Land located in Aurangabad?",
    a: "Our plots and land are located near Bidkin, AURIC (Aurangabad Industrial City) and the DMIC corridor in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra — within close reach of Toyota, Ather, JSW, Piramal Group, Godawari Energy and the Shendra–Bidkin Industrial Area, covering villages like Tondoli, Jainpur, Sompuri, Aliyabad, Shekta, Gidhada, Kawadgaon and Lohgaon.",
  },
  {
    q: "Are these NA (Non-Agricultural) Plots & Land with clear titles?",
    a: "Yes. Every plot we list is title-verified, legally cleared and ready for registration. We provide 7/12 extracts, mutation entries, NA orders (where applicable) and complete documentation so you can buy with full transparency.",
  },
  {
    q: "Why invest in Plots & Land near Bidkin DMIC and AURIC?",
    a: "Bidkin AURIC is India's first greenfield smart industrial city under the Delhi–Mumbai Industrial Corridor (DMIC). With anchor investments from Toyota Kirloskar, Ather Energy, JSW, Piramal and others, land in this corridor has historically appreciated 2–4× over 5 years, making it one of Maharashtra's strongest land-investment markets.",
  },
  {
    q: "What is the minimum budget to buy a plot near Bidkin / AURIC?",
    a: "Entry-level residential NA plots start under ₹10 Lakh, while commercial and industrial land parcels typically range from ₹50 Lakh to ₹1 Crore+. Use our on-site Land & EMI Calculator to compare price per Guntha, Acre, Square Foot and Square Meter.",
  },
  {
    q: "Do you offer residential, commercial, agricultural and industrial Plots & Land?",
    a: "Yes. The Meadows Real Estate deals in all four categories — residential NA plots, commercial frontage land, agricultural acreage and industrial parcels suited for warehousing, MSME units and DMIC ancillary businesses.",
  },
  {
    q: "How do I schedule a site visit or talk to The Meadows team?",
    a: "Call or WhatsApp us at +91 88885 44242, or use the Contact page to book a free site visit. With 24+ years of experience around the Shendra–Bidkin DMIC area, our team personally accompanies every buyer.",
  },
  {
    q: "Can NRIs and out-of-state buyers purchase land in Bidkin Aurangabad?",
    a: "Yes. NRIs and buyers from across India regularly invest with us. We handle remote documentation, power-of-attorney guidance, registration and post-sale support end-to-end.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NA Plots & Land for Sale near AURIC & Bidkin | The Meadows" },
      {
        name: "description",
        content:
          "Explore verified NA plots near Bidkin DMIC & agricultural land near AURIC Aurangabad. Premium plots for sale with clear titles and high appreciation.",
      },
      {
        name: "keywords",
        content:
          "Bidkin plots, AURIC plots, DMIC plots, Aurangabad open plots, Sompuri land, NA plots Aurangabad, Bidkin DMIC investment, plots for sale AURIC",
      },
      { property: "og:title", content: "NA Plots & Land for Sale near AURIC & Bidkin | The Meadows" },
      {
        property: "og:description",
        content: "Explore verified NA plots near Bidkin DMIC & agricultural land near AURIC Aurangabad.",
      },
      { property: "og:image", content: heroPlotsReal },
      { property: "og:url", content: "https://themeadowsrealestate.in/" },
    ],
    links: [{ rel: "canonical", href: "https://themeadowsrealestate.in/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "The Meadows Real Estate",
          image: "https://themeadowsrealestate.in/favicon.svg",
          telephone: "+91 88885 44242",
          email: "themeadowsrealestate01@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Sompuri",
            addressLocality: "Sompuri",
            addressRegion: "Maharashtra",
            postalCode: "431105",
            addressCountry: "IN",
          },
          url: "https://themeadowsrealestate.in",
          serviceArea: [
            { "@type": "Place", name: "Bidkin" },
            { "@type": "Place", name: "AURIC" },
            { "@type": "Place", name: "Sompuri" },
            { "@type": "Place", name: "Tondoli" },
            { "@type": "Place", name: "Shendra" },
            { "@type": "Place", name: "Paithan Road" },
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { data: featured, isLoading: loadingFeatured } = useQuery({
    queryKey: ["featured-properties"],
    queryFn: async () => {
      const { data } = await supabase
        .from("properties")
        .select(
          "id,slug,title,location,price,area,status,cover_image,featured,property_type,property_images(image_url,sort_order)",
        )
        .eq("featured", true)
        .order("created_at", { ascending: false })
        .limit(6);
      return (data ?? []).map((p: any) => ({
        ...p,
        cover_image:
          p.cover_image ||
          [...(p.property_images ?? [])].sort((a, b) => a.sort_order - b.sort_order)[0]?.image_url ||
          null,
      }));
    },
  });

  const [q, setQ] = useState({ type: "", location: "", budget: "" });
  const [slide, setSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);

  const changeSlide = (next: number) => {
    setSlide((cur) => {
      if (cur === next) return cur;
      setPrevSlide(cur);
      return next;
    });
  };

  // Clear outgoing slide only after the incoming slide is 100% opaque on top
  useEffect(() => {
    if (prevSlide === null) return;
    const t = setTimeout(() => setPrevSlide(null), 850);
    return () => clearTimeout(t);
  }, [prevSlide]);

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((cur) => {
        setPrevSlide(cur);
        return (cur + 1) % HERO_SLIDES.length;
      });
    }, 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative">
        <div className="relative min-h-[64svh] sm:min-h-[72vh] flex items-center overflow-hidden bg-charcoal">
          {HERO_SLIDES.map((s, i) => {
            const isActive = i === slide;
            const isPrev = i === prevSlide;
            return (
              <img
                key={s.src}
                src={s.src}
                alt={s.alt}
                width={1920}
                height={1080}
                loading="eager"
                decoding="sync"
                fetchPriority={i === 0 ? "high" : "auto"}
                className={`absolute inset-0 w-full h-full object-cover ${
                  isActive
                    ? "z-[1] opacity-100 transition-opacity duration-700 ease-in-out"
                    : isPrev
                      ? "z-0 opacity-100"
                      : "z-0 opacity-0 pointer-events-none"
                }`}
              />
            );
          })}
          {/* Guaranteed high-contrast dark scrims — stronger vertical fill on mobile */}
          <div
            aria-hidden="true"
            className="sm:hidden absolute inset-0 z-[2] pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(16,17,20,0.68) 0%, rgba(16,17,20,0.74) 55%, rgba(16,17,20,0.88) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 z-[2] pointer-events-none"
            style={{
              background:
                "linear-gradient(95deg, rgba(16,17,20,0.88) 0%, rgba(16,17,20,0.72) 45%, rgba(16,17,20,0.28) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 z-[2] pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(16,17,20,0.38) 0%, rgba(16,17,20,0.06) 42%, rgba(16,17,20,0.62) 100%)",
            }}
          />

          <div className="relative z-[3] container mx-auto max-w-7xl px-4 sm:px-6 pt-12 pb-20 sm:pt-20 sm:pb-32">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] sm:tracking-[0.32em] text-[#e8c57a] font-semibold mb-4 sm:mb-6">
                <span className="w-6 sm:w-8 h-px bg-[#e8c57a]" /> Bidkin · AURIC · DMIC Corridor
              </span>

              <h1 className="font-display text-[2.25rem] sm:text-6xl lg:text-7xl font-medium leading-[1.08] sm:leading-[1.03] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                <span className="block text-[#e8c57a] italic font-normal text-xl sm:text-4xl lg:text-5xl mb-1.5 sm:mb-2">
                  Divine Deeds
                </span>
                Open Plots &amp; Land Near{" "}
                <span className="text-[#e8c57a] italic font-normal">Bidkin &amp; AURIC</span>
              </h1>

              <p className="mt-4 sm:mt-6 text-[15px] sm:text-lg text-white/90 leading-relaxed max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]">
                Strategically located near Toyota, Ather, JSW, Piramal Group, DMIC Bidkin and
                Shendra Industrial Area. Title-clear parcels with strong appreciation potential.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <Link
                  to="/properties"
                  className="inline-flex items-center justify-center gap-2 bg-gold text-[#18191c] hover:opacity-95 px-7 sm:px-8 py-3.5 rounded-lg text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-gold"
                >
                  Explore Plots &amp; Land <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-black/35 backdrop-blur-sm border border-white/75 text-white hover:bg-white hover:text-[#18191c] px-7 sm:px-8 py-3.5 rounded-lg text-xs uppercase tracking-[0.2em] font-semibold transition-all"
                >
                  Schedule Site Visit
                </Link>
              </div>

              {/* Trust Strip */}
              <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3.5 sm:gap-5 pt-6 sm:pt-7 border-t border-white/25">
                {[
                  { i: Star, t: "24+ Years", s: "Market Experience" },
                  { i: ShieldCheck, t: "Clear Titles", s: "Verified Land" },
                  { i: MapPin, t: "Prime Zone", s: "DMIC · AURIC" },
                  { i: TrendingUp, t: "2–4× Growth", s: "5-Year Corridor" },
                ].map(({ i: Icon, t, s }) => (
                  <div key={t} className="flex items-start gap-2 sm:gap-2.5">
                    <Icon className="w-4 h-4 text-[#e8c57a] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-white leading-tight">{t}</p>
                      <p className="text-[10px] text-white/75 leading-tight mt-0.5">{s}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Slide selector */}
          <div className="absolute bottom-12 sm:bottom-20 right-1/2 translate-x-1/2 sm:translate-x-0 sm:right-12 z-20 flex items-center gap-2.5">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => changeSlide(i)}
                aria-label={`Show ${s.caption}`}
                className="group py-2 flex items-center"
              >
                <span
                  className={`block h-[3px] rounded-full transition-all duration-500 ${
                    i === slide ? "w-11 bg-[#e8c57a]" : "w-5 bg-white/45 group-hover:bg-white/80"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Luxury Floating Search Bar — labeled columns with hairline dividers */}
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 -mt-8 sm:-mt-12 relative z-20">
          <div className="bg-card rounded-xl shadow-luxury border border-border p-3 sm:p-4 grid gap-2 sm:gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr_auto] items-center">
            <label className="block px-3 py-2 sm:py-1.5 border-b border-border/70 sm:border-b-0 lg:border-r lg:border-border">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gold font-semibold mb-1">
                Property Type
              </span>
              <select
                value={q.type}
                onChange={(e) => setQ({ ...q, type: e.target.value })}
                className="w-full min-h-[28px] bg-transparent text-sm font-medium text-primary focus:outline-none cursor-pointer"
              >
                <option value="">All Categories</option>
                <option value="NA Plot">NA Plot</option>
                <option value="Agricultural Land">Agricultural Land</option>
                <option value="Commercial">Commercial Land</option>
                <option value="Industrial">Industrial Land</option>
              </select>
            </label>

            <label className="block px-3 py-2 sm:py-1.5 border-b border-border/70 sm:border-b-0 lg:border-r lg:border-border">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gold font-semibold mb-1">
                Location
              </span>
              <input
                value={q.location}
                onChange={(e) => setQ({ ...q, location: e.target.value })}
                placeholder="Bidkin, AURIC, Sompuri…"
                className="w-full min-h-[28px] bg-transparent text-sm font-medium text-primary placeholder:text-muted-foreground/70 focus:outline-none"
              />
            </label>

            <label className="block px-3 py-2 sm:py-1.5">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gold font-semibold mb-1">
                Budget
              </span>
              <select
                value={q.budget}
                onChange={(e) => setQ({ ...q, budget: e.target.value })}
                className="w-full min-h-[28px] bg-transparent text-sm font-medium text-primary focus:outline-none cursor-pointer"
              >
                <option value="">Any Budget</option>
                <option value="u25">Under ₹25 L</option>
                <option value="25-50">₹25 – 50 L</option>
                <option value="50-1cr">₹50 L – 1 Cr</option>
                <option value="1cr+">₹1 Cr+</option>
              </select>
            </label>

            <Link
              to="/properties"
              search={{
                q: q.location || undefined,
                location: "all",
                type: q.type || "all",
                price: q.budget || "all",
              }}
              className="bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 rounded-lg text-xs uppercase tracking-[0.2em] font-semibold transition-all whitespace-nowrap sm:col-span-2 lg:col-span-1 mt-1 sm:mt-0"
            >
              <Search className="w-4 h-4" /> Search
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK BROWSE BY CATEGORY — compact 2x2 grid on mobile */}
      <section className="pt-10 sm:pt-20 pb-4 sm:pb-6 container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {CATEGORIES.map(({ title, type, desc, icon: Icon }) => (
            <Link
              key={title}
              to="/properties"
              search={{ type }}
              className="group bg-card rounded-xl border border-border p-4 sm:p-6 hover:border-gold/60 hover:shadow-luxury transition-all flex flex-col sm:flex-row items-start gap-3 sm:gap-4"
            >
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-secondary group-hover:bg-primary flex items-center justify-center shrink-0 transition-colors">
                <Icon className="w-5 h-5 text-gold" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-lg sm:text-xl text-primary font-medium flex items-center gap-1 group-hover:text-gold transition-colors leading-snug">
                  {title}
                  <ArrowRight className="w-3.5 h-3.5 hidden sm:inline opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </h2>
                <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed mt-0.5 sm:mt-1 line-clamp-2 sm:line-clamp-none">
                  {desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-12 sm:py-20 container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-8 sm:mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-gold font-semibold">
              <span className="w-6 h-px bg-gold" /> Curated Selection
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-primary mt-2 sm:mt-2.5 font-medium">
              Featured Bidkin Properties
            </h2>
          </div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-primary hover:text-gold transition-colors shrink-0"
          >
            View All Listings <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loadingFeatured ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        ) : featured && featured.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <PropertyCard key={p.id} p={p as any} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-border rounded-xl bg-card">
            <Building2 className="w-12 h-12 mx-auto text-gold mb-4" />
            <p className="text-muted-foreground">
              Featured properties will appear here soon. Explore our full portfolio below.
            </p>
            <Link
              to="/properties"
              className="mt-4 inline-flex items-center gap-1.5 text-primary font-semibold text-sm hover:text-gold transition-colors"
            >
              Browse all Plots &amp; Land <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-[0.2em] font-semibold transition-all"
          >
            Explore All Properties <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* DMIC OUTREACH */}
      <section className="bg-charcoal text-primary-foreground py-14 sm:py-20 border-y border-gold/20">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">
            DMIC Corridor Specialists
          </span>
          <h2 className="font-display text-3xl sm:text-5xl mt-3 mb-5 font-medium leading-tight">
            Sell or Purchase Plots &amp; Land Near the DMIC Front Gate
          </h2>
          <p className="text-primary-foreground/80 leading-relaxed max-w-3xl mx-auto">
            Looking to sell or purchase properties near the front gate of DMIC, Technocraft, Toyota,
            JSW, Ather, Piramal Group, Godawari Energy and the Greenfield Highway? We deal in prime
            parcels across{" "}
            <span className="text-gold font-medium">
              Tondoli, Jainpur, Sompuri, Aliyabad, Shekta, Gidhada, Kawadgaon, Lohgaon and Bidkin
            </span>
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link
              to="/contact"
              className="bg-gold text-gold-foreground hover:opacity-90 px-8 py-3.5 rounded-lg text-xs uppercase tracking-[0.2em] font-semibold transition-opacity shadow-gold"
            >
              Connect With Us
            </Link>
            <Link
              to="/properties"
              className="border border-gold/50 text-gold hover:bg-gold/10 px-8 py-3.5 rounded-lg text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Browse Listings
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-14 sm:py-24 bg-secondary">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-primary mt-3 font-medium">
              Trust Built on Transparency
            </h2>
            <div className="mx-auto mt-4 w-16 h-px bg-gold" />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                i: ShieldCheck,
                t: "Verified Properties",
                d: "Every plot & land parcel is title-verified and legally cleared.",
              },
              {
                i: FileText,
                t: "Clear Documentation",
                d: "7/12 extracts, mutation entries, transparent paperwork, zero hidden charges.",
              },
              {
                i: MapPin,
                t: "Prime Locations",
                d: "Strategic plots & land in high-appreciation corridors near DMIC & AURIC.",
              },
              {
                i: Star,
                t: "Trusted Service",
                d: "1,000+ satisfied investors and families guided end-to-end.",
              },
            ].map(({ i: Icon, t, d }) => (
              <div
                key={t}
                className="bg-card rounded-xl p-7 border border-border hover:border-gold/50 hover:shadow-luxury transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display text-2xl text-primary mb-2 font-medium">{t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTMENT BENEFITS */}
      <section className="py-14 sm:py-24 container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">
              Investment Benefits
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-primary mt-3 mb-6 font-medium leading-tight">
              Land That Appreciates With Time
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Open plots remain one of the most secure long-term wealth builders. We help you place
              your capital in corridors marked for major industrial and infrastructure growth.
            </p>
            <div className="space-y-5">
              {[
                {
                  i: TrendingUp,
                  t: "High Growth Corridors",
                  d: "Plots & land in zones with proven appreciation trends.",
                },
                {
                  i: Lock,
                  t: "Secure Ownership",
                  d: "Title-clear, legally verified, and fully transparent documentation.",
                },
                {
                  i: Building2,
                  t: "Future Infrastructure",
                  d: "Located beside planned smart-city, highway, and industrial hubs.",
                },
              ].map(({ i: Icon, t, d }) => (
                <div key={t} className="flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-lg gradient-gold flex items-center justify-center shrink-0 shadow-gold">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-primary font-medium">{t}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] sm:aspect-[4/5] rounded-xl overflow-hidden shadow-luxury">
            <img
              src={heroCorridorReal}
              alt="Investment growth corridor near Bidkin DMIC"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,17,20,0.05) 35%, rgba(16,17,20,0.88) 100%)",
              }}
            />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="font-display text-6xl text-[#e8c57a] font-medium leading-none">2–4×</div>
              <p className="text-sm mt-2 text-white/85">
                Average 5-year appreciation across our high-growth corridors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-14 sm:py-24 bg-charcoal text-primary-foreground">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">
              Testimonials
            </span>
            <h2 className="font-display text-3xl sm:text-5xl mt-3 font-medium">
              What Our Investors Say
            </h2>
            <div className="mx-auto mt-4 w-16 h-px bg-gold" />
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                n: "Rajesh K.",
                r: "Hyderabad",
                q: "The Meadows team made my first land purchase seamless. Clean paperwork and prime location.",
              },
              {
                n: "Sneha M.",
                r: "Bengaluru",
                q: "Excellent service and very transparent. Already seeing strong appreciation on my plot.",
              },
              {
                n: "Arun T.",
                r: "Chennai",
                q: "Trustworthy and professional. Highly recommend for anyone looking at land investment.",
              },
            ].map((t) => (
              <div
                key={t.n}
                className="bg-white/[0.04] backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-gold/40 transition-colors"
              >
                <Quote className="w-7 h-7 text-gold mb-4" />
                <p className="text-primary-foreground/85 leading-relaxed mb-6 text-[15px]">
                  &ldquo;{t.q}&rdquo;
                </p>
                <div className="font-display text-lg text-primary-foreground">{t.n}</div>
                <div className="text-[11px] text-gold uppercase tracking-[0.2em] mt-0.5">{t.r}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-24 bg-secondary">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">
              Frequently Asked Questions
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-primary mt-3 font-medium">
              Buying Plots &amp; Land Near Bidkin DMIC &amp; AURIC
            </h2>
            <div className="mx-auto mt-4 w-16 h-px bg-gold" />
            <p className="mt-4 text-sm text-muted-foreground">
              Quick answers for buyers, investors and NRIs exploring Aurangabad&apos;s DMIC corridor.
            </p>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={i}
                className="group bg-card border border-border rounded-xl p-5 sm:p-6 open:shadow-luxury open:border-gold/50 transition-all"
              >
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-display text-lg sm:text-xl text-primary font-medium">
                  <span>{f.q}</span>
                  <span className="text-gold text-2xl leading-none mt-0.5 transition-transform duration-300 group-open:rotate-45 shrink-0">
                    +
                  </span>
                </summary>
                <p className="mt-3.5 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
