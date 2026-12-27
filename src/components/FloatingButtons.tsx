import { useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Calculator } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { EmiCalculator } from "./EmiCalculator";

/** Official WhatsApp glyph */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.317.18-.66.18-1.002 0-.418-1.317-.953-1.643-1.146zM16.207 25.39c-1.96 0-3.91-.61-5.527-1.74l-3.86 1.232 1.255-3.736a9.79 9.79 0 0 1-1.872-5.768c0-5.466 4.535-9.917 10.003-9.917 5.467 0 9.916 4.45 9.916 9.917s-4.45 10.012-9.916 10.012zm0-21.78C9.51 3.61 4.05 9.07 4.05 15.766c0 2.18.583 4.32 1.687 6.196l-2.107 6.226 6.45-2.064a12.234 12.234 0 0 0 6.13 1.652c6.696 0 12.156-5.457 12.156-12.153 0-6.696-5.461-12.012-12.157-12.012z" />
    </svg>
  );
}

export function FloatingButtons() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<"wa" | "calc" | null>(null);
  const { pathname } = useLocation();
  const isDetailPage = pathname.startsWith("/property/");

  return (
    <>
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-end gap-2.5 pointer-events-none">
        <a
          href={waLink(`Hi ${site.short}, I'd like to inquire about plots & land.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Inquiry"
          onPointerEnter={() => setHover("wa")}
          onFocus={() => setHover("wa")}
          onPointerLeave={() => setHover((h) => (h === "wa" ? null : h))}
          onBlur={() => setHover((h) => (h === "wa" ? null : h))}
          className="flex flex-row-reverse items-center bg-whatsapp text-whatsapp-foreground shadow-luxury rounded-l-xl overflow-hidden pointer-events-auto transition-transform hover:-translate-x-0.5"
        >
          <span className="w-11 h-11 flex items-center justify-center shrink-0">
            <WhatsAppIcon className="w-5 h-5" />
          </span>
          <span
            className={`transition-all duration-300 overflow-hidden whitespace-nowrap text-[11px] font-semibold tracking-[0.16em] uppercase ${
              hover === "wa" ? "max-w-[140px] pl-4 pr-1" : "max-w-0 px-0"
            }`}
          >
            WhatsApp
          </span>
        </a>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Land & EMI Calculator"
          onPointerEnter={() => setHover("calc")}
          onFocus={() => setHover("calc")}
          onPointerLeave={() => setHover((h) => (h === "calc" ? null : h))}
          onBlur={() => setHover((h) => (h === "calc" ? null : h))}
          className="flex flex-row-reverse items-center bg-primary text-primary-foreground border border-r-0 border-gold/25 shadow-luxury rounded-l-xl overflow-hidden pointer-events-auto transition-transform hover:-translate-x-0.5"
        >
          <span className="w-11 h-11 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5 text-gold" />
          </span>
          <span
            className={`transition-all duration-300 overflow-hidden whitespace-nowrap text-[11px] font-semibold tracking-[0.16em] uppercase ${
              hover === "calc" ? "max-w-[170px] pl-4 pr-1" : "max-w-0 px-0"
            }`}
          >
            Land Calculator
          </span>
        </button>
      </div>

      {/* Compact mobile floating actions (detail page already has its own bottom Call/WhatsApp bar) */}
      <div
        className={`sm:hidden fixed right-4 z-40 flex flex-col gap-2.5 ${
          isDetailPage ? "bottom-24" : "bottom-5"
        }`}
      >
        {!isDetailPage && (
          <a
            href={waLink(`Hi ${site.short}, I'd like to inquire about plots & land.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Inquiry"
            className="w-12 h-12 rounded-full bg-whatsapp text-whatsapp-foreground shadow-luxury flex items-center justify-center active:scale-95 transition-transform"
          >
            <WhatsAppIcon className="w-6 h-6" />
          </a>
        )}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Land & EMI Calculator"
          className="w-12 h-12 rounded-full bg-primary text-gold border border-gold/30 shadow-luxury flex items-center justify-center active:scale-95 transition-transform"
        >
          <Calculator className="w-5 h-5" />
        </button>
      </div>

      <EmiCalculator open={open} onClose={() => setOpen(false)} />
    </>
  );
}
