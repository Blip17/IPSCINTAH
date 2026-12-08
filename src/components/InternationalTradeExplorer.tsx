import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { ArrowLeftRight, Briefcase, Coins, Package, Scale } from 'lucide-react';

type ExchangeMode = 'export-goods' | 'import-goods' | 'services' | 'capital';

const EXCHANGE_SCENARIOS: Record<
  ExchangeMode,
  {
    label: string;
    title: string;
    flowLabel: string;
    returnLabel: string;
    explanation: string;
    benefit: string;
  }
> = {
  'export-goods': {
    label: 'Export (Goods)',
    title: 'Nusantaria Exports Coffee & Spices → Valoria',
    flowLabel: 'Physical Goods (Coffee Beans & Spices)',
    returnLabel: 'Foreign Currency Earnings (Export Revenue)',
    explanation:
      'An export occurs when domestic producers sell goods across national borders to buyers in another country.',
    benefit:
      'Generates foreign exchange income, expands production scale, and supports jobs in farming and shipping.',
  },
  'import-goods': {
    label: 'Import (Goods)',
    title: 'Nusantaria Imports Precision Machinery ← Valoria',
    flowLabel: 'Industrial Machinery & Medical Equipment',
    returnLabel: 'Import Payment to Foreign Suppliers',
    explanation:
      'An import occurs when domestic buyers purchase goods produced abroad that are unavailable or costlier locally.',
    benefit:
      'Gives local factories access to advanced tools and gives consumers wider product choices.',
  },
  services: {
    label: 'Services',
    title: 'Cross-Border Services (Tourism, Shipping & Software)',
    flowLabel: 'Digital Design, Ocean Freight & Tourism',
    returnLabel: 'Service Fees & Licensing Payments',
    explanation:
      'International trade is not only physical crates—countries also export and import intangible services such as logistics, engineering, tourism, and software.',
    benefit:
      'Creates skilled service employment without needing heavy raw-material extraction.',
  },
  capital: {
    label: 'Capital',
    title: 'Cross-Border Capital & Investment Flows',
    flowLabel: 'Factory Investment, Equipment Funding & Credit',
    returnLabel: 'Returns, Dividends & Shared Growth',
    explanation:
      'Capital flows move financial resources across borders to build ports, factories, renewable energy plants, or startups.',
    benefit:
      'Helps growing economies finance infrastructure and technology faster than domestic savings alone allow.',
  },
};

const COMP_ADV_DATA = {
  before: [
    { product: 'Coffee (Tons)', Nusantaria: 40, Valoria: 20 },
    { product: 'Machinery (Units)', Nusantaria: 10, Valoria: 40 },
  ],
  after: [
    { product: 'Coffee (Tons)', Nusantaria: 80, Valoria: 0 },
    { product: 'Machinery (Units)', Nusantaria: 0, Valoria: 80 },
  ],
};

export const InternationalTradeExplorer: React.FC = () => {
  const [mode, setMode] = useState<ExchangeMode>('export-goods');
  const [specialized, setSpecialized] = useState(true);

  const active = EXCHANGE_SCENARIOS[mode];
  const chartData = specialized ? COMP_ADV_DATA.after : COMP_ADV_DATA.before;

  return (
    <section
      id="international-trade"
      className="py-20 md:py-28 bg-[#F8F5EE] text-[#071426] border-t border-[#071426]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs tracking-widest uppercase text-[#B65A4A] font-semibold mb-3">
            05 · Foundations of Global Exchange
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#071426] leading-tight mb-4">
            International Trade Explorer
          </h2>
          <p className="text-base text-[#071426]/75 leading-relaxed">
            Explore how exports, imports, goods, services, capital, and comparative
            advantage allow two trading partners to produce more together than each could
            produce alone.
          </p>
        </div>

        {/* Core Concept Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            {
              icon: Package,
              title: 'Goods',
              desc: 'Tangible items shipped across borders—spices, coffee, textiles, and machinery.',
            },
            {
              icon: Briefcase,
              title: 'Services',
              desc: 'Intangible economic activities—maritime shipping, tourism, banking, and software.',
            },
            {
              icon: Coins,
              title: 'Capital',
              desc: 'Cross-border financial investments building factories, ports, and technology.',
            },
            {
              icon: Scale,
              title: 'Comparative Advantage',
              desc: 'Producing what has the lowest opportunity cost relative to trading partners.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-5 bg-[#F1E8D5] border border-[#071426]/15 rounded"
            >
              <item.icon className="w-5 h-5 text-[#B65A4A] mb-3" aria-hidden="true" />
              <h3 className="font-serif text-lg font-semibold text-[#071426] mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-[#071426]/75 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Two-Country Trade Flow Visualizer */}
        <div className="bg-[#071426] text-[#F8F5EE] rounded border border-[#D6A84F]/30 p-6 md:p-8 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#D6A84F]/20">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE]">
                Two-Country Trade Flow Simulator
              </h3>
              <p className="text-xs text-[#F1E8D5]/70 mt-1">
                Select a flow type to observe how goods, services, capital, and payments move between two fictional nations.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(EXCHANGE_SCENARIOS) as ExchangeMode[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMode(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    mode === key
                      ? 'bg-[#D6A84F] text-[#071426] border-[#D6A84F] font-semibold'
                      : 'bg-[#102A43] text-[#F1E8D5] border-[#D6A84F]/25 hover:border-[#D6A84F]'
                  }`}
                >
                  {EXCHANGE_SCENARIOS[key].label}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Bilateral Exchange Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 p-5 bg-[#102A43] border border-[#4D9A96]/40 rounded text-center">
              <div className="text-xs font-mono uppercase tracking-wider text-[#4D9A96] mb-1">
                Country A
              </div>
              <div className="font-serif text-2xl font-semibold text-[#F8F5EE]">
                Nusantaria
              </div>
              <p className="text-xs text-[#F1E8D5]/75 mt-2">
                Tropical climate · Rich in coffee, spices & tourism services
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {/* Top Flow Arrow */}
              <div className="p-3.5 bg-[#102A43]/60 border border-[#D6A84F]/30 rounded">
                <div className="flex items-center justify-between text-xs text-[#D6A84F] font-medium mb-2">
                  <span>{active.flowLabel}</span>
                  <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="relative h-2 bg-[#071426] rounded overflow-hidden">
                  <motion.div
                    key={`top-${mode}`}
                    className="absolute top-0 bottom-0 w-1/3 bg-[#D6A84F] rounded"
                    animate={
                      mode === 'import-goods'
                        ? { left: ['70%', '0%'] }
                        : { left: ['0%', '70%'] }
                    }
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </div>

              {/* Bottom Return Payment Arrow */}
              <div className="p-3.5 bg-[#102A43]/60 border border-[#4D9A96]/30 rounded">
                <div className="flex items-center justify-between text-xs text-[#4D9A96] font-medium mb-2">
                  <span>{active.returnLabel}</span>
                  <Coins className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="relative h-2 bg-[#071426] rounded overflow-hidden">
                  <motion.div
                    key={`bot-${mode}`}
                    className="absolute top-0 bottom-0 w-1/3 bg-[#4D9A96] rounded"
                    animate={
                      mode === 'import-goods'
                        ? { left: ['0%', '70%'] }
                        : { left: ['70%', '0%'] }
                    }
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 p-5 bg-[#102A43] border border-[#D6A84F]/40 rounded text-center">
              <div className="text-xs font-mono uppercase tracking-wider text-[#D6A84F] mb-1">
                Country B
              </div>
              <div className="font-serif text-2xl font-semibold text-[#F8F5EE]">
                Valoria
              </div>
              <p className="text-xs text-[#F1E8D5]/75 mt-2">
                Industrial base · Skilled in precision machinery & engineering
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#F1E8D5]/10 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-1">
                {active.title}
              </div>
              <p className="text-[#F1E8D5]/85 leading-relaxed">{active.explanation}</p>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-[#4D9A96] font-semibold mb-1">
                Economic Benefit
              </div>
              <p className="text-[#F1E8D5]/85 leading-relaxed">{active.benefit}</p>
            </div>
          </div>
        </div>

        {/* Comparative Advantage & Opportunity Cost Visualizer */}
        <div className="bg-[#F1E8D5] border border-[#071426]/15 rounded p-6 md:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#071426]">
                Comparative Advantage & Opportunity Cost (Illustrative Example)
              </h3>
              <p className="text-sm text-[#071426]/75 mt-1">
                When each country specializes in the good with the lowest opportunity cost, combined global output rises.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F8F5EE] rounded border border-[#071426]/20 shrink-0">
              <button
                type="button"
                onClick={() => setSpecialized(false)}
                className={`px-3 py-1.5 text-xs font-medium rounded cursor-pointer transition-colors ${
                  !specialized
                    ? 'bg-[#071426] text-[#F8F5EE]'
                    : 'text-[#071426]/70 hover:text-[#071426]'
                }`}
              >
                No Specialization (60 + 50)
              </button>
              <button
                type="button"
                onClick={() => setSpecialized(true)}
                className={`px-3 py-1.5 text-xs font-medium rounded cursor-pointer transition-colors ${
                  specialized
                    ? 'bg-[#071426] text-[#F8F5EE]'
                    : 'text-[#071426]/70 hover:text-[#071426]'
                }`}
              >
                With Specialization (80 + 80)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 h-64 bg-[#F8F5EE] p-4 rounded border border-[#071426]/10">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={220}>
                <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(7,20,38,0.1)" />
                  <XAxis dataKey="product" tick={{ fill: '#071426', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#071426', fontSize: 12 }} domain={[0, 90]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#071426',
                      border: '1px solid #D6A84F',
                      color: '#F8F5EE',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="Nusantaria" fill="#4D9A96" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="Valoria" fill="#D6A84F" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="lg:col-span-5 space-y-4 text-sm">
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/10">
                <div className="font-semibold text-[#071426] mb-1">
                  Why Nusantaria Specializes in Coffee
                </div>
                <p className="text-[#071426]/80 leading-relaxed">
                  Producing 1 unit of machinery in Nusantaria means giving up 4 tons of coffee (high opportunity cost). Focusing on coffee produces <strong>80 tons</strong> instead of 40.
                </p>
              </div>
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/10">
                <div className="font-semibold text-[#071426] mb-1">
                  Why Valoria Specializes in Machinery
                </div>
                <p className="text-[#071426]/80 leading-relaxed">
                  Valoria gives up only 0.5 tons of coffee per machine. Specializing in machinery yields <strong>80 units</strong>, and both countries trade to enjoy more of both goods.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
