import { Certification } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import DynamicIcon from "@/components/ui/DynamicIcon";

interface CertificationsProps {
  certifications: Certification[];
}

export default function Certifications({ certifications }: CertificationsProps) {
  return (
    <SectionWrapper
      id="certifications"
      className="py-20 md:py-28 bg-cream-100 relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-forest-100 rounded-full opacity-40 blur-3xl pointer-events-none" />

      <SectionHeading
        label="Quality Assurance"
        title="Certified & Trusted"
        subtitle="Every batch is rigorously tested and certified to the highest national and international standards."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert) => (
          <div
            key={cert.name}
            className="group flex items-start gap-4 bg-white border border-forest-100 hover:border-forest-300 rounded-2xl p-5 transition-all duration-300 hover:shadow-md hover:shadow-forest-100 hover:-translate-y-0.5"
          >
            {/* Icon badge */}
            <div className="shrink-0 w-12 h-12 bg-forest-600 group-hover:bg-forest-700 rounded-xl flex items-center justify-center transition-colors shadow-md shadow-forest-200">
              <DynamicIcon name={cert.icon} size={22} className="text-white" />
            </div>

            {/* Text */}
            <div>
              <h3 className="font-semibold text-forest-900 text-base leading-snug mb-0.5">
                {cert.name}
              </h3>
              <p className="text-forest-600 text-xs leading-relaxed">{cert.authority}</p>
              {cert.license_number && (
                <p className="text-forest-400 text-xs mt-1 font-mono">
                  #{cert.license_number}
                </p>
              )}
              {cert.type && (
                <span className="inline-block mt-2 text-xs bg-forest-50 text-forest-600 border border-forest-200 px-2 py-0.5 rounded-full">
                  {cert.type}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom trust strip */}
      <div className="mt-10 bg-forest-700 rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left">
        <DynamicIcon name="ShieldCheck" size={28} className="text-gold-400 shrink-0" />
        <p className="text-white text-sm leading-relaxed">
          <span className="font-semibold text-gold-300">Manufactured under strict quality control</span>
          {" "}— Every tablet undergoes multi-stage testing before reaching you.
        </p>
      </div>
    </SectionWrapper>
  );
}
