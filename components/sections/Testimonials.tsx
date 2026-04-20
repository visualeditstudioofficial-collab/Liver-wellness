import { Star, Quote } from "lucide-react";
import { Testimonial } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <SectionWrapper
      id="testimonials"
      className="py-20 md:py-28 bg-cream-50 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-forest-100/50 rounded-full blur-3xl pointer-events-none" />

      <SectionHeading
        label="Real Results"
        title="What Our Customers Say"
        subtitle="Thousands have transformed their liver health with Liver Wellness."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div
            key={t.name}
            className="group relative bg-white border border-forest-100 hover:border-forest-200 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-forest-100 hover:-translate-y-1 overflow-hidden"
          >
            {/* Quote icon */}
            <div className="absolute top-5 right-5 text-forest-100 group-hover:text-forest-200 transition-colors">
              <Quote size={36} />
            </div>

            {/* Stars */}
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} size={14} className="fill-gold-400 text-gold-400" />
              ))}
            </div>

            {/* Review */}
            <p className="text-forest-700 text-sm leading-relaxed mb-5 relative z-10">
              "{t.review}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-forest-50">
              <div className="w-10 h-10 bg-forest-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
                {t.avatar}
              </div>
              <div>
                <p className="text-forest-900 font-semibold text-sm">{t.name}</p>
                <p className="text-forest-500 text-xs">{t.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
