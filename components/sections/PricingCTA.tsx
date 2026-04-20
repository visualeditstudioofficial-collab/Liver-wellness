import { Tag, Truck, RefreshCw, Phone, MessageCircle, CheckCircle } from "lucide-react";
import { Pricing, ContactDetails } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import CTAButton from "@/components/ui/CTAButton";
import { getActionLink, formatPrice } from "@/lib/utils";

interface PricingCTAProps {
  pricing: Pricing;
  contact: ContactDetails;
  productName: string;
  packSize: string;
}

const guarantees = [
  { icon: "Truck", label: "Fast Delivery" },
  { icon: "RefreshCw", label: "Easy Returns" },
  { icon: "CheckCircle", label: "Quality Assured" },
];

export default function PricingCTA({
  pricing,
  contact,
  productName,
  packSize,
}: PricingCTAProps) {
  const { mrp, symbol, original_price, discount_label, cta_buttons } = pricing;

  return (
    <SectionWrapper
      id="pricing"
      className="py-20 md:py-28 bg-gradient-to-br from-forest-900 to-forest-950 relative overflow-hidden"
    >
      {/* BG decorations */}
      <div className="absolute inset-0 bg-leaf-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex flex-col items-center text-center max-w-2xl mx-auto">
        {/* Label */}
        <span className="inline-block text-xs tracking-[0.25em] uppercase font-semibold mb-4 px-3 py-1 rounded-full text-gold-400 bg-gold-500/10 border border-gold-500/20">
          Limited Time Offer
        </span>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-tight mb-3">
          Order Today
        </h2>
        <p className="text-green-200 text-base mb-10 max-w-md">
          Get <span className="text-white font-semibold">{productName}</span> — {packSize} — delivered right to your doorstep.
        </p>

        {/* Price Card */}
        <div className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 mb-8 relative overflow-hidden">
          {/* Discount badge */}
          <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            <Tag size={11} />
            {discount_label}
          </div>

          {/* Price display */}
          <div className="flex items-end justify-center gap-3 mb-2">
            <span className="font-display text-6xl sm:text-7xl font-bold text-white">
              {symbol}{mrp.toLocaleString("en-IN")}
            </span>
            <div className="pb-2 text-left">
              <p className="text-sm text-red-400 line-through">{formatPrice(original_price, symbol)}</p>
              <p className="text-xs text-green-400">MRP (incl. all taxes)</p>
            </div>
          </div>
          <p className="text-green-300 text-sm">{packSize}</p>

          {/* Guarantee icons */}
          <div className="flex justify-center gap-6 mt-6 pt-5 border-t border-white/10">
            <div className="flex items-center gap-1.5 text-xs text-green-300">
              <Truck size={14} className="text-gold-400" /> Fast Delivery
            </div>
            <div className="flex items-center gap-1.5 text-xs text-green-300">
              <RefreshCw size={14} className="text-gold-400" /> Easy Returns
            </div>
            <div className="flex items-center gap-1.5 text-xs text-green-300">
              <CheckCircle size={14} className="text-gold-400" /> Quality Assured
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {cta_buttons.map((btn) => (
            <a
              key={btn.label}
              href={getActionLink(btn.action, contact, productName)}
              target={btn.action === "whatsapp" ? "_blank" : undefined}
              rel={btn.action === "whatsapp" ? "noopener noreferrer" : undefined}
              className={`inline-flex items-center justify-center gap-2 font-semibold rounded-full px-8 py-4 text-base transition-all duration-300 hover:scale-105 active:scale-95 ${
                btn.type === "primary"
                  ? "shimmer-btn text-white shadow-lg shadow-forest-500/30"
                  : "bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40"
              }`}
            >
              {btn.action === "whatsapp" ? (
                <MessageCircle size={18} />
              ) : (
                <Phone size={18} />
              )}
              {btn.label}
            </a>
          ))}
        </div>

        <p className="mt-6 text-xs text-green-500">
          🔒 Secure order via WhatsApp. Pay on delivery available.
        </p>
      </div>
    </SectionWrapper>
  );
}
