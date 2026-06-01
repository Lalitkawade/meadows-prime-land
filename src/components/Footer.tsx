import { Link } from "@tanstack/react-router";
import { Leaf, MapPin, Phone, Mail } from "lucide-react";
import { site, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary" />
            </span>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold">{site.short}</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-gold">Real Estate</div>
            </div>
          </div>
          <p className="text-sm text-primary-foreground/70 leading-relaxed">
            Premium open plots and verified land investment opportunities in prime growth corridors.
          </p>
        </div>

        <div>
          <h4 className="font-display text-base mb-4 text-gold">Explore</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/properties" className="hover:text-gold">Available Plots</Link></li>
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base mb-4 text-gold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            <li><a href={waLink("Hi, I'm interested in your plots.")} className="hover:text-gold">WhatsApp Inquiry</a></li>
            <li><a href={`tel:${site.phoneRaw}`} className="hover:text-gold">Call Now</a></li>
            <li><Link to="/admin" className="hover:text-gold">Admin</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base mb-4 text-gold">Reach Us</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0 text-gold" />{site.address}</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0 text-gold" />{site.phone}</li>
            <li className="flex gap-2"><Mail className="w-4 h-4 mt-0.5 shrink-0 text-gold" />{site.email}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-5 text-xs text-primary-foreground/60 flex flex-col md:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
