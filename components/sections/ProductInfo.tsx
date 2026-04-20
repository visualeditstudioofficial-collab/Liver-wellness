import { CheckCircle, Info, Package, Clock } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";

interface ProductInfoProps {
  dosage: string;
  storageInstructions: string[];
  additionalNotes: string[];
  packSize: string;
  batchDetails: {
    batch_number: string;
    manufacturing_date: string;
    expiry_date: string;
  };
}

export default function ProductInfo({
  dosage,
  storageInstructions,
  additionalNotes,
  packSize,
  batchDetails,
}: ProductInfoProps) {
  return (
    <SectionWrapper
      id="product-info"
      className="py-20 md:py-28 bg-white relative overflow-hidden"
    >
      <div className="absolute top-[-80px] right-[-80px] w-72 h-72 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <SectionHeading
        label="Product Details"
        title="How to Use"
        subtitle="Follow these simple guidelines for best results and safe use."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {/* Dosage Card */}
        <div className="bg-gradient-to-br from-forest-700 to-forest-900 rounded-2xl p-7 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full" />
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
              <Clock size={20} className="text-gold-400" />
            </div>
            <h3 className="font-display text-xl font-semibold">Dosage Instructions</h3>
          </div>
          <p className="text-green-100 text-base leading-relaxed">{dosage}</p>
          <div className="mt-5 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-sm text-green-300">
              <Package size={14} />
              <span>Pack Size: <strong className="text-white">{packSize}</strong></span>
            </div>
          </div>
        </div>

        {/* Storage Instructions */}
        <div className="bg-forest-50 border border-forest-100 rounded-2xl p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-forest-600 rounded-xl flex items-center justify-center">
              <Info size={20} className="text-white" />
            </div>
            <h3 className="font-display text-xl font-semibold text-forest-900">
              Storage & Safety
            </h3>
          </div>
          <ul className="space-y-3">
            {storageInstructions.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle size={16} className="text-forest-500 mt-0.5 shrink-0" />
                <span className="text-forest-700 text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Additional Notes */}
        <div className="bg-gold-50 border border-gold-200 rounded-2xl p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-gold-500 rounded-xl flex items-center justify-center">
              <Info size={20} className="text-white" />
            </div>
            <h3 className="font-display text-xl font-semibold text-forest-900">
              Additional Notes
            </h3>
          </div>
          <ul className="space-y-3">
            {additionalNotes.map((note) => (
              <li key={note} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-2 shrink-0" />
                <span className="text-forest-700 text-sm leading-relaxed">{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Batch Details */}
        <div className="bg-white border border-forest-100 rounded-2xl p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-forest-100 rounded-xl flex items-center justify-center">
              <Package size={20} className="text-forest-600" />
            </div>
            <h3 className="font-display text-xl font-semibold text-forest-900">
              Batch Details
            </h3>
          </div>
          <div className="space-y-3">
            {[
              { label: "Batch Number", value: batchDetails.batch_number },
              { label: "Manufacturing Date", value: batchDetails.manufacturing_date },
              { label: "Expiry Date", value: batchDetails.expiry_date },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-2 border-b border-forest-50 last:border-0">
                <span className="text-forest-500 text-sm">{label}</span>
                <span className="text-forest-900 text-sm font-semibold font-mono">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
