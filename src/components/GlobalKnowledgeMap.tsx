import React, { useState } from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';

interface GlobalKnowledgeMapProps {
  onNavigate: (sectionId: string) => void;
}

interface KnowledgeNode {
  id: string;
  title: string;
  subtitle: string;
  sectionId: string;
  sectionLabel: string;
  x: number;
  y: number;
  connections: string[];
}

const KNOWLEDGE_NODES: KnowledgeNode[] = [
  {
    id: 'geography',
    title: 'Geography creates trade opportunities',
    subtitle: 'Volcanic spice soils, monsoon winds, and strategic straits like Malacca anchor exchange.',
    sectionId: 'spice-route',
    sectionLabel: 'Spice Route & Indonesia Maps',
    x: 170,
    y: 95,
    connections: ['prosperity', 'cultural'],
  },
  {
    id: 'prosperity',
    title: 'Trade creates economic prosperity',
    subtitle: 'Ports, comparative advantage, exports, and naval protection turn resources into wealth.',
    sectionId: 'international-trade',
    sectionLabel: 'International Trade & Maritime Kingdoms',
    x: 450,
    y: 75,
    connections: ['geography', 'cultural', 'industrial', 'policies'],
  },
  {
    id: 'cultural',
    title: 'Trade encourages cultural exchange',
    subtitle: 'Merchants carried ideas, religions, crafts, and languages along the Spice and Silk Roads.',
    sectionId: 'silk-road',
    sectionLabel: 'Silk Road & Maritime Kingdoms',
    x: 730,
    y: 95,
    connections: ['geography', 'prosperity'],
  },
  {
    id: 'industrial',
    title: 'Industrialization increases production',
    subtitle: 'Steam engines and mechanized factories created mass surpluses requiring global markets.',
    sectionId: 'industrial-revolution',
    sectionLabel: 'Industrial Revolution',
    x: 210,
    y: 235,
    connections: ['prosperity', 'policies', 'crises'],
  },
  {
    id: 'policies',
    title: 'International policies influence trade',
    subtitle: 'Tariffs, quotas, subsidies, exchange rates, and bureaucracy shape global competitiveness.',
    sectionId: 'trade-policies',
    sectionLabel: 'Trade Policies Lab',
    x: 450,
    y: 215,
    connections: ['prosperity', 'industrial', 'crises', 'digital'],
  },
  {
    id: 'crises',
    title: 'Economic crises affect societies',
    subtitle: 'Protectionist trade wars and the 1929 Great Depression triggered unemployment and conflict.',
    sectionId: 'great-depression',
    sectionLabel: 'Great Depression of 1929',
    x: 690,
    y: 235,
    connections: ['industrial', 'policies'],
  },
  {
    id: 'digital',
    title: 'Digital technology transforms modern commerce',
    subtitle: 'E-business, mobile & social commerce, and REP digital citizenship define 21st-century trade.',
    sectionId: 'digital-commerce',
    sectionLabel: 'Digital Commerce & Citizenship',
    x: 450,
    y: 345,
    connections: ['policies', 'prosperity'],
  },
];

export const GlobalKnowledgeMap: React.FC<GlobalKnowledgeMapProps> = ({
  onNavigate,
}) => {
  const [selectedNode, setSelectedNode] = useState<KnowledgeNode>(KNOWLEDGE_NODES[0]);

  return (
    <section
      id="knowledge-map"
      className="py-20 md:py-28 bg-[#071426] text-[#F8F5EE] border-t border-[#D6A84F]/20"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-3">
            13 · Curriculum Synthesis
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-4">
            Global Knowledge Map
          </h2>
          <p className="text-base text-[#F1E8D5]/80 leading-relaxed">
            Every historical era and economic principle in this museum connects into one
            living system. Select any concept node to see its links and jump directly
            to its exhibition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Constellation Graph */}
          <div className="lg:col-span-8 bg-[#102A43]/55 border border-[#D6A84F]/30 rounded p-4 overflow-x-auto">
            <svg viewBox="0 0 900 415" className="w-full min-w-[560px] h-auto">
              {/* Edges */}
              {KNOWLEDGE_NODES.map((node) =>
                node.connections.map((targetId) => {
                  const target = KNOWLEDGE_NODES.find((n) => n.id === targetId);
                  if (!target || node.id > target.id) return null;
                  const highlighted =
                    selectedNode.id === node.id || selectedNode.id === target.id;
                  return (
                    <line
                      key={`${node.id}-${target.id}`}
                      x1={node.x}
                      y1={node.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={highlighted ? '#D6A84F' : '#4D9A96'}
                      strokeOpacity={highlighted ? 0.9 : 0.25}
                      strokeWidth={highlighted ? 2.5 : 1.5}
                      strokeDasharray={highlighted ? undefined : '5 5'}
                    />
                  );
                })
              )}

              {/* Clickable Concept Nodes */}
              {KNOWLEDGE_NODES.map((node) => {
                const active = node.id === selectedNode.id;
                const linked = selectedNode.connections.includes(node.id);
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={node.x - 115}
                      y={node.y - 32}
                      width={230}
                      height={64}
                      rx={6}
                      fill={
                        active ? '#D6A84F' : linked ? '#193D5E' : '#071426'
                      }
                      stroke={
                        active ? '#F8F5EE' : linked ? '#D6A84F' : '#4D9A96'
                      }
                      strokeWidth={active ? 2.5 : 1.5}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fill={active ? '#071426' : '#F8F5EE'}
                      fontSize="11.5"
                      fontWeight={active ? '700' : '600'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {node.title.length > 34
                        ? `${node.title.slice(0, 32)}…`
                        : node.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Node Detail + Direct Navigation */}
          <div className="lg:col-span-4 bg-[#102A43]/75 border border-[#D6A84F]/30 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-3">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Selected Synthesis Node</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F5EE] mb-4">
                {selectedNode.title}
              </h3>

              <p className="text-sm text-[#F1E8D5]/85 leading-relaxed mb-6">
                {selectedNode.subtitle}
              </p>

              <div className="pt-4 border-t border-[#F1E8D5]/15 mb-6">
                <div className="text-xs uppercase tracking-wider text-[#4D9A96] font-semibold mb-2">
                  Connected Concepts
                </div>
                <div className="space-y-1.5">
                  {selectedNode.connections.map((connId) => {
                    const target = KNOWLEDGE_NODES.find((n) => n.id === connId);
                    if (!target) return null;
                    return (
                      <button
                        key={connId}
                        type="button"
                        onClick={() => setSelectedNode(target)}
                        className="block w-full text-left text-xs text-[#F1E8D5]/80 hover:text-[#D6A84F] py-1 cursor-pointer"
                      >
                        → {target.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(selectedNode.sectionId)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#071426] bg-[#D6A84F] hover:bg-[#E2BA6A] rounded transition-colors cursor-pointer"
            >
              <span>Open {selectedNode.sectionLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Complete 7-Node Quick Index */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {KNOWLEDGE_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => onNavigate(node.sectionId)}
              className="text-left p-4 bg-[#102A43]/45 hover:bg-[#102A43] border border-[#D6A84F]/20 hover:border-[#D6A84F] rounded transition-colors cursor-pointer flex items-start justify-between gap-2"
            >
              <div>
                <div className="text-xs text-[#D6A84F] font-medium mb-1">
                  {node.sectionLabel}
                </div>
                <div className="text-sm font-semibold text-[#F8F5EE] leading-snug">
                  {node.title}
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#D6A84F] shrink-0 mt-0.5" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
