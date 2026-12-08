import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';

type ChallengeTab =
  | 'spices'
  | 'route'
  | 'silk'
  | 'policies'
  | 'depression'
  | 'commerce';

const CHALLENGE_TABS: { id: ChallengeTab; label: string }[] = [
  { id: 'spices', label: '1. Spice Regions' },
  { id: 'route', label: '2. Spice Route Order' },
  { id: 'silk', label: '3. Silk Road Routes' },
  { id: 'policies', label: '4. Trade Policies' },
  { id: 'depression', label: '5. 1929 Causal Chain' },
  { id: 'commerce', label: '6. B2B / B2C / C2C / C2B' },
];

export const LearningChallenges: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ChallengeTab>('spices');

  // 1. Spice Regions matching
  const [spiceAnswers, setSpiceAnswers] = useState<Record<string, string>>({});
  // 2. Reconstruct Spice Route order
  const [routePick, setRoutePick] = useState<string[]>([]);
  // 3. Silk Road classification
  const [silkAnswers, setSilkAnswers] = useState<Record<string, 'land' | 'maritime'>>({});
  // 4. Trade Policy matching
  const [policyAnswers, setPolicyAnswers] = useState<Record<string, string>>({});
  // 5. Depression chain order
  const [depPick, setDepPick] = useState<string[]>([]);
  // 6. Commerce classification
  const [commAnswers, setCommAnswers] = useState<Record<string, string>>({});

  const spiceItems = [
    { spice: 'Black Pepper', correct: 'Lampung' },
    { spice: 'White Pepper', correct: 'Bangka Belitung' },
    { spice: 'Cloves', correct: 'Ternate & Tidore' },
    { spice: 'Nutmeg', correct: 'Banda Islands' },
  ];

  const expectedRoute = [
    'Maluku',
    'Java, Northern Coast',
    'Strait of Malacca',
    'India (Malabar/Gujarat)',
    'Egypt (Alexandria)',
    'Southern Europe (Venice)',
  ];
  const shuffledRoute = [
    'Strait of Malacca',
    'Southern Europe (Venice)',
    'Maluku',
    'Egypt (Alexandria)',
    'Java, Northern Coast',
    'India (Malabar/Gujarat)',
  ];

  const silkLocations: { name: string; correct: 'land' | 'maritime' }[] = [
    { name: 'Samarkand, Central Asia', correct: 'land' },
    { name: 'Dunhuang, China', correct: 'land' },
    { name: 'Calicut, India', correct: 'maritime' },
    { name: 'Aden, Yemen', correct: 'maritime' },
  ];

  const policyPrompts = [
    {
      effect: 'Raises the price of imported goods via a border tax',
      correct: 'Import Tariffs',
    },
    {
      effect: 'Limits the physical quantity of foreign units entering',
      correct: 'Import Quotas',
    },
    {
      effect: 'Funds local machinery and training to boost efficiency',
      correct: 'Subsidies',
    },
    {
      effect: 'Sells goods abroad cheaper than in the exporter’s home market',
      correct: 'Dumping',
    },
  ];

  const expectedDepression = [
    'Post-WWI European Factory Destruction',
    'Protectionist Policies & High Tariffs',
    'Retaliatory Trade Wars & Falling Exports',
    'Factory Closures & Great Depression',
  ];
  const shuffledDepression = [
    'Retaliatory Trade Wars & Falling Exports',
    'Post-WWI European Factory Destruction',
    'Factory Closures & Great Depression',
    'Protectionist Policies & High Tariffs',
  ];

  const commerceScenarios = [
    {
      scenario: 'A coffee roaster buys 5,000 paper cups online from a packaging factory.',
      correct: 'B2B',
    },
    {
      scenario: 'A student buys an e-book directly from an online bookstore.',
      correct: 'B2C',
    },
    {
      scenario: 'One classmate sells a pre-owned bicycle to another on a marketplace app.',
      correct: 'C2C',
    },
    {
      scenario: 'An independent student illustrator licenses artwork to a clothing company.',
      correct: 'C2B',
    },
  ];

  return (
    <section
      id="learning-challenges"
      className="py-20 md:py-24 bg-[#102A43] text-[#F8F5EE] border-t border-[#D6A84F]/20"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-2">
              12 · Optional Exploration Checkpoints
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
              Interactive Learning Challenges
            </h2>
          </div>
          <p className="text-sm text-[#F1E8D5]/75 max-w-lg">
            Optional hands-on exercises to reinforce what you explored across the maps,
            simulations, and historical timelines.
          </p>
        </div>

        {/* Challenge Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CHALLENGE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#D6A84F] text-[#071426] border-[#D6A84F] font-semibold'
                  : 'bg-[#071426]/80 text-[#F1E8D5] border-[#D6A84F]/25 hover:border-[#D6A84F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-[#071426] border border-[#D6A84F]/30 rounded p-6 md:p-8">
          {/* 1. Spice Regions */}
          {activeTab === 'spices' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#D6A84F]" />
                  <span>Identify the Indonesian Spice-Producing Region</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setSpiceAnswers({})}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {spiceItems.map((item) => {
                  const chosen = spiceAnswers[item.spice];
                  const isCorrect = chosen === item.correct;
                  return (
                    <div
                      key={item.spice}
                      className="p-4 bg-[#102A43]/70 rounded border border-[#D6A84F]/20"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-serif text-lg font-semibold text-[#F8F5EE]">
                          {item.spice}
                        </span>
                        {chosen &&
                          (isCorrect ? (
                            <span className="text-xs text-[#4D9A96] inline-flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" /> Correct
                            </span>
                          ) : (
                            <span className="text-xs text-[#B65A4A] inline-flex items-center gap-1">
                              <XCircle className="w-4 h-4" /> Try again
                            </span>
                          ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {['Lampung', 'Bangka Belitung', 'Ternate & Tidore', 'Banda Islands'].map(
                          (opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setSpiceAnswers((p) => ({ ...p, [item.spice]: opt }))
                              }
                              className={`px-2.5 py-1.5 text-xs rounded border cursor-pointer text-left ${
                                chosen === opt
                                  ? opt === item.correct
                                    ? 'bg-[#4D9A96] text-[#071426] border-[#4D9A96] font-semibold'
                                    : 'bg-[#B65A4A] text-[#F8F5EE] border-[#B65A4A]'
                                  : 'bg-[#071426] text-[#F1E8D5]/80 border-[#D6A84F]/20 hover:border-[#D6A84F]'
                              }`}
                            >
                              {opt}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. Reconstruct Spice Route */}
          {activeTab === 'route' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Reconstruct the Westward Spice Route (Click stops in order from Maluku to Venice)
                </h3>
                <button
                  type="button"
                  onClick={() => setRoutePick([])}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                {shuffledRoute.map((stop) => {
                  const used = routePick.includes(stop);
                  return (
                    <button
                      key={stop}
                      type="button"
                      disabled={used}
                      onClick={() => setRoutePick((prev) => [...prev, stop])}
                      className={`px-3 py-2 text-xs rounded border transition-colors ${
                        used
                          ? 'opacity-35 border-[#F1E8D5]/10 cursor-not-allowed'
                          : 'bg-[#102A43] text-[#F8F5EE] border-[#D6A84F]/40 hover:border-[#D6A84F] cursor-pointer'
                      }`}
                    >
                      {stop}
                    </button>
                  );
                })}
              </div>
              <div className="p-4 bg-[#102A43]/60 rounded border border-[#D6A84F]/20">
                <div className="text-xs text-[#D6A84F] mb-2">Your Sequence:</div>
                <div className="flex flex-wrap gap-2 items-center min-h-8">
                  {routePick.length === 0 && (
                    <span className="text-xs text-[#F1E8D5]/55">
                      Select stops above in chronological westward order...
                    </span>
                  )}
                  {routePick.map((s, idx) => {
                    const match = expectedRoute[idx] === s;
                    return (
                      <span
                        key={s}
                        className={`px-2.5 py-1 text-xs rounded border ${
                          match
                            ? 'bg-[#4D9A96]/25 border-[#4D9A96] text-[#F8F5EE]'
                            : 'bg-[#B65A4A]/25 border-[#B65A4A] text-[#F8F5EE]'
                        }`}
                      >
                        {idx + 1}. {s}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 3. Silk Road Locations */}
          {activeTab === 'silk' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Classify Each Stop: Land Silk Road vs. Maritime Silk Road
                </h3>
                <button
                  type="button"
                  onClick={() => setSilkAnswers({})}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {silkLocations.map((loc) => {
                  const ans = silkAnswers[loc.name];
                  return (
                    <div
                      key={loc.name}
                      className="p-4 bg-[#102A43]/70 rounded border border-[#D6A84F]/20 flex items-center justify-between gap-3"
                    >
                      <span className="text-sm font-medium">{loc.name}</span>
                      <div className="flex gap-2 shrink-0">
                        {(['land', 'maritime'] as const).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setSilkAnswers((p) => ({ ...p, [loc.name]: opt }))
                            }
                            className={`px-3 py-1.5 text-xs rounded border cursor-pointer capitalize ${
                              ans === opt
                                ? opt === loc.correct
                                  ? 'bg-[#4D9A96] text-[#071426] border-[#4D9A96] font-semibold'
                                  : 'bg-[#B65A4A] text-[#F8F5EE] border-[#B65A4A]'
                                : 'bg-[#071426] text-[#F1E8D5] border-[#D6A84F]/25'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. Trade Policies */}
          {activeTab === 'policies' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Match Each Trade Policy to Its Economic Effect
                </h3>
                <button
                  type="button"
                  onClick={() => setPolicyAnswers({})}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
              <div className="space-y-3">
                {policyPrompts.map((p) => {
                  const chosen = policyAnswers[p.effect];
                  return (
                    <div
                      key={p.effect}
                      className="p-4 bg-[#102A43]/70 rounded border border-[#D6A84F]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                    >
                      <span className="text-sm text-[#F8F5EE]">{p.effect}</span>
                      <div className="flex flex-wrap gap-2">
                        {['Import Tariffs', 'Import Quotas', 'Subsidies', 'Dumping'].map(
                          (opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setPolicyAnswers((prev) => ({ ...prev, [p.effect]: opt }))
                              }
                              className={`px-3 py-1.5 text-xs rounded border cursor-pointer ${
                                chosen === opt
                                  ? opt === p.correct
                                    ? 'bg-[#4D9A96] text-[#071426] border-[#4D9A96] font-semibold'
                                    : 'bg-[#B65A4A] text-[#F8F5EE] border-[#B65A4A]'
                                  : 'bg-[#071426] text-[#F1E8D5] border-[#D6A84F]/25'
                              }`}
                            >
                              {opt}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. Great Depression Chain */}
          {activeTab === 'depression' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Arrange the Great Depression Causal Chain in Order
                </h3>
                <button
                  type="button"
                  onClick={() => setDepPick([])}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                {shuffledDepression.map((stage) => {
                  const used = depPick.includes(stage);
                  return (
                    <button
                      key={stage}
                      type="button"
                      disabled={used}
                      onClick={() => setDepPick((p) => [...p, stage])}
                      className={`p-3 text-left text-xs rounded border ${
                        used
                          ? 'opacity-35 border-[#F1E8D5]/10 cursor-not-allowed'
                          : 'bg-[#102A43] text-[#F8F5EE] border-[#D6A84F]/35 hover:border-[#D6A84F] cursor-pointer'
                      }`}
                    >
                      {stage}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-2">
                {depPick.map((stage, idx) => {
                  const ok = expectedDepression[idx] === stage;
                  return (
                    <div
                      key={stage}
                      className={`p-3 rounded border text-xs flex items-center justify-between ${
                        ok
                          ? 'bg-[#4D9A96]/20 border-[#4D9A96]'
                          : 'bg-[#B65A4A]/20 border-[#B65A4A]'
                      }`}
                    >
                      <span>
                        <strong>Step {idx + 1}:</strong> {stage}
                      </span>
                      <span>{ok ? 'Correct order' : 'Check sequence'}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6. Classify B2B / B2C / C2C / C2B */}
          {activeTab === 'commerce' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Classify Each Digital Transaction Model
                </h3>
                <button
                  type="button"
                  onClick={() => setCommAnswers({})}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
              <div className="space-y-3">
                {commerceScenarios.map((item) => {
                  const chosen = commAnswers[item.scenario];
                  return (
                    <div
                      key={item.scenario}
                      className="p-4 bg-[#102A43]/70 rounded border border-[#D6A84F]/20 flex flex-col md:flex-row md:items-center justify-between gap-3"
                    >
                      <span className="text-sm text-[#F8F5EE]">{item.scenario}</span>
                      <div className="flex gap-2 shrink-0">
                        {['B2B', 'B2C', 'C2C', 'C2B'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setCommAnswers((p) => ({ ...p, [item.scenario]: opt }))
                            }
                            className={`px-3 py-1.5 text-xs font-mono rounded border cursor-pointer ${
                              chosen === opt
                                ? opt === item.correct
                                  ? 'bg-[#4D9A96] text-[#071426] border-[#4D9A96] font-bold'
                                  : 'bg-[#B65A4A] text-[#F8F5EE] border-[#B65A4A]'
                                : 'bg-[#071426] text-[#F1E8D5] border-[#D6A84F]/25'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
