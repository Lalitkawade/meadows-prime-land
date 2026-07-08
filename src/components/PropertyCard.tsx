import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { formatPrice } from "@/lib/format";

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
  const isSold = p.status === "sold";
  return (
    <div className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-luxury transition-all duration-300 flex flex-col">
      <Link to="/property/$slug" params={{ slug: p.slug }} className="block aspect-[4/3] relative overflow-hidden bg-muted">
        {p.cover_image ? (
          <img
            src={p.cover_image}
            alt={`${p.property_type || "Plot"} for sale in ${p.location} near Bidkin DMIC`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/15 to-gold/15 flex items-center justify-center text-muted-foreground text-sm">
            No image
          </div>
        )}
        {/* dim overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

        {p.featured && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 font-semibold">
            Featured
          </span>
        )}

        {p.property_type && (
          <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 font-semibold">
            {p.property_type}
          </span>
        )}

        {/* Price */}
        <span className="absolute bottom-3 left-3 text-primary-foreground font-display text-xl font-semibold drop-shadow">
          ₹ {formatPrice(p.price)} <span className="text-xs font-normal opacity-80">per Acre (Negotiable)</span>
        </span>

        {/* Status badge */}
        <span className={`absolute bottom-3 right-3 text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 font-semibold ${isSold ? "bg-destructive text-destructive-foreground" : "bg-gold text-gold-foreground"}`}>
          {isSold ? "Sold" : "For Sale"}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-lg text-primary mb-2 line-clamp-1">{p.title}</h3>
        <p className="flex items-center text-sm text-muted-foreground gap-1.5 mb-2">
          <MapPin className="w-3.5 h-3.5 text-gold" /> {p.location}
        </p>
        <p className="text-gold font-display text-base font-semibold mb-4">
          ₹ {formatPrice(p.price)} <span className="text-xs text-muted-foreground font-normal">per Acre (Negotiable)</span>
        </p>

        <div className="grid grid-cols-3 gap-0 text-[11px] py-4 border-t border-b border-border">
          <div className="px-3 text-center border-r border-border">
            <div className="uppercase tracking-wider text-muted-foreground/70 mb-1 font-medium">Area</div>
            <div className="font-semibold text-foreground">{p.area || "—"}</div>
          </div>
          <div className="px-3 text-center border-r border-border">
            <div className="uppercase tracking-wider text-muted-foreground/70 mb-1 font-medium">Status</div>
            <div className="font-semibold text-foreground capitalize">{p.status}</div>
          </div>
          <div className="px-3 text-center">
            <div className="uppercase tracking-wider text-muted-foreground/70 mb-1 font-medium">Type</div>
            <div className="font-semibold text-foreground capitalize">{p.property_type ?? "Plot"}</div>
          </div>
        </div>

        <Link
          to="/property/$slug"
          params={{ slug: p.slug }}
          className="mt-4 text-center bg-primary text-primary-foreground rounded-sm py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-gold hover:text-gold-foreground transition-colors"
        >
          Contact Dealer
        </Link>
      </div>
    </div>
  );
}
