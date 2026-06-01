import { useState } from "react";
import { Phone, MessageCircle, Calculator } from "lucide-react";
import { site, waLink, telLink } from "@/lib/site";
import { EmiCalculator } from "./EmiCalculator";

export function FloatingButtons() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
        <a
          href={waLink(`Hi ${site.short}, I'd like to inquire about your plots.`)}
          target="_blank"
          rel="noopener"
          aria-label="WhatsApp"
          className="group flex items-center bg-[#25D366] text-white shadow-xl rounded-l-lg overflow-hidden"
        >
          <span className="w-12 h-12 flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5 fill-white" />
          </span>
          <span className="max-w-0 group-hover:max-w-[140px] transition-all duration-300 overflow-hidden whitespace-nowrap text-sm font-semibold tracking-wide pr-0 group-hover:pr-4">
            WHATSAPP
          </span>
        </a>
        <button
          onClick={() => setOpen(true)}
          aria-label="EMI Calculator"
          className="group flex items-center bg-primary text-primary-foreground shadow-xl rounded-l-lg overflow-hidden"
        >
          <span className="w-12 h-12 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5 text-gold" />
          </span>
          <span className="max-w-0 group-hover:max-w-[160px] transition-all duration-300 overflow-hidden whitespace-nowrap text-sm font-semibold tracking-wide pr-0 group-hover:pr-4">
            EMI CALCULATOR
          </span>
        </button>
        <a
          href={telLink}
          aria-label="Call"
          className="md:hidden group flex items-center bg-gold text-gold-foreground shadow-xl rounded-l-lg overflow-hidden"
        >
          <span className="w-12 h-12 flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5" />
          </span>
        </a>
      </div>
      <EmiCalculator open={open} onClose={() => setOpen(false)} />
    </>
  );
}
