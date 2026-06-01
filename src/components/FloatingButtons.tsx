import { Phone, MessageCircle } from "lucide-react";
import { site, waLink, telLink } from "@/lib/site";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={waLink(`Hi ${site.short}, I'd like to inquire about your plots.`)}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
      </a>
      <a
        href={telLink}
        aria-label="Call"
        className="md:hidden w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
