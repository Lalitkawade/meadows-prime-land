import { useState } from "react";
import { MessageCircle, Calculator } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { EmiCalculator } from "./EmiCalculator";

/**
 * Right-side sticky rail. Each button tracks its own hover state in React
 * so only the hovered one expands (Tailwind named-group classes were
 * unreliable here and caused both labels to show at once).
 */
export function FloatingButtons() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<"wa" | "emi" | null>(null);

  return (
    <>
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 isolate">
        {/* WhatsApp */}
        <a
          href={waLink(`Hi ${site.short}, I'd like to inquire about your plots.`)}
          target="_blank"
          rel="noopener"
          aria-label="WhatsApp"
          onMouseEnter={() => setHover("wa")}
          onMouseLeave={() => setHover(null)}
          className="relative flex items-center bg-[#25D366] text-white shadow-xl rounded-l-md overflow-hidden"
        >
          <span className="w-11 h-11 flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5 fill-white" />
          </span>
          <span
            className={`transition-all duration-300 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-[0.14em] uppercase ${
              hover === "wa" ? "max-w-[140px] pr-4" : "max-w-0 pr-0"
            }`}
          >
            WhatsApp
          </span>
        </a>

        {/* EMI Calculator */}
        <button
          onClick={() => setOpen(true)}
          aria-label="EMI Calculator"
          onMouseEnter={() => setHover("emi")}
          onMouseLeave={() => setHover(null)}
          className="relative flex items-center bg-primary text-primary-foreground shadow-xl rounded-l-md overflow-hidden"
        >
          <span className="w-11 h-11 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5 text-gold" />
          </span>
          <span
            className={`transition-all duration-300 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-[0.14em] uppercase ${
              hover === "emi" ? "max-w-[170px] pr-4" : "max-w-0 pr-0"
            }`}
          >
            EMI Calculator
          </span>
        </button>
      </div>
      <EmiCalculator open={open} onClose={() => setOpen(false)} />
    </>
  );
}
