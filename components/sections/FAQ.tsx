"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ as FAQType } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";

interface FAQProps {
  faq: FAQType[];
}

export default function FAQ({ faq }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SectionWrapper
      id="faq"
      className="py-20 md:py-28 bg-white relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-forest-50 rounded-full blur-3xl pointer-events-none" />

      <SectionHeading
        label="FAQ"
        title="Common Questions"
        subtitle="Everything you need to know before starting your liver wellness journey."
      />

      <div className="max-w-2xl mx-auto space-y-3">
        {faq.map((item, i) => (
          <div
            key={i}
            className="border border-forest-100 rounded-2xl overflow-hidden transition-all duration-300"
          >
            <button
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-forest-50 transition-colors"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="font-semibold text-forest-900 text-sm sm:text-base leading-snug">
                {item.question}
              </span>
              <ChevronDown
                size={18}
                className={`text-forest-500 shrink-0 transition-transform duration-300 ${
                  open === i ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                open === i ? "max-h-64" : "max-h-0"
              }`}
            >
              <p className="px-6 pb-5 text-forest-600 text-sm leading-relaxed">
                {item.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
