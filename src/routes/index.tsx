import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ShieldCheck, FileText, MapPin, Sparkles, TrendingUp, Lock, Building2, Phone, MessageCircle, Star } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { PropertyCard } from "@/components/PropertyCard";
import { supabase } from "@/integrations/supabase/client";
import { site, waLink, telLink } from "@/lib/site";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Meadows Real Estate — Premium Open Plots & Land Investments" },
      { name: "description", content: "Discover verified open plots and land investment opportunities in prime growth corridors. Clear documentation, premium locations, trusted service." },
      { property: "og:title", content: "The Meadows Real Estate" },
      { property: "og:description", content: "Premium open plots and land investment opportunities." },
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
        .select("id,slug,title,location,price,area,status,cover_image,featured")
        .eq("featured", true)
        .order("created_at", { ascending: false })
        .limit(6);
      return data ?? [];
    },
  });

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <img src={heroImg} alt="Premium land development" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/65 to-primary/30" />
        <div className="relative container mx-auto max-w-7xl px-4 sm:px-6 py-24 text-primary-foreground">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/30 text-gold text-xs uppercase tracking-[0.18em] font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Premium Land Investments
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] max-w-3xl">
            Own a piece of <span className="text-gold italic">tomorrow</span>.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-primary-foreground/85 max-w-xl leading-relaxed">
            {site.tagline}. Hand-picked plots in high-growth corridors — verified, documented and ready to invest.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/properties" className="inline-flex items-center gap-2 bg-gold text-gold-foreground hover:opacity-90 px-7 py-3.5 rounded-md font-medium shadow-gold transition-all">
              View Properties <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/20 px-7 py-3.5 rounded-md font-medium transition-all">
              Contact Us
            </Link>
            <a href={waLink("Hi, I'd like to inquire about your plots.")} target="_blank" rel="noopener" className="inline-flex items-center gap-2 bg-[#25D366] text-white hover:opacity-90 px-7 py-3.5 rounded-md font-medium transition-all">
              <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl">
            {[
              { v: "100+", l: "Verified Plots" },
              { v: "15+", l: "Prime Locations" },
              { v: "1000+", l: "Happy Investors" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl sm:text-4xl text-gold">{s.v}</div>
                <div className="text-xs uppercase tracking-wider text-primary-foreground/70 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-24 container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] text-gold font-medium">Featured Properties</span>
            <h2 className="font-display text-4xl sm:text-5xl text-primary mt-2">Handpicked plots</h2>
          </div>
          <Link to="/properties" className="text-sm font-medium text-primary inline-flex items-center gap-1.5 hover:gap-2.5 transition-all">
            View all properties <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        {featured && featured.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <PropertyCard key={p.id} p={p as any} />)}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-border rounded-2xl bg-card">
            <Building2 className="w-12 h-12 mx-auto text-gold mb-4" />
            <p className="text-muted-foreground">Featured plots will appear here. Add some from the admin panel.</p>
            <Link to="/properties" className="mt-4 inline-block text-primary font-medium">Browse all plots →</Link>
          </div>
        )}
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.18em] text-gold font-medium">Why Choose Us</span>
            <h2 className="font-display text-4xl sm:text-5xl text-primary mt-2">Trust built on transparency</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { i: ShieldCheck, t: "Verified Properties", d: "Every plot is title-verified and legally cleared." },
              { i: FileText, t: "Clear Documentation", d: "Transparent paperwork, zero hidden charges." },
              { i: MapPin, t: "Prime Locations", d: "Strategic plots in high-appreciation zones." },
              { i: Star, t: "Trusted Service", d: "1000+ happy investors and counting." },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="bg-background rounded-2xl p-7 border border-border hover:border-gold/40 hover:shadow-luxury transition-all">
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
            <span className="text-xs uppercase tracking-[0.18em] text-gold font-medium">Investment Benefits</span>
            <h2 className="font-display text-4xl sm:text-5xl text-primary mt-2 mb-6">Land that appreciates with time.</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Open plots remain one of the most secure long-term investments. We help you place your capital in zones marked for future infrastructure and development growth.
            </p>
            <div className="space-y-5">
              {[
                { i: TrendingUp, t: "High Growth Areas", d: "Plots in corridors with proven appreciation trends." },
                { i: Lock, t: "Secure Investment", d: "Title-clear, RERA-aware, and fully transparent." },
                { i: Building2, t: "Future Development Zones", d: "Located near planned infrastructure & smart-city zones." },
              ].map(({ i: Icon, t, d }) => (
                <div key={t} className="flex gap-4">
                  <div className="w-11 h-11 rounded-lg gradient-gold flex items-center justify-center shrink-0">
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
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-luxury">
            <img src={heroImg} alt="Investment growth" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-primary-foreground">
              <div className="font-display text-4xl text-gold">2-4x</div>
              <p className="text-sm mt-1">Average 5-year appreciation in our growth corridors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.18em] text-gold font-medium">Testimonials</span>
            <h2 className="font-display text-4xl sm:text-5xl mt-2">What our investors say</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { n: "Rajesh K.", r: "Hyderabad", q: "The Meadows team made my first land purchase seamless. Clean paperwork and prime location." },
              { n: "Sneha M.", r: "Bengaluru", q: "Excellent service and very transparent. Already seeing strong appreciation on my plot." },
              { n: "Arun T.", r: "Chennai", q: "Trustworthy and professional. Highly recommend for anyone looking at land investment." },
            ].map((t) => (
              <div key={t.n} className="bg-primary-foreground/5 backdrop-blur rounded-2xl p-7 border border-primary-foreground/10">
                <div className="flex gap-1 text-gold mb-4">{[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-gold" />)}</div>
                <p className="text-primary-foreground/85 leading-relaxed mb-5">"{t.q}"</p>
                <div className="font-display text-base">{t.n}</div>
                <div className="text-xs text-primary-foreground/60">{t.r}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-24 container mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-3xl gradient-gold p-10 sm:p-16 text-center shadow-luxury">
          <h2 className="font-display text-4xl sm:text-5xl text-primary">Ready to invest?</h2>
          <p className="mt-4 text-primary/80 max-w-xl mx-auto">
            Talk to our team about plots matching your budget, location and investment horizon.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={telLink} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-md font-medium hover:bg-primary/90">
              <Phone className="w-4 h-4" /> {site.phone}
            </a>
            <a href={waLink("Hi, I'd like to discuss investment plots.")} target="_blank" rel="noopener" className="inline-flex items-center gap-2 bg-background text-primary px-7 py-3.5 rounded-md font-medium hover:bg-background/90">
              <MessageCircle className="w-4 h-4" /> WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
