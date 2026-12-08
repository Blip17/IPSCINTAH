import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cog, Factory, Flame, Globe2 } from 'lucide-react';
import { INDUSTRIAL_NODES, MUSEUM_ASSETS } from '../data/tradeData';
import { MuseumImage } from './MuseumImage';

const TRANSFORMATION_STAGES = [
  {
    step: '01',
    title: 'Traditional Hand Production',
    detail: 'Artisans spun thread and wove cloth in small workshops or homes using human and water power.',
  },
  {
    step: '02',
    title: 'Steam Engine',
    detail: 'James Watt’s improved steam engine converted coal heat into reliable mechanical energy.',
  },
  {
    step: '03',
    title: 'Mechanized Factories',
    detail: 'Powered spinning frames and looms concentrated production inside dedicated industrial mills.',
  },
  {
    step: '04',
    title: 'Mass Production',
    detail: 'Output multiplied rapidly, lowering per-unit costs and creating vast surpluses.',
  },
  {
    step: '05',
    title: 'International Expansion',
    detail: 'Factories required overseas raw materials and new global markets to sell finished goods.',
  },
];

const BRITAIN_REASONS = [
  'Abundant coal and iron deposits located near navigable waterways',
  'Political stability and property laws supporting long-term investment',
  'Accumulated commercial capital from colonial and maritime trade',
  'Active scientific societies and practical engineering knowledge',
  'James Watt’s steam engine unlocking continuous mechanical power',
];

export const IndustrialRevolution: React.FC = () => {
  const [activeStage, setActiveStage] = useState(1);
  const [selectedNode, setSelectedNode] = useState(INDUSTRIAL_NODES[2]); // Steam Engine default

  return (
    <section
      id="industrial-revolution"
      className="py-20 md:py-28 bg-[#071426] text-[#F8F5EE] border-t border-[#D6A84F]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        {/* Header + Archival Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-3">
              08 · 18th-Century Britain
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-5">
              The Industrial Revolution & Global Expansion
            </h2>
            <p className="text-base text-[#F1E8D5]/80 leading-relaxed mb-6">
              Beginning in 18th-century Britain, mechanized steam power transformed
              local workshops into mass-producing factories—reshaping global trade
              around raw materials and overseas markets.
            </p>

            <div className="bg-[#102A43]/70 border border-[#D6A84F]/25 rounded p-5">
              <h3 className="font-serif text-lg font-semibold text-[#D6A84F] mb-2.5">
                Why It Began in Britain
              </h3>
              <ul className="space-y-1.5 text-sm text-[#F1E8D5]/85">
                {BRITAIN_REASONS.map((reason) => (
                  <li key={reason}>· {reason}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="rounded overflow-hidden border border-[#D6A84F]/30 bg-[#102A43]">
              <MuseumImage
                src={MUSEUM_ASSETS.industrialMill}
                alt="Archival illustration of an 18th-century British steam-powered mill and coal carts"
                caption="18th-Century British Steam-Powered Mill"
                className="w-full h-64 sm:h-72 object-cover"
              />
              <figcaption className="px-4 py-2.5 text-xs font-serif italic text-[#F1E8D5]/75 border-t border-[#D6A84F]/15">
                Fig. 2 — Coal-fired steam beam engine driving a mechanized British textile mill.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Visual Transformation Timeline */}
        <div className="mb-14">
          <div className="text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-4">
            Transformation Sequence · Click Any Stage
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {TRANSFORMATION_STAGES.map((stage, idx) => {
              const active = activeStage === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`text-left p-4 rounded border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D6A84F] text-[#071426] border-[#D6A84F]'
                      : 'bg-[#102A43]/60 text-[#F8F5EE] border-[#D6A84F]/20 hover:border-[#D6A84F]'
                  }`}
                >
                  <div
                    className={`font-mono text-xs tabular-nums mb-1 ${
                      active ? 'text-[#071426]/80 font-semibold' : 'text-[#D6A84F]'
                    }`}
                  >
                    STAGE {stage.step}
                  </div>
                  <div className="font-serif text-base font-semibold mb-1.5">
                    {stage.title}
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      active ? 'text-[#071426]/85' : 'text-[#F1E8D5]/70'
                    }`}
                  >
                    {stage.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Factory Diagram */}
        <div className="bg-[#102A43]/60 border border-[#D6A84F]/25 rounded p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#F1E8D5]/10">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE] flex items-center gap-2">
                <Factory className="w-5 h-5 text-[#D6A84F]" aria-hidden="true" />
                <span>Interactive Industrial Factory System</span>
              </h3>
              <p className="text-sm text-[#F1E8D5]/75 mt-1">
                Click any component inside the diagram to see how fuel, machinery, raw materials, and global trade connected.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* SVG Interactive Factory Diagram */}
            <div className="lg:col-span-7 bg-[#071426] rounded border border-[#D6A84F]/25 p-4 overflow-x-auto">
              <svg viewBox="0 0 840 380" className="w-full min-w-[540px] h-auto">
                {/* Connecting Flow Lines */}
                <path
                  d="M110 265 L245 265 L390 165 L560 165 L730 165"
                  fill="none"
                  stroke="#D6A84F"
                  strokeWidth="2.5"
                  strokeDasharray="6 5"
                />
                <path
                  d="M390 315 L560 195"
                  fill="none"
                  stroke="#4D9A96"
                  strokeWidth="2.5"
                  strokeDasharray="5 5"
                />

                {/* Animated energy/goods pulse */}
                <motion.circle
                  r="6"
                  fill="#D6A84F"
                  animate={{
                    cx: [110, 245, 390, 560, 730],
                    cy: [265, 265, 165, 165, 165],
                  }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                />

                {/* Animated rotating gear inside steam engine */}
                <g transform="translate(390, 165)">
                  <motion.g
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r="42"
                      fill="none"
                      stroke="#D6A84F"
                      strokeOpacity="0.3"
                      strokeWidth="2"
                      strokeDasharray="8 6"
                    />
                  </motion.g>
                </g>

                {/* Interactive Nodes */}
                {INDUSTRIAL_NODES.map((node) => {
                  const active = node.id === selectedNode.id;
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={node.x - 66}
                        y={node.y - 32}
                        width={132}
                        height={64}
                        rx={6}
                        fill={active ? '#D6A84F' : '#102A43'}
                        stroke={active ? '#F8F5EE' : '#D6A84F'}
                        strokeWidth={active ? 2.5 : 1.5}
                      />
                      <text
                        x={node.x}
                        y={node.y - 4}
                        textAnchor="middle"
                        fill={active ? '#071426' : '#F8F5EE'}
                        fontSize="13"
                        fontWeight="700"
                        fontFamily="Playfair Display, serif"
                      >
                        {node.label}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + 15}
                        textAnchor="middle"
                        fill={active ? '#071426' : '#D6A84F'}
                        fontSize="9.5"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {node.category.split('(')[0].trim()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected Node Explanation */}
            <div className="lg:col-span-5 bg-[#071426] border border-[#D6A84F]/30 rounded p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-2">
                  {selectedNode.id === 'coal' ? (
                    <Flame className="w-4 h-4" />
                  ) : selectedNode.id === 'international-markets' ? (
                    <Globe2 className="w-4 h-4" />
                  ) : (
                    <Cog className="w-4 h-4" />
                  )}
                  <span>{selectedNode.category}</span>
                </div>

                <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F5EE] mb-4">
                  {selectedNode.label}
                </h4>

                <div className="space-y-4 text-sm">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-1">
                      Role in Industrialization
                    </div>
                    <p className="text-[#F1E8D5]/85 leading-relaxed">
                      {selectedNode.explanation}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F1E8D5]/10">
                    <div className="text-xs uppercase tracking-wider text-[#4D9A96] font-semibold mb-1">
                      Impact on Global Trade
                    </div>
                    <p className="text-[#F1E8D5]/85 leading-relaxed">
                      {selectedNode.tradeImpact}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F1E8D5]/10 flex flex-wrap gap-1.5">
                {INDUSTRIAL_NODES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedNode(n)}
                    className={`px-2.5 py-1 text-xs rounded border cursor-pointer transition-colors ${
                      n.id === selectedNode.id
                        ? 'bg-[#D6A84F] text-[#071426] border-[#D6A84F] font-semibold'
                        : 'bg-[#102A43] text-[#F1E8D5]/80 border-[#D6A84F]/20 hover:border-[#D6A84F]'
                    }`}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
