import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { supabase } from "@/integrations/supabase/client";
import { site, waLink, telLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Buy Plots & Agricultural Land in Bidkin DMIC" },
      { name: "description", content: "Get in touch with The Meadows. Plan a site visit for NA plots in Bidkin and agricultural land near AURIC DMIC. Call, WhatsApp, or send a message." },
      { property: "og:title", content: "Contact Us | Buy Plots & Agricultural Land in Bidkin DMIC" },
      { property: "og:description", content: "Get in touch with The Meadows. Plan a site visit for NA plots in Bidkin and agricultural land near AURIC DMIC. Call, WhatsApp, or send a message." },
    ],
    links: [{ rel: "canonical", href: "https://themeadowsrealestate.in/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const mut = useMutation({
    mutationFn: async () => {
      if (!form.name.trim() || !form.phone.trim()) throw new Error("Name and phone are required");
      const { error } = await supabase.from("inquiries").insert({
        name: form.name.trim().slice(0, 100),
        phone: form.phone.trim().slice(0, 20),
        email: form.email.trim().slice(0, 200) || null,
        message: form.message.trim().slice(0, 1000) || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Message sent! Our team will reach out shortly.");
      setForm({ name: "", phone: "", email: "", message: "" });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <SiteLayout>
      <section className="relative bg-charcoal text-primary-foreground py-14 sm:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,oklch(0.74_0.13_80),transparent_60%)]"
        />
        <div className="relative container mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-gold font-semibold">
            <span className="w-6 h-px bg-gold" /> Contact
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-medium mt-3">Let&apos;s talk land.</h1>
          <p className="mt-4 text-primary-foreground/75 max-w-xl leading-relaxed">Have a question about a plot or land parcel, want to schedule a site visit, or looking to list your property? We&apos;d love to hear from you.</p>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-20 grid lg:grid-cols-[1.2fr_1fr] gap-8 sm:gap-10">
        <form onSubmit={(e) => { e.preventDefault(); mut.mutate(); }} className="bg-card rounded-xl border border-border p-7 sm:p-9 shadow-luxury">
          <h2 className="font-display text-3xl text-primary font-medium mb-2">Send us a message</h2>
          <p className="text-sm text-muted-foreground mb-6">Fill out the form and our team will respond within 24 hours.</p>
          <div className="grid gap-3.5">
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name *" className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-shadow" />
            <div className="grid sm:grid-cols-2 gap-3.5">
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Mobile number *" className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-shadow" />
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-shadow" />
            </div>
            <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} placeholder="Tell us what you're looking for (location, budget, or property to sell)" className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-gold/50 transition-shadow" />
            <button disabled={mut.isPending} className="bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground py-3.5 rounded-lg text-xs uppercase tracking-[0.2em] font-semibold disabled:opacity-60 mt-2 transition-colors">
              {mut.isPending ? "Sending…" : "Send Message"}
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {[
            { i: Phone, t: "Call us", v: site.phone, href: telLink, external: false },
            { i: MessageCircle, t: "WhatsApp", v: site.phone, href: waLink("Hi, I'd like to inquire."), external: true },
            { i: Mail, t: "Email", v: site.email, href: `mailto:${site.email}`, external: false },
            { i: MapPin, t: "Office", v: site.address, href: site.mapLink, external: true },
          ].map(({ i: Icon, t, v, href, external }) => (
            <a
              key={t}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="flex items-center gap-4 bg-card border border-border hover:border-gold/50 hover:shadow-sm rounded-xl p-5 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-gold" /></div>
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">{t}</div>
                <div className="font-medium text-foreground mt-0.5 truncate">{v}</div>
              </div>
            </a>
          ))}

          <div className="aspect-video rounded-xl overflow-hidden border border-border shadow-sm">
            <iframe
              title="Office location"
              src={site.mapEmbed}
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
