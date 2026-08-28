import React from 'react';
import { Flame, Sparkles, HeartHandshake, Award, Leaf, ShieldCheck, Package } from 'lucide-react';

export const CraftsmanshipShowcase: React.FC = () => {
  const steps = [
    {
      icon: Leaf,
      title: '100% Natural Soy Wax',
      desc: 'Formulated with renewable, biodegradable soy wax. Burns slower and cleaner with zero toxic petroleum soot, keeping your indoor air pristine.',
      tag: 'Zero Paraffin',
    },
    {
      icon: Sparkles,
      title: 'IFRA-Certified Essences',
      desc: 'Infused with phthalate-free, non-toxic essential oils and fine fragrance compounds. Safe for families, pets, and sensitive environments.',
      tag: 'Clean Fragrance',
    },
    {
      icon: Package,
      title: 'All-In-One DIY Candle Kits',
      desc: 'Complete starter sets including soy wax flakes, candle jars, cotton wicks, fragrance bottles, thermometer, and step-by-step masterclass guide.',
      tag: 'Craft at Home',
    },
  ];

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] rounded-3xl my-8 border border-[#EAE3D9] shadow-2xs">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFE9DF]/80 border border-[#C5A059]/40 text-[#231F1C] text-[10px] font-bold uppercase tracking-[0.2em] mb-2.5 font-sans">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>The Unique Aroma Promise</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#231F1C]">
          Handcrafted With Mindful Intention
        </h2>
        <p className="font-sans text-sm sm:text-base text-[#5C5248] mt-2.5 leading-relaxed font-light">
          Small-batch production ensuring every candle, diffuser, and DIY kit meets the highest standards of safety and aromatic longevity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              className="bg-white border border-[#EAE3D9] rounded-2xl p-7 text-left relative overflow-hidden shadow-2xs hover:shadow-xl hover:border-[#C5A059]/60 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform text-[#C5A059]">
                <Icon className="w-6 h-6" />
              </div>

              <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-[#C5A059] bg-[#FAF8F5] px-2.5 py-1 rounded-lg border border-[#EAE3D9]">
                {step.tag}
              </span>

              <h3 className="font-serif text-lg font-normal text-[#231F1C] mt-4 mb-2">
                {step.title}
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[#5C5248] leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
