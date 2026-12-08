import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Shield, SlidersHorizontal } from 'lucide-react';
import { TRADE_POLICIES } from '../data/tradeData';

export const TradePoliciesLab: React.FC = () => {
  const [selectedPolicyId, setSelectedPolicyId] = useState(TRADE_POLICIES[0].id);

  // Interactive simulation controls for individual policies
  const [tariffRate, setTariffRate] = useState(25); // %
  const [quotaCap, setQuotaCap] = useState(40); // % of demand allowed
  const [subsidyLevel, setSubsidyLevel] = useState(60); // % productivity investment
  const [dumpingDiscount, setDumpingDiscount] = useState(35); // % below home price
  const [fxShift, setFxShift] = useState(-15); // % currency change (- weaker, + stronger)
  const [bureaucracyDays, setBureaucracyDays] = useState(14); // customs days

  // Detailed Comparison Slider: Short-Term (0) <-> Long-Term (100)
  const [timeHorizon, setTimeHorizon] = useState(70);

  const selectedPolicy =
    TRADE_POLICIES.find((p) => p.id === selectedPolicyId) ?? TRADE_POLICIES[0];

  // Computed conceptual comparison metrics between Import Quotas and Productivity Subsidies
  const t = timeHorizon / 100;
  const comparisonData = [
    {
      metric: 'Domestic Competitiveness',
      'Import Quotas': Math.round(72 - t * 38),
      'Productivity Subsidies': Math.round(45 + t * 47),
    },
    {
      metric: 'Consumer Affordability',
      'Import Quotas': Math.round(40 - t * 15),
      'Productivity Subsidies': Math.round(62 + t * 24),
    },
    {
      metric: 'Product Quality & Efficiency',
      'Import Quotas': Math.round(52 - t * 22),
      'Productivity Subsidies': Math.round(55 + t * 38),
    },
    {
      metric: 'Budget Efficiency',
      'Import Quotas': 78,
      'Productivity Subsidies': Math.round(42 + t * 20),
    },
  ];

  const renderPolicySimulation = () => {
    switch (selectedPolicyId) {
      case 'tariff': {
        const importBase = 100;
        const importAfterTax = importBase + tariffRate;
        const domesticPrice = 115;
        const canCompete = domesticPrice <= importAfterTax;
        return (
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="tariff-slider" className="font-medium text-[#071426]">
                  Import Tariff Rate
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#B65A4A]">
                  +{tariffRate}% tax
                </span>
              </div>
              <input
                id="tariff-slider"
                type="range"
                min={0}
                max={60}
                value={tariffRate}
                onChange={(e) => setTariffRate(Number(e.target.value))}
                className="w-full accent-[#B65A4A] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/15">
                <div className="text-xs text-[#071426]/65 mb-1">Imported Good Price</div>
                <div className="font-mono text-2xl font-bold text-[#B65A4A] tabular-nums">
                  {importAfterTax} <span className="text-xs font-normal">(base 100 + {tariffRate})</span>
                </div>
                <div className="mt-2 h-3 bg-[#071426]/10 rounded overflow-hidden">
                  <div
                    className="h-full bg-[#B65A4A] transition-all"
                    style={{ width: `${Math.min(100, (importAfterTax / 170) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/15">
                <div className="text-xs text-[#071426]/65 mb-1">Domestic Good Price</div>
                <div className="font-mono text-2xl font-bold text-[#4D9A96] tabular-nums">
                  {domesticPrice}
                </div>
                <div className="mt-2 h-3 bg-[#071426]/10 rounded overflow-hidden">
                  <div
                    className="h-full bg-[#4D9A96]"
                    style={{ width: `${(domesticPrice / 170) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="text-xs font-medium text-[#102A43]">
              Market Outcome:{' '}
              {canCompete
                ? 'With this tariff, domestic goods are priced competitively against imports, though consumers pay more.'
                : 'Tariff is too low to close the price gap—imported goods remain cheaper for shoppers.'}
            </p>
          </div>
        );
      }

      case 'quota': {
        const blocked = 100 - quotaCap;
        return (
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="quota-slider" className="font-medium text-[#071426]">
                  Allowed Import Volume Cap
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#071426]">
                  {quotaCap}% of shipments permitted
                </span>
              </div>
              <input
                id="quota-slider"
                type="range"
                min={10}
                max={100}
                value={quotaCap}
                onChange={(e) => setQuotaCap(Number(e.target.value))}
                className="w-full accent-[#071426] cursor-pointer"
              />
            </div>

            <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/15">
              <div className="text-xs text-[#071426]/70 mb-2">
                Border Quota Gate (10 Foreign Shipments Arriving)
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                {Array.from({ length: 10 }).map((_, idx) => {
                  const allowed = idx < Math.round(quotaCap / 10);
                  return (
                    <div
                      key={idx}
                      className={`h-9 rounded flex items-center justify-center text-xs font-mono font-semibold border ${
                        allowed
                          ? 'bg-[#4D9A96] text-[#F8F5EE] border-[#4D9A96]'
                          : 'bg-[#B65A4A]/20 text-[#B65A4A] border-[#B65A4A]/40'
                      }`}
                    >
                      {allowed ? 'IN' : 'CAP'}
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-[#071426]/80 mt-3">
                {blocked}% of incoming foreign supply is blocked at the border, shielding
                domestic sellers while tightening market supply.
              </p>
            </div>
          </div>
        );
      }

      case 'subsidy': {
        const efficiencyGain = Math.round(subsidyLevel * 0.65);
        return (
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="subsidy-slider" className="font-medium text-[#071426]">
                  Machinery, Training & Funding Support
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#4D9A96]">
                  {subsidyLevel}% support
                </span>
              </div>
              <input
                id="subsidy-slider"
                type="range"
                min={10}
                max={100}
                value={subsidyLevel}
                onChange={(e) => setSubsidyLevel(Number(e.target.value))}
                className="w-full accent-[#4D9A96] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-[#F8F5EE] rounded border border-[#071426]/10">
                <div className="text-[11px] text-[#071426]/65">Output Efficiency</div>
                <div className="font-mono text-xl font-bold text-[#4D9A96] tabular-nums">
                  +{efficiencyGain}%
                </div>
              </div>
              <div className="p-3 bg-[#F8F5EE] rounded border border-[#071426]/10">
                <div className="text-[11px] text-[#071426]/65">Unit Cost Drop</div>
                <div className="font-mono text-xl font-bold text-[#071426] tabular-nums">
                  -{Math.round(subsidyLevel * 0.32)}%
                </div>
              </div>
              <div className="p-3 bg-[#F8F5EE] rounded border border-[#071426]/10">
                <div className="text-[11px] text-[#071426]/65">Public Budget Cost</div>
                <div className="font-mono text-xl font-bold text-[#B65A4A] tabular-nums">
                  {subsidyLevel > 65 ? 'High' : 'Moderate'}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'dumping': {
        const homePrice = 100;
        const foreignPrice = homePrice - dumpingDiscount;
        return (
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="dumping-slider" className="font-medium text-[#071426]">
                  Foreign Price Discount Below Home Market
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#B65A4A]">
                  -{dumpingDiscount}%
                </span>
              </div>
              <input
                id="dumping-slider"
                type="range"
                min={5}
                max={60}
                value={dumpingDiscount}
                onChange={(e) => setDumpingDiscount(Number(e.target.value))}
                className="w-full accent-[#B65A4A] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/15">
                <div className="text-xs text-[#071426]/65">Exporter’s Domestic Price</div>
                <div className="font-mono text-2xl font-bold text-[#071426] tabular-nums">
                  {homePrice}
                </div>
              </div>
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#B65A4A]/40">
                <div className="text-xs text-[#B65A4A] font-semibold">
                  Price Sold Abroad (Dumping)
                </div>
                <div className="font-mono text-2xl font-bold text-[#B65A4A] tabular-nums">
                  {foreignPrice}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'exchange-rate': {
        return (
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="fx-slider" className="font-medium text-[#071426]">
                  Local Currency Value Shift
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#071426]">
                  {fxShift > 0 ? `+${fxShift}% Stronger` : `${fxShift}% Weaker`}
                </span>
              </div>
              <input
                id="fx-slider"
                type="range"
                min={-30}
                max={30}
                value={fxShift}
                onChange={(e) => setFxShift(Number(e.target.value))}
                className="w-full accent-[#D6A84F] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/15">
                <div className="text-xs uppercase font-semibold text-[#4D9A96] mb-1">
                  Exporters
                </div>
                <p className="text-[#071426]/85">
                  {fxShift < 0
                    ? 'Gain advantage: local goods become cheaper for foreign buyers.'
                    : fxShift > 0
                    ? 'Face pressure: local goods become costlier abroad.'
                    : 'Balanced exchange conditions.'}
                </p>
              </div>
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/15">
                <div className="text-xs uppercase font-semibold text-[#B65A4A] mb-1">
                  Importers
                </div>
                <p className="text-[#071426]/85">
                  {fxShift < 0
                    ? 'Face higher costs when buying foreign machinery or inputs.'
                    : fxShift > 0
                    ? 'Benefit from cheaper foreign components and imports.'
                    : 'Balanced import purchasing power.'}
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'bureaucracy':
      default: {
        const extraCost = bureaucracyDays * 2;
        return (
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="bur-slider" className="font-medium text-[#071426]">
                  Port Permit & Customs Clearance Delay
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#B65A4A]">
                  {bureaucracyDays} days
                </span>
              </div>
              <input
                id="bur-slider"
                type="range"
                min={1}
                max={30}
                value={bureaucracyDays}
                onChange={(e) => setBureaucracyDays(Number(e.target.value))}
                className="w-full accent-[#B65A4A] cursor-pointer"
              />
            </div>

            <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/15">
              <div className="flex justify-between text-xs font-medium mb-2">
                <span>Cargo Storage & Compliance Overhead</span>
                <span className="font-mono tabular-nums text-[#B65A4A]">
                  +{extraCost}% transaction friction
                </span>
              </div>
              <div className="h-3 bg-[#071426]/10 rounded overflow-hidden">
                <div
                  className="h-full bg-[#B65A4A] transition-all"
                  style={{ width: `${(bureaucracyDays / 30) * 100}%` }}
                />
              </div>
              <p className="text-xs text-[#071426]/75 mt-2">
                Slow, overlapping permits delay perishable shipments and raise costs for
                both local exporters and importers.
              </p>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <section
      id="trade-policies"
      className="py-20 md:py-28 bg-[#F8F5EE] text-[#071426] border-t border-[#071426]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs tracking-widest uppercase text-[#B65A4A] font-semibold mb-3">
            07 · Government & Market Mechanics
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#071426] leading-tight mb-4">
            Trade Policies Interactive Lab
          </h2>
          <p className="text-base text-[#071426]/75 leading-relaxed">
            Test six real-world policy forces that shape prices, supply, and
            competitiveness, then compare short-term import quotas against long-term
            productivity subsidies.
          </p>
        </div>

        {/* 6 Policy Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {TRADE_POLICIES.map((policy) => {
            const active = policy.id === selectedPolicyId;
            return (
              <button
                key={policy.id}
                type="button"
                onClick={() => setSelectedPolicyId(policy.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#071426] text-[#F8F5EE] border-[#071426]'
                    : 'bg-[#F1E8D5] text-[#071426] border-[#071426]/15 hover:border-[#071426]'
                }`}
              >
                {policy.name}
              </button>
            );
          })}
        </div>

        {/* Active Policy Lab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-14">
          <div className="lg:col-span-5 bg-[#071426] text-[#F8F5EE] rounded p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-2">
                {selectedPolicy.visualFocus}
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-3">
                {selectedPolicy.name}
              </h3>
              <p className="text-sm text-[#F1E8D5]/85 leading-relaxed mb-5">
                {selectedPolicy.shortDesc}
              </p>

              <div className="space-y-3 text-sm pt-4 border-t border-[#F1E8D5]/15">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold block">
                    How It Works
                  </span>
                  <p className="text-[#F1E8D5]/80 mt-0.5">{selectedPolicy.mechanism}</p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#4D9A96] font-semibold block">
                    Who Benefits
                  </span>
                  <p className="text-[#F1E8D5]/80 mt-0.5">{selectedPolicy.whoBenefits}</p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#B65A4A] font-semibold block">
                    Trade-Off / Cost
                  </span>
                  <p className="text-[#F1E8D5]/80 mt-0.5">{selectedPolicy.whoPaysCost}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F1E8D5] border border-[#071426]/15 rounded p-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#102A43] font-semibold mb-4">
              <SlidersHorizontal className="w-4 h-4 text-[#B65A4A]" aria-hidden="true" />
              <span>Interactive Simulation</span>
            </div>
            {renderPolicySimulation()}
          </div>
        </div>

        {/* Detailed Visual Comparison: IMPORT QUOTAS VS PRODUCTIVITY SUBSIDIES */}
        <div className="bg-[#071426] text-[#F8F5EE] rounded border border-[#D6A84F]/35 p-6 md:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6 pb-5 border-b border-[#F1E8D5]/15">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-2">
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>Policy Deep-Dive Comparison</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Import Quotas vs. Productivity Subsidies
              </h3>
            </div>

            <div className="w-full lg:w-80 bg-[#102A43] p-4 rounded border border-[#D6A84F]/25">
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="horizon-slider" className="text-[#F1E8D5]">
                  Time Horizon
                </label>
                <span className="font-mono text-[#D6A84F] font-semibold">
                  {timeHorizon < 35
                    ? 'Short-Term'
                    : timeHorizon > 65
                    ? 'Long-Term'
                    : 'Medium-Term'}
                </span>
              </div>
              <input
                id="horizon-slider"
                type="range"
                min={0}
                max={100}
                value={timeHorizon}
                onChange={(e) => setTimeHorizon(Number(e.target.value))}
                className="w-full accent-[#D6A84F] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#F1E8D5]/60 mt-1">
                <span>Short-Term Relief</span>
                <span>Long-Term Competitiveness</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 h-72 bg-[#102A43]/60 p-4 rounded border border-[#F1E8D5]/10">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={240}>
                <BarChart
                  data={comparisonData}
                  layout="vertical"
                  margin={{ top: 8, right: 14, left: 0, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(241,232,213,0.12)" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: '#F1E8D5', fontSize: 11 }} />
                  <YAxis
                    type="category"
                    dataKey="metric"
                    width={122}
                    tick={{ fill: '#F8F5EE', fontSize: 10.5 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#071426',
                      border: '1px solid #D6A84F',
                      color: '#F8F5EE',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="Import Quotas" fill="#B65A4A" radius={[0, 3, 3, 0]} />
                  <Bar dataKey="Productivity Subsidies" fill="#4D9A96" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-[#102A43] rounded border border-[#B65A4A]/40 space-y-2">
                <div className="font-serif text-lg font-semibold text-[#F8F5EE]">
                  Import Quotas
                </div>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Short-Term Protection:</strong> Immediately blocks foreign competition.
                </p>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Consumer Prices:</strong> Supply limits often push retail prices higher.
                </p>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Budget & Efficiency:</strong> Low direct treasury spending, but sheltered firms may innovate more slowly over time.
                </p>
              </div>

              <div className="p-4 bg-[#102A43] rounded border border-[#4D9A96]/40 space-y-2">
                <div className="font-serif text-lg font-semibold text-[#F8F5EE]">
                  Productivity Subsidies
                </div>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Long-Term Competitiveness:</strong> Funding for machinery and worker training raises genuine efficiency.
                </p>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Consumer Prices:</strong> Higher output keeps prices steady or more affordable.
                </p>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Government Budget:</strong> Requires upfront public funding, paid back through stronger quality and exports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
