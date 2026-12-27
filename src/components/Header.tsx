import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, MessageCircle, Phone, Mail, Leaf, ArrowUpRight } from "lucide-react";
import { site, waLink, telLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/properties", label: "Properties" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Utility strip scrolls away cleanly so only the main bar stays sticky */}
      <div className="bg-charcoal text-primary-foreground/90 text-[11px] border-b border-white/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-6">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <MessageCircle className="w-3.5 h-3.5 text-gold" /> Chat With Us
            </a>
            <a href={telLink} className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Phone className="w-3.5 h-3.5 text-gold" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Mail className="w-3.5 h-3.5 text-gold" /> {site.email}
            </a>
          </div>
          <div className="md:hidden flex items-center gap-4">
            <a href={telLink} className="flex items-center gap-1 hover:text-gold transition-colors">
              <Phone className="w-3.5 h-3.5 text-gold" /> Call
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-gold transition-colors">
              <MessageCircle className="w-3.5 h-3.5 text-gold" /> Chat
            </a>
          </div>
          <span className="text-gold tracking-[0.26em] uppercase text-[10px] font-medium hidden sm:inline">
            Divine Deeds · Bidkin &amp; AURIC
          </span>
        </div>
      </div>

      {/* Sticky main navigation */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border/80 transition-colors">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-6">
          <Link to="/" className="flex items-center gap-2.5 lg:gap-3 group shrink-0">
            <span className="w-9 h-9 lg:w-11 lg:h-11 rounded-full bg-primary flex items-center justify-center ring-1 ring-gold/30 shadow-sm group-hover:ring-gold transition-all">
              <Leaf className="w-4 h-4 lg:w-5 lg:h-5 text-gold" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg lg:text-xl font-semibold text-primary tracking-[0.06em]">
                THE MEADOWS
              </span>
              <span className="text-[9px] lg:text-[10px] uppercase tracking-[0.32em] text-gold font-medium">
                Real Estate
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="relative py-2 text-[12px] uppercase tracking-[0.18em] font-medium text-foreground/70 hover:text-primary transition-colors after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
                activeProps={{ className: "text-primary after:scale-x-100" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground transition-all text-[11px] uppercase tracking-[0.2em] font-semibold shadow-sm"
            >
              Submit Property <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg text-primary hover:bg-secondary transition-colors"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 border-t border-border/70 bg-background",
            open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0 border-t-transparent",
          )}
        >
          <div className="px-6 py-5 flex flex-col gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                onClick={() => setOpen(false)}
                className="py-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground/80 border-b border-border/50 last:border-b-0"
                activeProps={{ className: "text-primary font-semibold" }}
              >
                {n.label}
              </Link>
            ))}
            <div className="pt-4 grid gap-2.5">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="text-center py-3 rounded-full bg-primary text-primary-foreground text-[11px] uppercase tracking-[0.2em] font-semibold"
              >
                Submit Property
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={telLink}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-border text-xs font-medium text-primary"
                >
                  <Phone className="w-3.5 h-3.5 text-gold" /> Call Now
                </a>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-whatsapp text-whatsapp-foreground text-xs font-medium"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
