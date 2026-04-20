import { Ingredient } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import DynamicIcon from "@/components/ui/DynamicIcon";

interface IngredientsProps {
  ingredients: Ingredient[];
}

export default function Ingredients({ ingredients }: IngredientsProps) {
  return (
    <SectionWrapper
      id="ingredients"
      className="py-20 md:py-28 bg-gradient-to-br from-forest-900 to-forest-950 relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-leaf-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-forest-600/5 rounded-full blur-3xl pointer-events-none" />

      <SectionHeading
        label="Nature's Finest Herbs"
        title="Premium Ayurvedic Ingredients"
        subtitle="Seven powerful herbs, each backed by centuries of Ayurvedic wisdom and modern science."
        light
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {ingredients.map((ingredient, i) => (
          <div
            key={ingredient.name}
            className="relative group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold-500/40 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          >
            {/* Glow on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-gold-500/5 to-transparent rounded-2xl transition-opacity" />

            {/* Top row */}
            <div className="flex items-start justify-between mb-3 relative z-10">
              <div className="w-10 h-10 bg-gold-500/10 border border-gold-500/20 group-hover:border-gold-500/40 rounded-xl flex items-center justify-center transition-colors">
                <DynamicIcon name={ingredient.icon} size={18} className="text-gold-400" />
              </div>
              <span className="text-forest-600 font-display text-2xl font-bold select-none">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Content */}
            <h3 className="font-display text-lg font-semibold text-white mb-1.5 relative z-10">
              {ingredient.name}
            </h3>
            <p className="text-green-300 text-xs leading-relaxed relative z-10">
              {ingredient.description}
            </p>
          </div>
        ))}

        {/* "Pure & Natural" card */}
        <div className="relative bg-gradient-to-br from-gold-500/20 to-gold-600/10 border border-gold-500/30 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 bg-gold-500/20 rounded-full flex items-center justify-center mb-3">
            <DynamicIcon name="Leaf" size={24} className="text-gold-400" />
          </div>
          <p className="text-gold-300 font-display text-xl font-semibold">100%</p>
          <p className="text-gold-400 font-semibold text-sm mt-0.5">Pure & Natural</p>
          <p className="text-green-300 text-xs mt-2">No artificial additives or fillers</p>
        </div>
      </div>
    </SectionWrapper>
  );
}
