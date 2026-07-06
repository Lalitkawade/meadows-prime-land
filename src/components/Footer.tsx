import { Link } from "@tanstack/react-router";
import { Leaf, MapPin, Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react";
import { site, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24">
      {/* CTA strip */}
      <div className="bg-[#0f1f17] text-primary-foreground">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <h3 className="font-display text-2xl">Looking To Sell Your Property?</h3>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-3 border-2 border-gold rounded-full text-xs uppercase tracking-[0.2em] font-semibold text-gold hover:bg-gold hover:text-gold-foreground transition-all"
          >
            Submit Now
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-[#0a1611] text-primary-foreground/85">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-16 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary" />
              </span>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold text-primary-foreground">THE MEADOWS</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Real Estate</div>
              </div>
            </div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-3 font-semibold">About Us</h4>
            <p className="text-sm text-primary-foreground/65 leading-relaxed">
              The Meadows Real Estate offers premium, title-clear open plots & Lands and verified Lands investments in
              high-growth corridors. Trusted by 1000+ investors for transparent, secure transactions.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-4 font-semibold">Contact Us</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/75">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-gold" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-gold" />
                <span>Phone: {site.phone}</span>
              </li>
              <li className="flex gap-2">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-gold" />
                <span>Email: {site.email}</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-5">
              {[Facebook, Instagram, Youtube].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-gold-foreground transition-all"
                >
                  <I className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-4 font-semibold">Links</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/75">
              <li>
                <Link to="/" className="hover:text-gold">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/properties" className="hover:text-gold">
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href={waLink()} className="hover:text-gold">
                  WhatsApp Inquiry
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold">
                  Submit Property
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-4 font-semibold">Quick Categories</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/75">
              <li>
                <Link to="/properties" search={{ type: "NA Plot" }} className="hover:text-gold">
                  NA Plots
                </Link>
              </li>
              <li>
                <Link to="/properties" search={{ type: "Agricultural Land" }} className="hover:text-gold">
                  Agricultural Lands
                </Link>
              </li>
              <li>
                <Link to="/properties" search={{ type: "Commercial Land" }} className="hover:text-gold">
                  Commercial Lands
                </Link>
              </li>
              <li>
                <Link to="/properties" search={{ type: "Industrial Land" }} className="hover:text-gold">
                  Industrial Lands
                </Link>
              </li>
              <li>
                <Link to="/properties" search={{ featured: "true" }} className="hover:text-gold">
                  Featured Plots & Lands
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-gold">
                  Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-5 text-xs text-primary-foreground/55 flex flex-col md:flex-row justify-between gap-2">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p>{site.domain}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
