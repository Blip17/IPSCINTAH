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

  // Pengendali simulasi interaktif tiap kebijakan
  const [tariffRate, setTariffRate] = useState(25); // %
  const [quotaCap, setQuotaCap] = useState(40); // % kuota diizinkan
  const [subsidyLevel, setSubsidyLevel] = useState(60); // % dukungan produktivitas
  const [dumpingDiscount, setDumpingDiscount] = useState(35); // % selisih harga ekspor
  const [fxShift, setFxShift] = useState(-15); // % perubahan kurs (- melemah, + menguat)
  const [bureaucracyDays, setBureaucracyDays] = useState(14); // hari izin kepabeanan

  // Penggeser Perbandingan Jangka Pendek (0) <-> Jangka Panjang (100)
  const [timeHorizon, setTimeHorizon] = useState(70);

  const selectedPolicy =
    TRADE_POLICIES.find((p) => p.id === selectedPolicyId) ?? TRADE_POLICIES[0];

  const t = timeHorizon / 100;
  const comparisonData = [
    {
      metric: 'Daya Saing Domestik',
      'Kuota Impor': Math.round(72 - t * 38),
      'Subsidi Produktivitas': Math.round(45 + t * 47),
    },
    {
      metric: 'Harga Terjangkau',
      'Kuota Impor': Math.round(40 - t * 15),
      'Subsidi Produktivitas': Math.round(62 + t * 24),
    },
    {
      metric: 'Kualitas & Efisiensi',
      'Kuota Impor': Math.round(52 - t * 22),
      'Subsidi Produktivitas': Math.round(55 + t * 38),
    },
    {
      metric: 'Efisiensi Anggaran',
      'Kuota Impor': 78,
      'Subsidi Produktivitas': Math.round(42 + t * 20),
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
                  Besaran Tarif Bea Masuk Impor
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#B65A4A]">
                  +{tariffRate}% pajak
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
                <div className="text-xs text-[#071426]/65 mb-1">Harga Barang Impor</div>
                <div className="font-mono text-2xl font-bold text-[#B65A4A] tabular-nums">
                  {importAfterTax} <span className="text-xs font-normal">(dasar 100 + {tariffRate})</span>
                </div>
                <div className="mt-2 h-3 bg-[#071426]/10 rounded overflow-hidden">
                  <div
                    className="h-full bg-[#B65A4A] transition-all"
                    style={{ width: `${Math.min(100, (importAfterTax / 170) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/15">
                <div className="text-xs text-[#071426]/65 mb-1">Harga Produk Domestik</div>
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
              Dampak Pasar:{' '}
              {canCompete
                ? 'Dengan tarif ini, harga barang domestik mampu bersaing melawan produk impor, meskipun konsumen harus membayar lebih mahal.'
                : 'Tarif masih terlalu rendah untuk menutup selisih harga—barang impor tetap lebih murah bagi pembeli.'}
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
                  Batas Volume Impor yang Diizinkan
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#071426]">
                  {quotaCap}% kiriman diizinkan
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
                Gerbang Kuota Perbatasan (10 Kapal Muatan Asing Tiba)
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
                      {allowed ? 'MASUK' : 'BATAS'}
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-[#071426]/80 mt-3">
                {blocked}% pasokan asing ditahan di perbatasan, melindungi penjual lokal
                namun membuat pasokan pasar menjadi lebih ketat.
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
                  Dukungan Mesin, Pelatihan & Pendanaan
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#4D9A96]">
                  {subsidyLevel}% dukungan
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
                <div className="text-[11px] text-[#071426]/65">Efisiensi Output</div>
                <div className="font-mono text-xl font-bold text-[#4D9A96] tabular-nums">
                  +{efficiencyGain}%
                </div>
              </div>
              <div className="p-3 bg-[#F8F5EE] rounded border border-[#071426]/10">
                <div className="text-[11px] text-[#071426]/65">Turun Biaya/Unit</div>
                <div className="font-mono text-xl font-bold text-[#071426] tabular-nums">
                  -{Math.round(subsidyLevel * 0.32)}%
                </div>
              </div>
              <div className="p-3 bg-[#F8F5EE] rounded border border-[#071426]/10">
                <div className="text-[11px] text-[#071426]/65">Beban Anggaran</div>
                <div className="font-mono text-xl font-bold text-[#B65A4A] tabular-nums">
                  {subsidyLevel > 65 ? 'Tinggi' : 'Sedang'}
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
                  Potongan Harga Ekspor di Bawah Harga Pasar Asal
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
                <div className="text-xs text-[#071426]/65">Harga di Pasar Asal Eksportir</div>
                <div className="font-mono text-2xl font-bold text-[#071426] tabular-nums">
                  {homePrice}
                </div>
              </div>
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#B65A4A]/40">
                <div className="text-xs text-[#B65A4A] font-semibold">
                  Harga Jual di Luar Negeri (Dumping)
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
                  Pergeseran Nilai Mata Uang Lokal
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#071426]">
                  {fxShift > 0
                    ? `+${fxShift}% Menguat`
                    : fxShift < 0
                    ? `${fxShift}% Melemah`
                    : 'Stabil'}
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
                  Eksportir
                </div>
                <p className="text-[#071426]/85">
                  {fxShift < 0
                    ? 'Diuntungkan: barang lokal terasa lebih murah bagi pembeli di luar negeri.'
                    : fxShift > 0
                    ? 'Tertekan: harga barang ekspor menjadi relatif lebih mahal di luar negeri.'
                    : 'Kondisi kurs berada pada titik seimbang.'}
                </p>
              </div>
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/15">
                <div className="text-xs uppercase font-semibold text-[#B65A4A] mb-1">
                  Importir
                </div>
                <p className="text-[#071426]/85">
                  {fxShift < 0
                    ? 'Menanggung biaya lebih mahal saat membeli mesin atau bahan baku asing.'
                    : fxShift > 0
                    ? 'Diuntungkan karena harga komponen dan barang impor menjadi lebih murah.'
                    : 'Daya beli impor berada pada tingkat seimbang.'}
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
                  Lama Proses Izin & Pemeriksaan Bea Cukai Pelabuhan
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#B65A4A]">
                  {bureaucracyDays} hari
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
                <span>Biaya Simpan Kargo & Kepatuhan Administrasi</span>
                <span className="font-mono tabular-nums text-[#B65A4A]">
                  +{extraCost}% hambatan transaksi
                </span>
              </div>
              <div className="h-3 bg-[#071426]/10 rounded overflow-hidden">
                <div
                  className="h-full bg-[#B65A4A] transition-all"
                  style={{ width: `${(bureaucracyDays / 30) * 100}%` }}
                />
              </div>
              <p className="text-xs text-[#071426]/75 mt-2">
                Perizinan yang lambat dan tumpang-tindih menunda pengiriman barang mudah
                rusak serta menaikkan biaya bagi eksportir maupun importir.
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
            07 · Mekanisme Pemerintah & Pasar
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#071426] leading-tight mb-4">
            Laboratorium Interaktif Kebijakan Perdagangan
          </h2>
          <p className="text-base text-[#071426]/75 leading-relaxed">
            Uji enam kebijakan dan hambatan nyata yang memengaruhi harga, pasokan, dan
            daya saing, lalu bandingkan kuota impor jangka pendek dengan subsidi
            produktivitas jangka panjang.
          </p>
        </div>

        {/* 6 Tab Kebijakan */}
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

        {/* Laboratorium Kebijakan Aktif */}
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
                    Cara Kerja
                  </span>
                  <p className="text-[#F1E8D5]/80 mt-0.5">{selectedPolicy.mechanism}</p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#4D9A96] font-semibold block">
                    Pihak yang Diuntungkan
                  </span>
                  <p className="text-[#F1E8D5]/80 mt-0.5">{selectedPolicy.whoBenefits}</p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#B65A4A] font-semibold block">
                    Konsekuensi / Biaya
                  </span>
                  <p className="text-[#F1E8D5]/80 mt-0.5">{selectedPolicy.whoPaysCost}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F1E8D5] border border-[#071426]/15 rounded p-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#102A43] font-semibold mb-4">
              <SlidersHorizontal className="w-4 h-4 text-[#B65A4A]" aria-hidden="true" />
              <span>Simulasi Interaktif</span>
            </div>
            {renderPolicySimulation()}
          </div>
        </div>

        {/* Perbandingan Mendalam: KUOTA IMPOR VS SUBSIDI PRODUKTIVITAS */}
        <div className="bg-[#071426] text-[#F8F5EE] rounded border border-[#D6A84F]/35 p-6 md:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6 pb-5 border-b border-[#F1E8D5]/15">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-2">
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>Perbandingan Kebijakan Mendalam</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Kuota Impor vs. Subsidi Produktivitas
              </h3>
            </div>

            <div className="w-full lg:w-80 bg-[#102A43] p-4 rounded border border-[#D6A84F]/25">
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="horizon-slider" className="text-[#F1E8D5]">
                  Rentang Waktu
                </label>
                <span className="font-mono text-[#D6A84F] font-semibold">
                  {timeHorizon < 35
                    ? 'Jangka Pendek'
                    : timeHorizon > 65
                    ? 'Jangka Panjang'
                    : 'Jangka Menengah'}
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
                <span>Perlindungan Cepat</span>
                <span>Daya Saing Jangka Panjang</span>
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
                  <Bar dataKey="Kuota Impor" fill="#B65A4A" radius={[0, 3, 3, 0]} />
                  <Bar dataKey="Subsidi Produktivitas" fill="#4D9A96" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-[#102A43] rounded border border-[#B65A4A]/40 space-y-2">
                <div className="font-serif text-lg font-semibold text-[#F8F5EE]">
                  Kuota Impor
                </div>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Perlindungan Jangka Pendek:</strong> Segera membendung persaingan barang asing.
                </p>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Harga Konsumen:</strong> Pembatasan pasokan sering mendorong harga eceran naik.
                </p>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Anggaran & Efisiensi:</strong> Pengeluaran kas negara rendah, tetapi perusahaan terlindungi berisiko lambat berinovasi.
                </p>
              </div>

              <div className="p-4 bg-[#102A43] rounded border border-[#4D9A96]/40 space-y-2">
                <div className="font-serif text-lg font-semibold text-[#F8F5EE]">
                  Subsidi Produktivitas
                </div>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Daya Saing Jangka Panjang:</strong> Bantuan mesin dan pelatihan tenaga kerja meningkatkan efisiensi nyata.
                </p>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Harga Konsumen:</strong> Produksi yang lebih melimpah menjaga harga tetap stabil atau terjangkau.
                </p>
                <p className="text-xs text-[#F1E8D5]/80">
                  <strong>Anggaran Pemerintah:</strong> Membutuhkan dana APBN di awal yang terbayar lewat kualitas produk dan ekspor yang lebih kuat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
