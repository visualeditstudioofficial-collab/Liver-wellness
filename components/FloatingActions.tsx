"use client";

import { Phone, MessageCircle } from "lucide-react";
import { ContactDetails } from "@/lib/types";
import { buildWhatsAppLink, buildCallLink } from "@/lib/utils";

interface FloatingActionsProps {
  contactDetails: ContactDetails;
  productName: string;
}

export default function FloatingActions({
  contactDetails,
  productName,
}: FloatingActionsProps) {
  const whatsappLink = buildWhatsAppLink(
    contactDetails.phone,
    `Hi! I'm interested in ${productName}. Please help me order.`
  );
  const callLink = buildCallLink(contactDetails.phone);

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end gap-3">
      {/* Label (desktop only) */}
      <span className="hidden sm:block text-xs font-semibold text-forest-700 bg-white/90 backdrop-blur-sm border border-forest-200 px-3 py-1.5 rounded-full shadow-sm">
        Talk to Expert
      </span>

      {/* WhatsApp Button */}
      <div className="relative">
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-30" />
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-3.5 sm:px-5 rounded-full shadow-xl shadow-green-500/30 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <MessageCircle size={20} />
          <span className="hidden sm:inline text-sm">WhatsApp</span>
        </a>
      </div>

      {/* Call Button */}
      <div className="relative">
        <a
          href={callLink}
          aria-label="Call us"
          className="relative flex items-center gap-2 bg-forest-600 hover:bg-forest-700 text-white font-semibold px-4 py-3.5 sm:px-5 rounded-full shadow-xl shadow-forest-600/30 transition-all duration-300 hover:scale-105 active:scale-95 animate-pulse-ring"
        >
          <Phone size={20} />
          <span className="hidden sm:inline text-sm">Call Now</span>
        </a>
      </div>
    </div>
  );
}
