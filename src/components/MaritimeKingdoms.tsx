import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Anchor, Compass, ShieldAlert, ShieldCheck, Wind } from 'lucide-react';
import { MARITIME_FACTORS, MUSEUM_ASSETS } from '../data/tradeData';
import { MuseumImage } from './MuseumImage';

const CULTURAL_ECONOMIC_EFFECTS = [
  {
    title: 'Increased Income',
    detail: 'Port duties, anchorage fees, and spice sales enriched coastal kingdoms and merchant guilds.',
  },
  {
    title: 'Growth of Port Cities',
    detail: 'Harbors grew into cosmopolitan urban centers with warehouses, shipyards, and market quarters.',
  },
  {
    title: 'Expanded Trade Networks',
    detail: 'Local producers connected directly to Indian, Arab, Persian, and Chinese commercial circuits.',
  },
  {
    title: 'Cultural Exchange',
    detail: 'Languages, culinary traditions, shipbuilding techniques, and architecture blended across port societies.',
  },
  {
    title: 'Spread of Religions & Knowledge',
    detail: 'Scholars, monks, and merchants carried Hindu-Buddhist and Islamic traditions, astronomy, and literacy.',
  },
];

export const MaritimeKingdoms: React.FC = () => {
  const [selectedFactor, setSelectedFactor] = useState(MARITIME_FACTORS[0]);
  const [secureWaters, setSecureWaters] = useState(true);

  return (
    <section
      id="maritime-kingdoms"
      className="py-20 md:py-28 bg-[#071426] text-[#F8F5EE] border-t border-[#D6A84F]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        {/* Header + Historical Painting */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-3">
              04 · Nusantara Sea Power
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-5">
              Sriwijaya & Majapahit: Masters of the Sea Lanes
            </h2>
            <p className="text-base text-[#F1E8D5]/80 leading-relaxed mb-6">
              Located directly between the Indian and Pacific Oceans, Nusantara’s
              maritime kingdoms prospered by guarding the Strait of Malacca, maintaining
              well-supplied ports, and harnessing seasonal monsoon winds.
            </p>
            <div className="flex flex-wrap gap-6 text-xs text-[#F1E8D5]/75 border-t border-[#D6A84F]/20 pt-4">
              <div>
                <span className="block text-[#D6A84F] font-semibold text-sm">Sriwijaya</span>
                <span>Centered in Sumatra · Strait of Malacca gateway</span>
              </div>
              <div>
                <span className="block text-[#D6A84F] font-semibold text-sm">Majapahit</span>
                <span>Centered in East Java · Archipelago maritime network</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="rounded overflow-hidden border border-[#D6A84F]/30 bg-[#102A43]">
              <MuseumImage
                src={MUSEUM_ASSETS.maritimeShip}
                alt="Historical painting of an ancient Indonesian sailing ship crossing the Strait of Malacca"
                caption="Nusantara Merchant Vessel · Strait of Malacca"
                className="w-full h-64 sm:h-72 object-cover"
              />
              <figcaption className="px-4 py-2.5 text-xs font-serif italic text-[#F1E8D5]/75 border-t border-[#D6A84F]/15">
                Fig. 1 — Nusantara outrigger merchant vessel navigating the calm waters of the Strait of Malacca.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Interactive Cause-and-Effect Diagram */}
        <div className="bg-[#102A43]/60 border border-[#D6A84F]/25 rounded p-6 md:p-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#F1E8D5]/10">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE]">
                Interactive Cause-and-Effect Diagram: Sources of Maritime Power
              </h3>
              <p className="text-sm text-[#F1E8D5]/70 mt-1">
                Click any strategic factor below to inspect how geography and governance produced maritime authority.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-[#4D9A96]">
              <Wind className="w-4 h-4" aria-hidden="true" />
              <span>Monsoon-driven seasonal navigation</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Causal Nodes */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MARITIME_FACTORS.map((factor, idx) => {
                const active = factor.id === selectedFactor.id;
                return (
                  <button
                    key={factor.id}
                    type="button"
                    onClick={() => setSelectedFactor(factor)}
                    className={`text-left p-4 rounded border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D6A84F] text-[#071426] border-[#D6A84F]'
                        : 'bg-[#071426]/80 text-[#F8F5EE] border-[#D6A84F]/20 hover:border-[#D6A84F]/60'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-mono tabular-nums mb-1 ${
                        active ? 'text-[#071426]/80 font-semibold' : 'text-[#D6A84F]'
                      }`}
                    >
                      FACTOR 0{idx + 1}
                    </div>
                    <div className="font-serif text-base font-semibold">
                      {factor.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Effect Detail Box */}
            <div className="lg:col-span-5 bg-[#071426] border border-[#D6A84F]/35 rounded p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-2">
                  Selected Strategic Factor
                </div>
                <h4 className="font-serif text-2xl font-semibold text-[#F8F5EE] mb-3">
                  {selectedFactor.title}
                </h4>
                <p className="text-sm text-[#F1E8D5]/85 leading-relaxed mb-4">
                  {selectedFactor.summary}
                </p>

                <div className="space-y-3 pt-3 border-t border-[#F1E8D5]/10 text-sm">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#4D9A96] font-semibold block mb-0.5">
                      Historical Context
                    </span>
                    <p className="text-[#F1E8D5]/80">{selectedFactor.kingdomExample}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold block mb-0.5">
                      Resulting Maritime Power
                    </span>
                    <p className="text-[#F8F5EE]">{selectedFactor.causalEffect}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Maritime Security Interactive Simulation + Cultural/Economic Effects */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Maritime Security Simulation */}
          <div className="lg:col-span-6 bg-[#102A43]/60 border border-[#D6A84F]/25 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="font-serif text-xl font-semibold text-[#F8F5EE] flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#D6A84F]" aria-hidden="true" />
                  <span>Why Maritime Security Matters</span>
                </h3>
                <div className="flex items-center gap-1 p-1 bg-[#071426] rounded border border-[#D6A84F]/25">
                  <button
                    type="button"
                    onClick={() => setSecureWaters(true)}
                    className={`px-3 py-1 text-xs font-medium rounded cursor-pointer transition-colors ${
                      secureWaters
                        ? 'bg-[#4D9A96] text-[#071426] font-semibold'
                        : 'text-[#F1E8D5]/70'
                    }`}
                  >
                    Patrolled & Safe
                  </button>
                  <button
                    type="button"
                    onClick={() => setSecureWaters(false)}
                    className={`px-3 py-1 text-xs font-medium rounded cursor-pointer transition-colors ${
                      !secureWaters
                        ? 'bg-[#B65A4A] text-[#F8F5EE] font-semibold'
                        : 'text-[#F1E8D5]/70'
                    }`}
                  >
                    Piracy Risk
                  </button>
                </div>
              </div>

              {/* SVG Strait Security Diagram */}
              <div className="bg-[#071426] rounded border border-[#D6A84F]/20 p-4 mb-4">
                <svg viewBox="0 0 420 170" className="w-full h-40">
                  {/* Sumatra & Malay Peninsula */}
                  <path d="M0 15 Q120 38 220 75 Q300 95 420 55 L420 0 L0 0 Z" fill="#183654" />
                  <path d="M0 120 Q110 92 210 130 Q300 155 420 135 L420 170 L0 170 Z" fill="#183654" />

                  {/* Safe Kingdom Port */}
                  <circle cx="215" cy="108" r="8" fill="#D6A84F" />
                  <text x="215" y="128" textAnchor="middle" fill="#F8F5EE" fontSize="10">
                    Kingdom Entrepôt Port
                  </text>

                  {/* Alternative Distant Harbor */}
                  <circle cx="365" cy="148" r="6" fill="#4D9A96" />
                  <text x="355" y="164" textAnchor="middle" fill="#F1E8D5" fontSize="9">
                    Rival Safe Port
                  </text>

                  {secureWaters ? (
                    <>
                      <path
                        d="M25 90 Q120 82 215 108 Q305 110 395 95"
                        fill="none"
                        stroke="#4D9A96"
                        strokeWidth="2.5"
                        strokeDasharray="6 4"
                      />
                      <motion.circle
                        cx="120"
                        cy="88"
                        r="6"
                        fill="#D6A84F"
                        animate={{ cx: [40, 215, 385] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                      />
                      <text x="210" y="34" textAnchor="middle" fill="#4D9A96" fontSize="11" fontWeight="600">
                        NAVAL PATROL ACTIVE · MERCHANTS DOCK & PAY PORT FEES
                      </text>
                    </>
                  ) : (
                    <>
                      <path
                        d="M25 90 Q110 140 220 154 Q300 162 365 148"
                        fill="none"
                        stroke="#B65A4A"
                        strokeWidth="2.5"
                        strokeDasharray="5 5"
                      />
                      <circle cx="210" cy="96" r="16" fill="#B65A4A" fillOpacity="0.25" stroke="#B65A4A" />
                      <text x="210" y="34" textAnchor="middle" fill="#B65A4A" fontSize="11" fontWeight="600">
                        PIRACY IN STRAIT · SHIPS REROUTE TO SAFER PORTS
                      </text>
                    </>
                  )}
                </svg>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-[#F1E8D5]/85">
              {secureWaters ? (
                <ShieldCheck className="w-5 h-5 text-[#4D9A96] shrink-0 mt-0.5" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-[#B65A4A] shrink-0 mt-0.5" />
              )}
              <p className="leading-relaxed">
                {secureWaters
                  ? 'Strong naval protection assured foreign captains that their spice, silk, and silver cargoes were safe. Predictable safety attracted continuous international trade and port taxes.'
                  : 'If piracy and insecurity increase along sea lanes, merchants quickly divert their ships to safer alternative ports—causing trade revenue and political influence to decline.'}
              </p>
            </div>
          </div>

          {/* Economic & Cultural Effects */}
          <div className="lg:col-span-6 bg-[#102A43]/60 border border-[#D6A84F]/25 rounded p-6">
            <h3 className="font-serif text-xl font-semibold text-[#F8F5EE] flex items-center gap-2 mb-5">
              <Anchor className="w-5 h-5 text-[#D6A84F]" aria-hidden="true" />
              <span>Economic & Cultural Effects of the Spice Route</span>
            </h3>
            <div className="space-y-3.5">
              {CULTURAL_ECONOMIC_EFFECTS.map((effect, idx) => (
                <div
                  key={effect.title}
                  className="pb-3 border-b border-[#F1E8D5]/10 last:border-b-0 last:pb-0 flex gap-4"
                >
                  <span className="font-mono text-xs text-[#D6A84F] pt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="font-serif text-base font-semibold text-[#F8F5EE]">
                      {effect.title}
                    </h4>
                    <p className="text-sm text-[#F1E8D5]/75 mt-0.5 leading-relaxed">
                      {effect.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
