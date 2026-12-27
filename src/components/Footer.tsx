import { Link } from "@tanstack/react-router";
import { Leaf, MapPin, Phone, Mail, MessageCircle, ArrowUpRight, ExternalLink } from "lucide-react";
import { site, waLink, telLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-14 sm:mt-24">
      {/* CTA strip — deep charcoal unified with design system */}
      <div className="bg-charcoal text-primary-foreground border-t border-gold/25">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-9 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold mb-1">
              Partner With Us
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-medium">
              Looking to Sell Your Land or Plot?
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
            <a
              href={waLink("Hi The Meadows, I would like to list or sell my property.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/25 text-xs uppercase tracking-[0.18em] font-medium text-primary-foreground hover:border-gold hover:text-gold transition-all"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gold text-gold-foreground rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:opacity-90 transition-all shadow-gold"
            >
              Submit Property <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-charcoal-deep text-primary-foreground/85">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 grid gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <span className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary" />
              </span>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold text-primary-foreground tracking-[0.06em]">
                  THE MEADOWS
                </div>
                <div className="text-[10px] uppercase tracking-[0.32em] text-gold">Real Estate</div>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/65 leading-relaxed">
              The Meadows Real Estate offers premium, title-clear open plots and verified land
              investments in high-growth corridors around Bidkin, AURIC, and DMIC. Trusted by
              1,000+ investors for transparent, secure transactions.
            </p>
            <div className="flex gap-2.5 mt-6">
              <a
                href={telLink}
                aria-label="Call us"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-primary-foreground/80 hover:bg-gold hover:border-gold hover:text-gold-foreground transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-primary-foreground/80 hover:bg-gold hover:border-gold hover:text-gold-foreground transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email us"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-primary-foreground/80 hover:bg-gold hover:border-gold hover:text-gold-foreground transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Office location on Google Maps"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-primary-foreground/80 hover:bg-gold hover:border-gold hover:text-gold-foreground transition-all"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.24em] text-gold mb-5 font-semibold">
              Contact Us
            </h4>
            <ul className="space-y-3.5 text-sm text-primary-foreground/75">
              <li>
                <a
                  href={site.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 hover:text-gold transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-gold" />
                  <span>{site.address}</span>
                </a>
              </li>
              <li>
                <a href={telLink} className="flex gap-2.5 hover:text-gold transition-colors">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-gold" />
                  <span>{site.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex gap-2.5 hover:text-gold transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-gold" />
                  <span>{site.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.24em] text-gold mb-5 font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/75">
              <li>
                <Link to="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/properties" className="hover:text-gold transition-colors">
                  All Properties
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                  WhatsApp Inquiry
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition-colors">
                  Submit Property
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.24em] text-gold mb-5 font-semibold">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/75">
              <li>
                <Link to="/properties" search={{ type: "NA Plot" }} className="hover:text-gold transition-colors">
                  NA Plots
                </Link>
              </li>
              <li>
                <Link to="/properties" search={{ type: "Agricultural Land" }} className="hover:text-gold transition-colors">
                  Agricultural Land
                </Link>
              </li>
              <li>
                <Link to="/properties" search={{ type: "Commercial" }} className="hover:text-gold transition-colors">
                  Commercial Land
                </Link>
              </li>
              <li>
                <Link to="/properties" search={{ type: "Industrial" }} className="hover:text-gold transition-colors">
                  Industrial Land
                </Link>
              </li>
              <li>
                <Link to="/properties" search={{ featured: "true" }} className="hover:text-gold transition-colors">
                  Featured Listings
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-gold transition-colors text-primary-foreground/50">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-5 text-xs text-primary-foreground/50 flex flex-col sm:flex-row justify-between items-center gap-2">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p className="tracking-wide">{site.domain}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
