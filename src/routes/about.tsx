import { createFileRoute } from "@tanstack/react-router";
import { Award, Target, Eye, Users, ShieldCheck, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { site } from "@/lib/site";
import heroImg from "@/assets/hero-corridor-real.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About The Meadows | Land & Plots for Sale near Bidkin DMIC" },
      { name: "description", content: "About The Meadows Real Estate. We offer verified NA plots in Bidkin & agricultural land near AURIC DMIC. Trusted land investment partner in Aurangabad." },
      { property: "og:title", content: "About The Meadows | Land & Plots for Sale near Bidkin DMIC" },
      { property: "og:description", content: "About The Meadows Real Estate. We offer verified NA plots in Bidkin & agricultural land near AURIC DMIC. Trusted land investment partner in Aurangabad." },
    ],
    links: [{ rel: "canonical", href: "https://themeadowsrealestate.in/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="relative bg-charcoal text-white py-14 sm:py-24 overflow-hidden">
        <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(16,17,20,0.88) 0%, rgba(16,17,20,0.62) 55%, rgba(16,17,20,0.3) 100%)",
          }}
        />
        <div className="relative container mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-gold font-semibold">
            <span className="w-6 h-px bg-gold" /> About Us
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-medium mt-3 max-w-3xl leading-tight">A legacy built on trust, transparency and land.</h1>
          <p className="mt-5 text-base sm:text-lg text-primary-foreground/80 max-w-2xl leading-relaxed">
            {site.name} curates premium open plots &amp; land in India&apos;s most promising growth corridors — backed by clear titles, transparent pricing and personalised service.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-20">
        <p className="text-lg leading-relaxed text-foreground/85">
          Founded with a singular vision — to make land ownership transparent, secure and accessible — {site.name} has helped over a thousand families and investors turn their land dreams into reality. From residential layouts in emerging suburbs to commercial plots &amp; land near key infrastructure, every project we curate is verified, documented and ready for confident ownership.
        </p>
      </section>

      <section className="bg-secondary py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-8">
          <div className="bg-card rounded-xl p-10 border border-border hover:border-gold/40 transition-colors">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-5"><Target className="w-5 h-5 text-gold" /></div>
            <h2 className="font-display text-3xl text-primary font-medium mb-3">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">To empower every Indian family with safe, verified and high-appreciation land investments through transparent dealings and uncompromising service.</p>
          </div>
          <div className="bg-card rounded-xl p-10 border border-border hover:border-gold/40 transition-colors">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-5"><Eye className="w-5 h-5 text-gold" /></div>
            <h2 className="font-display text-3xl text-primary font-medium mb-3">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed">To be the most trusted name in premium open plots &amp; land real estate around Shendra Bidkin DMIC area — known for quality locations, clean documentation and genuine customer relationships.</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold">Why The Meadows</span>
          <h2 className="font-display text-3xl sm:text-5xl text-primary font-medium mt-2">The difference is in the details.</h2>
          <div className="mx-auto mt-4 w-16 h-px bg-gold" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { i: ShieldCheck, t: "Verified Titles", d: "Every plot & land parcel is legally vetted before being listed." },
            { i: Award, t: "Premium Locations", d: "Strategic plots & land near growth corridors and infrastructure." },
            { i: Users, t: "1000+ Happy Investors", d: "A community built on trust and successful investments." },
            { i: Sparkles, t: "End-to-end Service", d: "From site visit to registration — we handle it all." },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="text-center p-6">
              <div className="w-14 h-14 rounded-full gradient-gold mx-auto flex items-center justify-center mb-4 shadow-gold"><Icon className="w-6 h-6 text-primary" /></div>
              <h3 className="font-display text-xl text-primary font-medium mb-2">{t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-charcoal text-primary-foreground py-20 border-y border-gold/20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { v: "24+", l: "Years Experience" },
            { v: "1000+", l: "Happy Investors" },
            { v: "100+", l: "Verified Plots & Land" },
            { v: "15+", l: "Prime Locations" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-5xl sm:text-6xl text-gold font-medium">{s.v}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/70 mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
