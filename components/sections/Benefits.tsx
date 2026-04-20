import { Benefit } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import DynamicIcon from "@/components/ui/DynamicIcon";

interface BenefitsProps {
  benefits: Benefit[];
}

export default function Benefits({ benefits }: BenefitsProps) {
  return (
    <SectionWrapper
      id="benefits"
      className="py-20 md:py-28 bg-cream-50 relative overflow-hidden"
    >
      {/* Decorative background circle */}
      <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-forest-100 rounded-full opacity-50 blur-3xl pointer-events-none" />

      <SectionHeading
        label="Why Choose Liver Wellness"
        title="Powerful Benefits for Your Liver"
        subtitle="A comprehensive formula addressing every aspect of liver health — from detox to protection."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {benefits.map((benefit, i) => (
          <div
            key={benefit.title}
            className="group relative bg-white border border-forest-100 rounded-2xl p-6 hover:border-forest-300 hover:shadow-lg hover:shadow-forest-100 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {/* Corner accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-forest-50 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Icon */}
            <div className="w-12 h-12 bg-forest-100 group-hover:bg-forest-600 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
              <DynamicIcon
                name={benefit.icon}
                size={22}
                className="text-forest-600 group-hover:text-white transition-colors duration-300"
              />
            </div>

            {/* Content */}
            <h3 className="font-display text-xl font-semibold text-forest-900 mb-2">
              {benefit.title}
            </h3>
            <p className="text-forest-600 text-sm leading-relaxed">
              {benefit.description}
            </p>

            {/* Number */}
            <span className="absolute bottom-4 right-5 font-display text-5xl font-bold text-forest-50 group-hover:text-forest-100 transition-colors select-none">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
