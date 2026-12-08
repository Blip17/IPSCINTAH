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
  { id: 'spices', label: '1. Daerah Rempah' },
  { id: 'route', label: '2. Urutan Jalur Rempah' },
  { id: 'silk', label: '3. Rute Jalur Sutra' },
  { id: 'policies', label: '4. Kebijakan Dagang' },
  { id: 'depression', label: '5. Rantai Krisis 1929' },
  { id: 'commerce', label: '6. B2B / B2C / C2C / C2B' },
];

export const LearningChallenges: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ChallengeTab>('spices');

  const [spiceAnswers, setSpiceAnswers] = useState<Record<string, string>>({});
  const [routePick, setRoutePick] = useState<string[]>([]);
  const [silkAnswers, setSilkAnswers] = useState<Record<string, 'land' | 'maritime'>>({});
  const [policyAnswers, setPolicyAnswers] = useState<Record<string, string>>({});
  const [depPick, setDepPick] = useState<string[]>([]);
  const [commAnswers, setCommAnswers] = useState<Record<string, string>>({});

  const spiceItems = [
    { spice: 'Lada Hitam', correct: 'Lampung' },
    { spice: 'Lada Putih', correct: 'Bangka Belitung' },
    { spice: 'Cengkeh', correct: 'Ternate & Tidore' },
    { spice: 'Pala', correct: 'Kepulauan Banda' },
  ];

  const expectedRoute = [
    'Maluku',
    'Pesisir Utara Jawa',
    'Selat Malaka',
    'India (Malabar/Gujarat)',
    'Mesir (Aleksandria)',
    'Eropa Selatan (Venesia)',
  ];
  const shuffledRoute = [
    'Selat Malaka',
    'Eropa Selatan (Venesia)',
    'Maluku',
    'Mesir (Aleksandria)',
    'Pesisir Utara Jawa',
    'India (Malabar/Gujarat)',
  ];

  const silkLocations: { name: string; correct: 'land' | 'maritime' }[] = [
    { name: 'Samarkand, Asia Tengah', correct: 'land' },
    { name: 'Dunhuang, Tiongkok', correct: 'land' },
    { name: 'Kalikut, India', correct: 'maritime' },
    { name: 'Aden, Yaman', correct: 'maritime' },
  ];

  const policyPrompts = [
    {
      effect: 'Menaikkan harga barang impor melalui pajak di perbatasan',
      correct: 'Tarif Impor',
    },
    {
      effect: 'Membatasi jumlah fisik barang asing yang boleh masuk',
      correct: 'Kuota Impor',
    },
    {
      effect: 'Membantu mesin dan pelatihan lokal agar produksi lebih efisien',
      correct: 'Subsidi',
    },
    {
      effect: 'Menjual barang di luar negeri lebih murah daripada harga dalam negeri',
      correct: 'Dumping',
    },
  ];

  const expectedDepression = [
    'Kehancuran Pabrik Eropa Pasca-PD I',
    'Kebijakan Proteksionisme & Tarif Tinggi',
    'Perang Dagang Balasan & Turunnya Ekspor',
    'Penutupan Pabrik & Depresi Besar',
  ];
  const shuffledDepression = [
    'Perang Dagang Balasan & Turunnya Ekspor',
    'Kehancuran Pabrik Eropa Pasca-PD I',
    'Penutupan Pabrik & Depresi Besar',
    'Kebijakan Proteksionisme & Tarif Tinggi',
  ];

  const commerceScenarios = [
    {
      scenario: 'Sebuah usaha kopi membeli 5.000 gelas kertas secara daring dari pabrik kemasan.',
      correct: 'B2B',
    },
    {
      scenario: 'Seorang siswa membeli buku elektronik langsung dari toko buku daring resmi.',
      correct: 'B2C',
    },
    {
      scenario: 'Seorang teman sekelas menjual sepeda bekasnya kepada teman lain lewat aplikasi marketplace.',
      correct: 'C2C',
    },
    {
      scenario: 'Seorang ilustrator pelajar melisensikan karya desainnya kepada perusahaan pakaian.',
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
              12 · Uji Pemahaman Opsional
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
              Tantangan Pembelajaran Interaktif
            </h2>
          </div>
          <p className="text-sm text-[#F1E8D5]/75 max-w-lg">
            Latihan praktis opsional untuk menguatkan pemahaman setelah menjelajahi peta,
            simulasi ekonomi, dan lini masa sejarah.
          </p>
        </div>

        {/* Tab Tantangan */}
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
          {/* 1. Daerah Rempah */}
          {activeTab === 'spices' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#D6A84F]" />
                  <span>Cocokkan Rempah dengan Wilayah Penghasilnya di Indonesia</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setSpiceAnswers({})}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ulangi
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
                              <CheckCircle2 className="w-4 h-4" /> Tepat
                            </span>
                          ) : (
                            <span className="text-xs text-[#B65A4A] inline-flex items-center gap-1">
                              <XCircle className="w-4 h-4" /> Coba lagi
                            </span>
                          ))}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {['Lampung', 'Bangka Belitung', 'Ternate & Tidore', 'Kepulauan Banda'].map(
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

          {/* 2. Urutan Jalur Rempah */}
          {activeTab === 'route' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Susun Urutan Jalur Rempah ke Barat (Klik berurutan dari Maluku hingga Venesia)
                </h3>
                <button
                  type="button"
                  onClick={() => setRoutePick([])}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ulangi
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
                <div className="text-xs text-[#D6A84F] mb-2">Urutan Pilihanmu:</div>
                <div className="flex flex-wrap gap-2 items-center min-h-8">
                  {routePick.length === 0 && (
                    <span className="text-xs text-[#F1E8D5]/55">
                      Pilih titik persinggahan di atas secara berurutan dari timur ke barat...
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

          {/* 3. Klasifikasi Jalur Sutra */}
          {activeTab === 'silk' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Kelompokkan Setiap Kota: Jalur Sutra Darat vs. Jalur Sutra Maritim
                </h3>
                <button
                  type="button"
                  onClick={() => setSilkAnswers({})}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ulangi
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
                        {(
                          [
                            { value: 'land', label: 'Darat' },
                            { value: 'maritime', label: 'Maritim' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              setSilkAnswers((p) => ({ ...p, [loc.name]: opt.value }))
                            }
                            className={`px-3 py-1.5 text-xs rounded border cursor-pointer ${
                              ans === opt.value
                                ? opt.value === loc.correct
                                  ? 'bg-[#4D9A96] text-[#071426] border-[#4D9A96] font-semibold'
                                  : 'bg-[#B65A4A] text-[#F8F5EE] border-[#B65A4A]'
                                : 'bg-[#071426] text-[#F1E8D5] border-[#D6A84F]/25'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. Kebijakan Perdagangan */}
          {activeTab === 'policies' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Pasangkan Kebijakan Perdagangan dengan Dampak Ekonominya
                </h3>
                <button
                  type="button"
                  onClick={() => setPolicyAnswers({})}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ulangi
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
                        {['Tarif Impor', 'Kuota Impor', 'Subsidi', 'Dumping'].map(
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

          {/* 5. Rantai Sebab-Akibat Depresi Besar */}
          {activeTab === 'depression' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Susun Urutan Rantai Sebab-Akibat Depresi Besar 1929
                </h3>
                <button
                  type="button"
                  onClick={() => setDepPick([])}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ulangi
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
                        <strong>Tahap {idx + 1}:</strong> {stage}
                      </span>
                      <span>{ok ? 'Urutan tepat' : 'Periksa urutan'}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6. Klasifikasi B2B / B2C / C2C / C2B */}
          {activeTab === 'commerce' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-xl font-semibold">
                  Tentukan Model Transaksi Digital yang Sesuai
                </h3>
                <button
                  type="button"
                  onClick={() => setCommAnswers({})}
                  className="inline-flex items-center gap-1 text-xs text-[#D6A84F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ulangi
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
