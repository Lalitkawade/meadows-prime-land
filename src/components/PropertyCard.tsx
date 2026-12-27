import { Link } from "@tanstack/react-router";
import { MapPin, Maximize2, ArrowUpRight, MessageCircle, Star } from "lucide-react";
import { formatPrice, getPriceSubLabel } from "@/lib/format";
import { waLink } from "@/lib/site";

export type PropertyCardData = {
  id: string;
  slug: string;
  title: string;
  location: string;
  price: number | string;
  area: string | null;
  status: string;
  cover_image: string | null;
  featured?: boolean;
  property_type?: string;
};

export function PropertyCard({ p }: { p: PropertyCardData }) {
  const status = (p.status || "available").toLowerCase();
  const isSold = status === "sold";
  const isReserved = status === "reserved";
  const waMsg = `Hi The Meadows, I'm interested in "${p.title}" located at ${p.location}. Please share details.`;

  const statusClasses = isSold
    ? "bg-destructive/95 text-destructive-foreground"
    : isReserved
      ? "bg-gold/95 text-gold-foreground"
      : "bg-charcoal/85 text-primary-foreground backdrop-blur-sm";

  return (
    <article className="group bg-card rounded-xl overflow-hidden border border-border/90 hover:border-gold/50 hover:shadow-luxury-hover hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <Link
        to="/property/$slug"
        params={{ slug: p.slug }}
        className="block aspect-[4/3] relative overflow-hidden bg-secondary"
      >
        {p.cover_image ? (
          <img
            src={p.cover_image}
            alt={`${p.property_type || "Plot"} for sale in ${p.location} near Bidkin DMIC`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/10 via-secondary to-gold/15 flex flex-col items-center justify-center gap-1.5 text-muted-foreground">
            <Maximize2 className="w-6 h-6 text-gold/70" />
            <span className="text-xs uppercase tracking-[0.18em]">Photo Coming Soon</span>
          </div>
        )}

        {/* Subtle bottom vignette purely for image depth */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

        {/* Clean minimal corner badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
          {p.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold text-gold-foreground text-[10px] uppercase tracking-[0.16em] px-3 py-1 font-semibold shadow-sm">
              <Star className="w-3 h-3 fill-current" /> Featured
            </span>
          ) : (
            <span />
          )}

          <span
            className={`rounded-full text-[10px] uppercase tracking-[0.16em] px-3 py-1 font-semibold shadow-sm ${statusClasses}`}
          >
            {isSold ? "Sold" : isReserved ? "Reserved" : "For Sale"}
          </span>
        </div>
      </Link>

      <div className="p-4 sm:p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[10px] uppercase tracking-[0.22em] text-gold font-semibold">
            {p.property_type || "Plot"}
          </span>
          {p.area && (
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <Maximize2 className="w-3 h-3 text-gold/80" /> {p.area}
            </span>
          )}
        </div>

        <Link to="/property/$slug" params={{ slug: p.slug }} className="block">
          <h3 className="font-display text-xl sm:text-2xl font-medium text-primary leading-snug line-clamp-1 group-hover:text-gold transition-colors">
            {p.title}
          </h3>
        </Link>

        <p className="flex items-center text-sm text-muted-foreground gap-1.5 mt-1.5 line-clamp-1">
          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
          <span className="truncate">{p.location}</span>
        </p>

        {/* Single prominent price row — no duplicate ₹ */}
        <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-border/80 flex items-baseline justify-between gap-2">
          <div>
            <div className="font-display text-2xl font-semibold text-primary tabular-nums leading-none">
              {formatPrice(p.price)}
            </div>
            <div className="text-[11px] text-muted-foreground mt-1">
              {getPriceSubLabel(p.property_type)}
            </div>
          </div>
          <span
            className={`text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full font-medium capitalize ${
              isSold
                ? "bg-destructive/10 text-destructive"
                : isReserved
                  ? "bg-gold/15 text-primary"
                  : "bg-secondary text-foreground/80"
            }`}
          >
            {status}
          </span>
        </div>

        {/* Actions — 44px mobile touch targets */}
        <div className="mt-4 sm:mt-5 flex items-center gap-2">
          <Link
            to="/property/$slug"
            params={{ slug: p.slug }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-primary text-primary-foreground rounded-lg py-3 sm:py-2.5 px-4 text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-gold hover:text-gold-foreground transition-colors"
          >
            View Details <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp inquiry for ${p.title}`}
            title="Quick WhatsApp Inquiry"
            className="w-11 h-11 sm:w-10 sm:h-10 rounded-lg border border-border flex items-center justify-center text-whatsapp hover:bg-whatsapp hover:text-whatsapp-foreground hover:border-whatsapp transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function PropertyCardSkeleton() {
  return (
    <div className="bg-card rounded-xl overflow-hidden border border-border animate-pulse flex flex-col">
      <div className="aspect-[4/3] bg-secondary" />
      <div className="p-5 sm:p-6 space-y-3">
        <div className="flex justify-between">
          <div className="h-3 w-20 bg-secondary rounded" />
          <div className="h-3 w-16 bg-secondary rounded" />
        </div>
        <div className="h-7 w-4/5 bg-secondary rounded" />
        <div className="h-4 w-1/2 bg-secondary rounded" />
        <div className="pt-4 mt-2 border-t border-border/70 flex justify-between items-center">
          <div className="space-y-1.5">
            <div className="h-7 w-28 bg-secondary rounded" />
            <div className="h-3 w-24 bg-secondary rounded" />
          </div>
          <div className="h-6 w-16 bg-secondary rounded-full" />
        </div>
        <div className="pt-2 flex gap-2">
          <div className="h-10 flex-1 bg-secondary rounded-lg" />
          <div className="h-10 w-10 bg-secondary rounded-lg" />
        </div>
      </div>
    </div>
  );
}
