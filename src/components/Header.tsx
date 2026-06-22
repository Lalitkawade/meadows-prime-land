import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, MessageCircle, Phone, Mail, Leaf } from "lucide-react";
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
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Utility strip */}
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-6">
            <a href={waLink()} target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:text-gold">
              <MessageCircle className="w-3.5 h-3.5" /> Chat With Us
            </a>
            <a href={telLink} className="flex items-center gap-1.5 hover:text-gold">
              <Phone className="w-3.5 h-3.5" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-gold">
              <Mail className="w-3.5 h-3.5" /> {site.email}
            </a>
          </div>
          <div className="md:hidden flex items-center gap-3">
            <a href={telLink} className="flex items-center gap-1 hover:text-gold"><Phone className="w-3.5 h-3.5" /> Call</a>
            <a href={waLink()} className="flex items-center gap-1 hover:text-gold"><MessageCircle className="w-3.5 h-3.5" /> Chat</a>
          </div>
          <span className="text-gold tracking-wider font-medium hidden sm:inline">Divine Deeds</span>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-primary flex items-center justify-center shadow-luxury">
              <Leaf className="w-5 h-5 text-gold" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-xl font-semibold text-primary tracking-wide">THE MEADOWS</span>
              <span className="text-[10px] uppercase tracking-[0.32em] text-gold font-medium">Real Estate</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-[13px] uppercase tracking-[0.14em] font-medium text-foreground/75 hover:text-primary transition-colors"
                activeProps={{ className: "text-primary" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center px-6 py-2.5 rounded-full border-2 border-gold text-primary hover:bg-gold hover:text-gold-foreground transition-all text-xs uppercase tracking-[0.18em] font-semibold"
          >
            Submit Property
          </Link>

          <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="lg:hidden p-2 text-primary">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div className={cn("lg:hidden overflow-hidden transition-all border-t border-border", open ? "max-h-96" : "max-h-0")}>
          <div className="px-6 py-4 flex flex-col gap-1 bg-background">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-3 text-sm font-medium uppercase tracking-wider text-foreground/85" activeProps={{ className: "text-primary" }}>
                {n.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-2 text-center py-3 rounded-full border-2 border-gold text-primary text-xs uppercase tracking-[0.18em] font-semibold">
              Submit Property
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
