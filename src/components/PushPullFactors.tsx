import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Coffee, Globe, TrendingUp } from 'lucide-react';

export const PushPullFactors: React.FC = () => {
  const [surplusLevel, setSurplusLevel] = useState(75);
  const [globalDemand, setGlobalDemand] = useState(80);

  const exportOpportunity = Math.round((surplusLevel + globalDemand) / 2);

  return (
    <section
      id="push-pull"
      className="py-20 md:py-28 bg-[#102A43] text-[#F8F5EE] border-t border-[#D6A84F]/20"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-3">
            06 · Why Export Happens
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-4">
            Push & Pull Factors in Global Trade
          </h2>
          <p className="text-base text-[#F1E8D5]/80 leading-relaxed">
            International trade emerges when internal supply pressures meet external
            global demand. Adjust both drivers below to see how Indonesian coffee growers
            connect with international consumers.
          </p>
        </div>

        {/* Interactive Two-Sided Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: PUSH FACTORS */}
          <div className="lg:col-span-4 bg-[#071426] border border-[#D6A84F]/35 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-2">
                Left · Internal Push Factors
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE] mb-4">
                Domestic Production Surplus
              </h3>

              <ul className="space-y-3 text-sm text-[#F1E8D5]/85 mb-6">
                <li className="p-3 bg-[#102A43]/70 rounded border border-[#D6A84F]/15">
                  <strong className="text-[#F8F5EE] block mb-0.5">
                    1. Domestic Production Surplus
                  </strong>
                  Highland regions such as Aceh, Sumatra, Java, and Toraja harvest more
                  specialty coffee than the local market consumes.
                </li>
                <li className="p-3 bg-[#102A43]/70 rounded border border-[#D6A84F]/15">
                  <strong className="text-[#F8F5EE] block mb-0.5">
                    2. Desire for Increased Income & Profit
                  </strong>
                  Growers and roasters seek higher international margins to reinvest in
                  better processing and farming livelihoods.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="surplus-slider" className="text-[#F1E8D5]/80">
                  Domestic Coffee Surplus
                </label>
                <span className="font-mono tabular-nums text-[#D6A84F] font-semibold">
                  {surplusLevel}%
                </span>
              </div>
              <input
                id="surplus-slider"
                type="range"
                min={20}
                max={100}
                value={surplusLevel}
                onChange={(e) => setSurplusLevel(Number(e.target.value))}
                className="w-full accent-[#D6A84F] cursor-pointer"
              />
            </div>
          </div>

          {/* CENTER: ANIMATED CONNECTION */}
          <div className="lg:col-span-4 bg-[#071426]/70 border border-[#F1E8D5]/15 rounded p-6 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-full bg-[#D6A84F]/15 border border-[#D6A84F] flex items-center justify-center mb-4">
              <Coffee className="w-6 h-6 text-[#D6A84F]" aria-hidden="true" />
            </div>

            <div className="text-xs uppercase tracking-widest text-[#4D9A96] font-semibold mb-1">
              Export Opportunity Index
            </div>
            <div className="font-serif text-4xl font-semibold text-[#F8F5EE] tabular-nums mb-4">
              {exportOpportunity}%
            </div>

            {/* Animated Coffee & Revenue Flow Track */}
            <div className="w-full space-y-3 mb-5">
              <div className="relative h-8 bg-[#102A43] rounded border border-[#D6A84F]/30 flex items-center px-3 overflow-hidden">
                <span className="text-[11px] text-[#F1E8D5]/80 z-10 flex items-center gap-1.5">
                  <span>Coffee Beans Exported</span>
                  <ArrowRight className="w-3 h-3 text-[#D6A84F]" />
                </span>
                <motion.div
                  className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-[#D6A84F]/35 to-transparent"
                  animate={{ left: ['-20%', '100%'] }}
                  transition={{
                    duration: Math.max(1.2, 3.2 - exportOpportunity / 50),
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </div>

              <div className="relative h-8 bg-[#102A43] rounded border border-[#4D9A96]/30 flex items-center justify-end px-3 overflow-hidden">
                <span className="text-[11px] text-[#F1E8D5]/80 z-10">
                  ← Foreign Revenue & Profit
                </span>
                <motion.div
                  className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-[#4D9A96]/35 to-transparent"
                  animate={{ left: ['100%', '-20%'] }}
                  transition={{
                    duration: Math.max(1.2, 3.2 - exportOpportunity / 50),
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </div>
            </div>

            <p className="text-xs text-[#F1E8D5]/75 leading-relaxed">
              {exportOpportunity >= 70
                ? 'Strong alignment: domestic coffee surpluses meet vibrant international café demand, creating a high-value export channel.'
                : 'Moderate alignment: lower surplus or softer foreign demand narrows export volume.'}
            </p>
          </div>

          {/* RIGHT: PULL FACTORS */}
          <div className="lg:col-span-4 bg-[#071426] border border-[#4D9A96]/35 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#4D9A96] font-semibold mb-2">
                Right · External Pull Factors
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE] mb-4">
                International Consumer Demand
              </h3>

              <ul className="space-y-3 text-sm text-[#F1E8D5]/85 mb-6">
                <li className="p-3 bg-[#102A43]/70 rounded border border-[#4D9A96]/15">
                  <strong className="text-[#F8F5EE] flex items-center gap-1.5 mb-0.5">
                    <Globe className="w-3.5 h-3.5 text-[#4D9A96]" aria-hidden="true" />
                    <span>1. Foreign Demand for Unique Flavors</span>
                  </strong>
                  Global specialty roasters prize single-origin Indonesian Arabica and
                  earthy Sumatra flavor profiles.
                </li>
                <li className="p-3 bg-[#102A43]/70 rounded border border-[#4D9A96]/15">
                  <strong className="text-[#F8F5EE] flex items-center gap-1.5 mb-0.5">
                    <TrendingUp className="w-3.5 h-3.5 text-[#4D9A96]" aria-hidden="true" />
                    <span>2. Global Consumption Trends</span>
                  </strong>
                  Expanding café culture in Europe, East Asia, and North America sustains
                  year-round demand for quality beans.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="demand-slider" className="text-[#F1E8D5]/80">
                  Foreign Flavor & Café Demand
                </label>
                <span className="font-mono tabular-nums text-[#4D9A96] font-semibold">
                  {globalDemand}%
                </span>
              </div>
              <input
                id="demand-slider"
                type="range"
                min={20}
                max={100}
                value={globalDemand}
                onChange={(e) => setGlobalDemand(Number(e.target.value))}
                className="w-full accent-[#4D9A96] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
