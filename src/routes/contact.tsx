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
      <section className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs uppercase tracking-[0.18em] text-gold font-medium">Contact</span>
          <h1 className="font-display text-5xl sm:text-6xl mt-2">Let's talk land.</h1>
          <p className="mt-4 text-primary-foreground/75 max-w-xl">Have a question about a plot & land parcel or want to schedule a site visit? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-4 sm:px-6 py-20 grid lg:grid-cols-[1.2fr_1fr] gap-12">
        <form onSubmit={(e) => { e.preventDefault(); mut.mutate(); }} className="bg-card rounded-2xl border border-border p-8 shadow-luxury">
          <h2 className="font-display text-3xl text-primary mb-2">Send us a message</h2>
          <p className="text-sm text-muted-foreground mb-6">Fill the form and we'll respond within 24 hours.</p>
          <div className="grid gap-3">
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name *" className="w-full px-4 py-3 rounded-md border border-input bg-background" />
            <div className="grid sm:grid-cols-2 gap-3">
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Mobile number *" className="w-full px-4 py-3 rounded-md border border-input bg-background" />
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full px-4 py-3 rounded-md border border-input bg-background" />
            </div>
            <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} placeholder="Your message" className="w-full px-4 py-3 rounded-md border border-input bg-background resize-none" />
            <button disabled={mut.isPending} className="bg-primary text-primary-foreground hover:bg-primary/90 py-3.5 rounded-md font-medium disabled:opacity-60 mt-2">
              {mut.isPending ? "Sending…" : "Send Message"}
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {[
            { i: Phone, t: "Call us", v: site.phone, href: telLink },
            { i: MessageCircle, t: "WhatsApp", v: site.phone, href: waLink("Hi, I'd like to inquire.") },
            { i: Mail, t: "Email", v: site.email, href: `mailto:${site.email}` },
            { i: MapPin, t: "Office", v: site.address },
          ].map(({ i: Icon, t, v, href }) => (
            <a key={t} href={href} className="flex items-center gap-4 bg-card border border-border hover:border-gold/40 rounded-xl p-5 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-gold" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{t}</div>
                <div className="font-medium text-foreground mt-0.5">{v}</div>
              </div>
            </a>
          ))}

          <div className="aspect-video rounded-xl overflow-hidden border border-border">
            <iframe
              title="Office location"
              src={site.mapEmbed}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
