import { Sparkles, Star } from "lucide-react";
import { CTAButton as CTAButtonType, TrustBadge, ContactDetails } from "@/lib/types";
import CTAButton from "@/components/ui/CTAButton";
import DynamicIcon from "@/components/ui/DynamicIcon";
import { getActionLink } from "@/lib/utils";

interface HeroProps {
  productName: string;
  tagline: string;
  description: string;
  category: string;
  packSize: string;
  ctaButtons: CTAButtonType[];
  trustBadges: TrustBadge[];
  contact: ContactDetails;
}

export default function Hero({
  productName,
  tagline,
  description,
  category,
  packSize,
  ctaButtons,
  trustBadges,
  contact,
}: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 pt-16">
      {/* Organic background blobs */}
      <div className="absolute top-1/4 left-[-5%] w-72 h-72 bg-forest-700/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-[-5%] w-96 h-96 bg-forest-600/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-3xl" />

      {/* Leaf pattern overlay */}
      <div className="absolute inset-0 bg-leaf-pattern opacity-30" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
              <Sparkles size={12} />
              {category} · {packSize}
            </div>

            {/* Heading */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold text-white leading-tight mb-4">
              {productName}
            </h1>

            {/* Tagline */}
            <p className="font-display text-2xl sm:text-3xl text-gold-400 italic font-light mb-6 tracking-wide">
              {tagline}
            </p>

            {/* Description */}
            <p className="text-green-200 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
              {description}
            </p>

            {/* Rating strip */}
            <div className="flex items-center gap-2 justify-center lg:justify-start mb-8">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} className="fill-gold-400 text-gold-400" />
                ))}
              </div>
              <span className="text-green-300 text-sm">
                Trusted by <span className="text-white font-semibold">10,000+</span> customers
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {ctaButtons.map((btn) => (
                <CTAButton
                  key={btn.label}
                  href={getActionLink(btn.action, contact, productName)}
                  type={btn.type}
                  target={btn.action === "whatsapp" ? "_blank" : undefined}
                  rel={btn.action === "whatsapp" ? "noopener noreferrer" : undefined}
                >
                  {btn.label}
                </CTAButton>
              ))}
            </div>
          </div>

          {/* Right: Product Visual */}
          <div className="flex flex-col items-center order-1 lg:order-2">
            {/* Product Card */}
            <div className="relative animate-float">
              {/* Glow ring */}
              <div className="absolute inset-[-20px] bg-forest-500/20 rounded-full blur-2xl" />
              {/* Card */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-br from-forest-700 to-forest-900 rounded-[40%] flex flex-col items-center justify-center border border-forest-600/30 shadow-2xl overflow-hidden">
                {/* Decorative inner rings */}
                <div className="absolute inset-4 border border-white/5 rounded-[35%]" />
                <div className="absolute inset-8 border border-white/5 rounded-[30%]" />

                {/* Product name display */}
                <div className="text-center z-10 px-6">
                  <div className="w-16 h-16 bg-gold-500/20 border border-gold-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DynamicIcon name="Leaf" size={32} className="text-gold-400" />
                  </div>
                  <p className="text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-1">
                    {category}
                  </p>
                  <h2 className="font-display text-3xl text-white font-semibold leading-tight">
                    {productName}
                  </h2>
                  <p className="text-green-300 text-xs mt-2 tracking-wide">{packSize}</p>
                </div>

                {/* Bottom label */}
                <div className="absolute bottom-5 bg-gold-500/20 border border-gold-500/30 px-4 py-1.5 rounded-full">
                  <p className="text-gold-300 text-xs font-semibold tracking-wider">
                    PURE HERBAL FORMULA
                  </p>
                </div>
              </div>
            </div>

            {/* Trust badges below card */}
            <div className="grid grid-cols-2 gap-2 mt-8 w-full max-w-xs">
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                >
                  <DynamicIcon name={badge.icon} size={14} className="text-gold-400 shrink-0" />
                  <span className="text-green-200 text-xs font-medium">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 60V30C240 0 480 60 720 30C960 0 1200 60 1440 30V60H0Z"
            fill="#faf8ef"
          />
        </svg>
      </div>
    </section>
  );
}
