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
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PropertyCard } from "@/components/PropertyCard";
import { supabase } from "@/integrations/supabase/client";
import heroDmicCorridor from "@/assets/hero-dmic-corridor.jpg";
import heroDmicInterchange from "@/assets/hero-dmic-interchange.jpg";
import heroBidkinMasterplan from "@/assets/hero-bidkin-masterplan.jpg";

const HERO_SLIDES = [
  {
    src: heroDmicInterchange,
    alt: "Bidkin DMIC corridor highway interchange and planned industrial development near Aurangabad",
    caption: "DMIC Interchange",
  },
  {
    src: heroBidkinMasterplan,
    alt: "Plotted development near Bidkin AURIC and DMIC corridor",
    caption: "Bidkin Masterplan",
  },
  {
    src: heroDmicCorridor,
    alt: "Bidkin DMIC corridor highway and planned industrial development near Aurangabad",
    caption: "DMIC Corridor",
  },
];

const FAQS = [
  {
    q: "Where exactly are The Meadows Plots & Land located in Aurangabad?",
    a: "Our Plots & Land are located near Bidkin, AURIC (Aurangabad Industrial City) and the DMIC corridor in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra — within close reach of Toyota, Ather, JSW, Piramal Group, Godawari Energy and the Shendra–Bidkin Industrial Area, covering villages like Tondoli, Jainpur, Sompuri, Aliyabad, Shekta, Gidhada, Kawadgaon and Lohgaon.",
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
    a: "Entry-level residential Plots & Land start up-to ₹10 Lakh, while commercial/industrial Plots & Land range starts from ₹50 Lakh to ₹1 Crore+. Use our on-site EMI & price calculator to compare price per Guntha, Acre, Square Foot and Square Meter.",
  },
  {
    q: "Do you offer residential, commercial, agricultural and industrial Plots & Land?",
    a: "Yes. The Meadows Real Estate deals in all four categories — residential NA Plots & Land, commercial frontage Plots & Land, agricultural land and industrial parcels suited for warehousing, MSME units and DMIC ancillary businesses.",
  },
  {
    q: "How do I schedule a site visit or talk to The Meadows team?",
    a: "Call or WhatsApp us at 8888544242, or use the Contact page to book a free site visit. With 24+ years of experience around the Shendra–Bidkin DMIC area, our team personally accompanies every buyer.",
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
      { property: "og:image", content: heroDmicInterchange },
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
          "name": "The Meadows Real Estate",
          "image": "https://themeadowsrealestate.in/favicon.svg",
          "telephone": "+91 88885 44242",
          "email": "themeadowsrealestate01@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Sompuri",
            "addressLocality": "Sompuri",
            "addressRegion": "Maharashtra",
            "postalCode": "431105",
            "addressCountry": "IN"
          },
          "url": "https://themeadowsrealestate.in",
          "serviceArea": [
            { "@type": "Place", "name": "Bidkin" },
            { "@type": "Place", "name": "AURIC" },
            { "@type": "Place", "name": "Sompuri" },
            { "@type": "Place", "name": "Tondoli" },
            { "@type": "Place", "name": "Shendra" },
            { "@type": "Place", "name": "Paithan Road" }
          ]
        })
      }
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { data: featured } = useQuery({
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

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative">
        <div className="relative min-h-[78vh] flex items-center overflow-hidden bg-secondary">
          {HERO_SLIDES.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={1920}
              height={1080}
              loading={i === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-out ${i === slide ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
            />
          ))}
          {/* Softened overlays for maximum visibility of background images */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/15 via-transparent to-transparent" />

          <div className="relative container mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20 flex items-center">
            {/* Premium Glassmorphism content card to make the text stand out clearly */}
            <div className="w-full max-w-3xl bg-background/30 backdrop-blur-md border border-border/30 rounded-sm p-8 sm:p-12 shadow-luxury relative z-10">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-foreground/80 font-medium mb-6">
                <span className="w-8 h-px bg-primary" /> Bidkin · AURIC · DMIC Corridor
              </span>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] text-foreground">
                <span className="block text-primary italic font-normal text-3xl sm:text-5xl lg:text-6xl mb-3">
                  Divine Deeds
                </span>
                Open Plots & Land Near <span className="text-primary italic font-normal">Bidkin & AURIC</span>, Aurangabad
              </h1>
              <p className="mt-6 text-base sm:text-lg text-foreground/75 leading-relaxed">
                Strategically located near Toyota, Ather, JSW, Piramal Group, DMIC Bidkin and Shendra Industrial Area.
                Clear titles, prime locations, and strong investment potential.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground px-8 py-3.5 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold transition-all"
                >
                  Explore Plots & Land <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-card border border-primary/20 text-primary hover:bg-secondary px-8 py-3.5 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold transition-all"
                >
                  Schedule Site Visit
                </Link>
              </div>

              {/* Trust strip inside the card for professional presentation and perfect readability */}
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-border/50">
                <div className="flex items-start gap-2.5">
                  <Star className="w-4.5 h-4.5 text-gold mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground leading-tight">24+ Years</p>
                    <p className="text-[10px] text-muted-foreground leading-tight">Real Estate Exp.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4.5 h-4.5 text-gold mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground leading-tight">Clear Titles</p>
                    <p className="text-[10px] text-muted-foreground leading-tight">Verified Land</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4.5 h-4.5 text-gold mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground leading-tight">Prime Zone</p>
                    <p className="text-[10px] text-muted-foreground leading-tight">DMIC · AURIC</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <TrendingUp className="w-4.5 h-4.5 text-gold mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground leading-tight">High Growth</p>
                    <p className="text-[10px] text-muted-foreground leading-tight">Fast Appreciation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide indicator — aligned to bottom right to stay clean and out of the way */}
          <div className="absolute bottom-24 right-6 sm:right-12 md:right-16 z-20 flex items-center gap-3">
            {HERO_SLIDES.map((s, i) => (
              <button
                key={s.src}
                onClick={() => setSlide(i)}
                aria-label={`Show ${s.caption}`}
                className={`h-[3px] transition-all duration-500 ${i === slide ? "w-12 bg-gold" : "w-6 bg-primary/30 hover:bg-primary/60"}`}
              />
            ))}
          </div>
        </div>

        {/* Floating search form — aligned to max-w-7xl container to match page layout */}
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 -mt-14 relative z-10">
          <div className="bg-card rounded-md shadow-luxury border border-border p-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <select
              value={q.type}
              onChange={(e) => setQ({ ...q, type: e.target.value })}
              className="px-3 py-3 rounded-sm border border-input bg-background text-sm"
            >
              <option value="">Property Type</option>
              <option value="NA Plot">NA Plot</option>
              <option value="Agricultural Land">Agricultural Land</option>
              <option value="Commercial">Commercial Land</option>
              <option value="Industrial">Industrial Land</option>
            </select>
            <input
              value={q.location}
              onChange={(e) => setQ({ ...q, location: e.target.value })}
              placeholder="Bidkin, AURIC, Sompuri…"
              className="px-3 py-3 rounded-sm border border-input bg-background text-sm"
            />
            <select
              value={q.budget}
              onChange={(e) => setQ({ ...q, budget: e.target.value })}
              className="px-3 py-3 rounded-sm border border-input bg-background text-sm"
            >
              <option value="">Budget</option>
              <option value="u25">Under ₹25 L</option>
              <option value="25-50">₹25 – 50 L</option>
              <option value="50-1cr">₹50 L – 1 Cr</option>
              <option value="1cr+">₹1 Cr+</option>
            </select>
            <Link
              to="/properties"
              search={{
                q: "",
                location: q.location || "all",
                type: q.type || "all",
                price: q.budget || "all",
              }}
              className="bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold transition-all"
            >
              <Search className="w-4 h-4" /> Search
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-24 container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">Curated Selection</span>
          <h2 className="font-display text-3xl sm:text-5xl text-foreground mt-3 font-medium">
            Featured Bidkin Properties
          </h2>
          <div className="mx-auto mt-4 w-16 h-px bg-gold" />
        </div>
        {featured && featured.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <PropertyCard key={p.id} p={p as any} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-border rounded-2xl bg-card">
            <Building2 className="w-12 h-12 mx-auto text-gold mb-4" />
            <p className="text-muted-foreground">
              Featured properties will appear here. Add some from the admin panel.
            </p>
            <Link to="/properties" className="mt-4 inline-block text-primary font-medium">
              Browse all Plots & Land →
            </Link>
          </div>
        )}
        <div className="text-center mt-12">
          <Link
            to="/properties"
            className="inline-flex items-center px-8 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-[0.2em] font-semibold transition-all"
          >
            View All Properties
          </Link>
        </div>
      </section>

      {/* DMIC OUTREACH */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">
            DMIC Corridor Specialists
          </span>
          <h2 className="font-display text-2xl sm:text-4xl mt-3 mb-5 font-medium">
            Sell or Purchase Plots & Land Near the DMIC Front Gate
          </h2>
          <p className="text-primary-foreground/85 leading-relaxed">
            Looking to sell or purchase properties near the front gate of DMIC, Technocraft, Toyota, JSW, Ather, Piramal
            Group, Godawari Energy and the Greenfield Highway? We deal in prime parcels across the villages of{" "}
            <span className="text-gold">
              Tondoli, Jainpur, Sompuri, Aliyabad, Shekta, Gidhada, Kawadgaon, Lohgaon and Bidkin
            </span>
            . Talk to us for verified, title-clear opportunities.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 justify-center">
            <Link
              to="/contact"
              className="bg-gold text-gold-foreground px-7 py-3 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold"
            >
              Connect With Us
            </Link>
            <Link
              to="/properties"
              className="border border-gold/60 text-gold px-7 py-3 rounded-sm text-xs uppercase tracking-[0.2em] font-semibold"
            >
              Browse Listings
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">Why Choose Us</span>
            <h2 className="font-display text-3xl sm:text-5xl text-foreground mt-3 font-medium">
              Trust Built on Transparency
            </h2>
            <div className="mx-auto mt-4 w-16 h-px bg-gold" />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { i: ShieldCheck, t: "Verified Properties", d: "Every plot & land parcel is title-verified and legally cleared." },
              { i: FileText, t: "Clear Documentation", d: "Transparent paperwork, zero hidden charges." },
              { i: MapPin, t: "Prime Locations", d: "Strategic plots & land in high-appreciation zones." },
              { i: Star, t: "Trusted Service", d: "1000+ happy investors and counting." },
            ].map(({ i: Icon, t, d }) => (
              <div
                key={t}
                className="bg-background rounded-md p-7 border border-border hover:border-gold/40 hover:shadow-luxury transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display text-xl text-primary mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTMENT BENEFITS */}
      <section className="py-24 container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">Investment Benefits</span>
            <h2 className="font-display text-3xl sm:text-5xl text-foreground mt-3 mb-6 font-medium">
              Land That Appreciates With Time
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Open plots remain one of the most secure long-term investments. We help you place your capital in zones
              marked for future infrastructure and development growth.
            </p>
            <div className="space-y-5">
              {[
                {
                  i: TrendingUp,
                  t: "High Growth Areas",
                  d: "Plots & land in corridors with proven appreciation trends.",
                },
                { i: Lock, t: "Secure Investment", d: "Title-clear, RERA-aware, and fully transparent." },
                {
                  i: Building2,
                  t: "Future Development Zones",
                  d: "Located near planned infrastructure & smart-city zones.",
                },
              ].map(({ i: Icon, t, d }) => (
                <div key={t} className="flex gap-4">
                  <div className="w-11 h-11 rounded-md gradient-gold flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-primary">{t}</h3>
                    <p className="text-sm text-muted-foreground">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] rounded-md overflow-hidden shadow-luxury">
            <img
              src={heroBidkinMasterplan}
              alt="Investment growth in Bidkin DMIC corridor"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-primary-foreground">
              <div className="font-display text-5xl text-gold">2-4x</div>
              <p className="text-sm mt-1">Average 5-year appreciation in our growth corridors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">Testimonials</span>
            <h2 className="font-display text-3xl sm:text-5xl mt-3 font-medium">What Our Investors Say</h2>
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
                className="bg-primary-foreground/5 backdrop-blur rounded-md p-7 border border-primary-foreground/10"
              >
                <Quote className="w-7 h-7 text-gold mb-3" />
                <p className="text-primary-foreground/85 leading-relaxed mb-5">{t.q}</p>
                <div className="font-display text-base">{t.n}</div>
                <div className="text-xs text-primary-foreground/60 uppercase tracking-wider">{t.r}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — optimized for SEO, AEO & GEO (AI answer engines) */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">
              Frequently Asked Questions
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-foreground mt-3 font-medium">
              Buying Plots & Land Near Bidkin DMIC & AURIC
            </h2>
            <div className="mx-auto mt-4 w-16 h-px bg-gold" />
            <p className="mt-4 text-sm text-muted-foreground">
              Quick answers for buyers, investors and NRIs exploring Aurangabad's DMIC corridor.
            </p>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={i}
                className="group bg-background border border-border rounded-md p-5 open:shadow-luxury open:border-gold/40 transition-all"
              >
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-display text-base sm:text-lg text-primary">
                  <span>{f.q}</span>
                  <span className="text-gold text-2xl leading-none mt-0.5 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
