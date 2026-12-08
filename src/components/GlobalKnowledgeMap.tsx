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
    title: 'Geografi buka peluang niaga',
    subtitle: 'Tanah rempah vulkanik, angin muson, serta selat strategis seperti Malaka menjadi fondasi perdagangan.',
    sectionId: 'spice-route',
    sectionLabel: 'Jalur Rempah & Peta Indonesia',
    x: 170,
    y: 95,
    connections: ['prosperity', 'cultural'],
  },
  {
    id: 'prosperity',
    title: 'Niaga wujudkan kemakmuran',
    subtitle: 'Pelabuhan, keunggulan komparatif, ekspor, dan perlindungan laut mengubah sumber daya menjadi kesejahteraan.',
    sectionId: 'international-trade',
    sectionLabel: 'Perdagangan & Kerajaan Maritim',
    x: 450,
    y: 75,
    connections: ['geography', 'cultural', 'industrial', 'policies'],
  },
  {
    id: 'cultural',
    title: 'Niaga dorong tukar budaya',
    subtitle: 'Pedagang membawa gagasan, agama, kerajinan, dan bahasa di sepanjang Jalur Rempah dan Jalur Sutra.',
    sectionId: 'silk-road',
    sectionLabel: 'Jalur Sutra & Kerajaan Maritim',
    x: 730,
    y: 95,
    connections: ['geography', 'prosperity'],
  },
  {
    id: 'industrial',
    title: 'Industrialisasi lipatkan hasil',
    subtitle: 'Mesin uap dan pabrik mekanis menghasilkan surplus massal yang menuntut pasar global.',
    sectionId: 'industrial-revolution',
    sectionLabel: 'Revolusi Industri',
    x: 210,
    y: 235,
    connections: ['prosperity', 'policies', 'crises'],
  },
  {
    id: 'policies',
    title: 'Kebijakan atur perdagangan',
    subtitle: 'Tarif, kuota, subsidi, nilai tukar, dan birokrasi membentuk daya saing suatu negara.',
    sectionId: 'trade-policies',
    sectionLabel: 'Lab Kebijakan Perdagangan',
    x: 450,
    y: 215,
    connections: ['prosperity', 'industrial', 'crises', 'digital'],
  },
  {
    id: 'crises',
    title: 'Krisis ekonomi guncang dunia',
    subtitle: 'Perang dagang proteksionis dan Depresi Besar 1929 memicu pengangguran dan ketegangan konflik.',
    sectionId: 'great-depression',
    sectionLabel: 'Depresi Besar 1929',
    x: 690,
    y: 235,
    connections: ['industrial', 'policies'],
  },
  {
    id: 'digital',
    title: 'Teknologi ubah niaga modern',
    subtitle: 'E-business, mobile & social commerce, serta prinsip REP mendefinisikan perdagangan abad ke-21.',
    sectionId: 'digital-commerce',
    sectionLabel: 'Perdagangan & Etika Digital',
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
            13 · Sintesis Materi Kurikulum
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-4">
            Peta Pengetahuan Global
          </h2>
          <p className="text-base text-[#F1E8D5]/80 leading-relaxed">
            Setiap era sejarah dan prinsip ekonomi dalam museum ini saling terhubung
            membentuk satu sistem yang hidup. Pilih simpul konsep untuk melihat
            kaitannya lalu melompat langsung ke ruang pamerannya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Grafik Konstelasi Interaktif */}
          <div className="lg:col-span-8 bg-[#102A43]/55 border border-[#D6A84F]/30 rounded p-4 overflow-x-auto">
            <svg viewBox="0 0 900 415" className="w-full min-w-[560px] h-auto">
              {/* Garis Koneksi */}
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

              {/* Simpul Konsep yang Dapat Diklik */}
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
                      fontSize="12"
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

          {/* Detail Simpul Terpilih + Navigasi Langsung */}
          <div className="lg:col-span-4 bg-[#102A43]/75 border border-[#D6A84F]/30 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-3">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Simpul Sintesis Terpilih</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F5EE] mb-4">
                {selectedNode.title}
              </h3>

              <p className="text-sm text-[#F1E8D5]/85 leading-relaxed mb-6">
                {selectedNode.subtitle}
              </p>

              <div className="pt-4 border-t border-[#F1E8D5]/15 mb-6">
                <div className="text-xs uppercase tracking-wider text-[#4D9A96] font-semibold mb-2">
                  Konsep Terkait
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
              <span>Buka {selectedNode.sectionLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Indeks Cepat 7 Simpul */}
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
