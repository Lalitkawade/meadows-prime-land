import { Link } from "@tanstack/react-router";
import { MapPin, Maximize2 } from "lucide-react";
import { formatPrice } from "@/lib/format";

export type PropertyCardData = {
  id: string;
  slug: string;
  title: string;
  location: string;
  price: number | string;
  area: string;
  status: string;
  cover_image: string | null;
  featured?: boolean;
};

const statusStyles: Record<string, string> = {
  available: "bg-emerald-600 text-white",
  sold: "bg-destructive text-destructive-foreground",
  reserved: "bg-gold text-gold-foreground",
};

export function PropertyCard({ p }: { p: PropertyCardData }) {
  return (
    <Link
      to="/property/$slug"
      params={{ slug: p.slug }}
      className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-luxury transition-all duration-300 flex flex-col"
    >
      <div className="aspect-[4/3] relative overflow-hidden bg-muted">
        {p.cover_image ? (
          <img
            src={p.cover_image}
            alt={p.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/10 to-gold/10 flex items-center justify-center text-muted-foreground text-sm">
            No image
          </div>
        )}
        <span className={`absolute top-3 left-3 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold ${statusStyles[p.status] ?? statusStyles.available}`}>
          {p.status}
        </span>
        {p.featured && (
          <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold">
            Featured
          </span>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-xl text-primary mb-1.5">{p.title}</h3>
        <p className="flex items-center text-sm text-muted-foreground gap-1.5 mb-3">
          <MapPin className="w-3.5 h-3.5 text-gold" /> {p.location}
        </p>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
          <span className="flex items-center text-sm text-foreground/80 gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-gold" /> {p.area}
          </span>
          <span className="font-display text-lg font-semibold text-primary">{formatPrice(p.price)}</span>
        </div>
        <span className="mt-4 text-center bg-primary text-primary-foreground rounded-md py-2.5 text-sm font-medium group-hover:bg-gold group-hover:text-gold-foreground transition-colors">
          View Details
        </span>
      </div>
    </Link>
  );
}
