import { useState } from "react";
import { MessageCircle, Calculator } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { EmiCalculator } from "./EmiCalculator";

/**
 * Right-side sticky rail.
 * Each item is fully self-contained — the `group` class is on the item itself,
 * so `group-hover` only expands the hovered item (never both at once).
 */
export function FloatingButtons() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 isolate">
        {/* WhatsApp */}
        <a
          href={waLink(`Hi ${site.short}, I'd like to inquire about your plots.`)}
          target="_blank"
          rel="noopener"
          aria-label="WhatsApp"
          className="group/wa relative flex items-center bg-[#25D366] text-white shadow-xl rounded-l-md overflow-hidden"
        >
          <span className="w-11 h-11 flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5 fill-white" />
          </span>
          <span className="max-w-0 group-hover/wa:max-w-[140px] transition-all duration-300 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-[0.14em] uppercase pr-0 group-hover/wa:pr-4">
            WhatsApp
          </span>
        </a>

        {/* EMI Calculator */}
        <button
          onClick={() => setOpen(true)}
          aria-label="EMI Calculator"
          className="group/emi relative flex items-center bg-primary text-primary-foreground shadow-xl rounded-l-md overflow-hidden"
        >
          <span className="w-11 h-11 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5 text-gold" />
          </span>
          <span className="max-w-0 group-hover/emi:max-w-[170px] transition-all duration-300 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-[0.14em] uppercase pr-0 group-hover/emi:pr-4">
            EMI Calculator
          </span>
        </button>
      </div>
      <EmiCalculator open={open} onClose={() => setOpen(false)} />
    </>
  );
}
