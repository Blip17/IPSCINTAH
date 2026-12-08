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
            06 · Mengapa Ekspor Terjadi
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-4">
            Faktor Pendorong & Penarik Perdagangan Global
          </h2>
          <p className="text-base text-[#F1E8D5]/80 leading-relaxed">
            Perdagangan internasional muncul ketika dorongan pasokan dalam negeri
            bertemu dengan tarikan permintaan pasar dunia. Geser kedua pengendali di
            bawah untuk melihat bagaimana petani kopi Indonesia terhubung dengan
            konsumen mancanegara.
          </p>
        </div>

        {/* Diagram Dua Sisi Interaktif */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* KIRI: FAKTOR PENDORONG */}
          <div className="lg:col-span-4 bg-[#071426] border border-[#D6A84F]/35 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-2">
                Kiri · Faktor Pendorong Internal
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE] mb-4">
                Surplus Produksi Domestik
              </h3>

              <ul className="space-y-3 text-sm text-[#F1E8D5]/85 mb-6">
                <li className="p-3 bg-[#102A43]/70 rounded border border-[#D6A84F]/15">
                  <strong className="text-[#F8F5EE] block mb-0.5">
                    1. Kelebihan Hasil Panen Dalam Negeri
                  </strong>
                  Dataran tinggi seperti Aceh, Sumatra, Jawa, dan Toraja memanen kopi
                  spesialti melebihi kebutuhan konsumsi pasar lokal.
                </li>
                <li className="p-3 bg-[#102A43]/70 rounded border border-[#D6A84F]/15">
                  <strong className="text-[#F8F5EE] block mb-0.5">
                    2. Dorongan Meraih Pendapatan & Laba Lebih Tinggi
                  </strong>
                  Petani dan penyangrai kopi mencari margin harga internasional yang
                  lebih baik guna meningkatkan kesejahteraan dan kualitas pengolahan.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="surplus-slider" className="text-[#F1E8D5]/80">
                  Surplus Produksi Kopi Domestik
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

          {/* TENGAH: KONEKSI BERANIMASI */}
          <div className="lg:col-span-4 bg-[#071426]/70 border border-[#F1E8D5]/15 rounded p-6 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-full bg-[#D6A84F]/15 border border-[#D6A84F] flex items-center justify-center mb-4">
              <Coffee className="w-6 h-6 text-[#D6A84F]" aria-hidden="true" />
            </div>

            <div className="text-xs uppercase tracking-widest text-[#4D9A96] font-semibold mb-1">
              Indeks Peluang Ekspor
            </div>
            <div className="font-serif text-4xl font-semibold text-[#F8F5EE] tabular-nums mb-4">
              {exportOpportunity}%
            </div>

            {/* Jalur Arus Kopi & Devisa */}
            <div className="w-full space-y-3 mb-5">
              <div className="relative h-8 bg-[#102A43] rounded border border-[#D6A84F]/30 flex items-center px-3 overflow-hidden">
                <span className="text-[11px] text-[#F1E8D5]/80 z-10 flex items-center gap-1.5">
                  <span>Biji Kopi Diekspor</span>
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
                  ← Devisa & Keuntungan Masuk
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
                ? 'Keselarasan kuat: surplus kopi dalam negeri bertemu permintaan kafe global yang tinggi, membuka jalur ekspor bernilai besar.'
                : 'Keselarasan sedang: surplus yang lebih kecil atau permintaan luar negeri yang melemah mempersempit volume ekspor.'}
            </p>
          </div>

          {/* KANAN: FAKTOR PENARIK */}
          <div className="lg:col-span-4 bg-[#071426] border border-[#4D9A96]/35 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#4D9A96] font-semibold mb-2">
                Kanan · Faktor Penarik Eksternal
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE] mb-4">
                Permintaan Konsumen Internasional
              </h3>

              <ul className="space-y-3 text-sm text-[#F1E8D5]/85 mb-6">
                <li className="p-3 bg-[#102A43]/70 rounded border border-[#4D9A96]/15">
                  <strong className="text-[#F8F5EE] flex items-center gap-1.5 mb-0.5">
                    <Globe className="w-3.5 h-3.5 text-[#4D9A96]" aria-hidden="true" />
                    <span>1. Minat Dunia atas Cita Rasa Khas</span>
                  </strong>
                  Penyangrai kopi dunia mengincar cita rasa unik kopi Arabika single-origin
                  Nusantara serta aroma khas kopi Sumatra.
                </li>
                <li className="p-3 bg-[#102A43]/70 rounded border border-[#4D9A96]/15">
                  <strong className="text-[#F8F5EE] flex items-center gap-1.5 mb-0.5">
                    <TrendingUp className="w-3.5 h-3.5 text-[#4D9A96]" aria-hidden="true" />
                    <span>2. Tren Konsumsi Global</span>
                  </strong>
                  Berkembangnya budaya kedai kopi di Eropa, Asia Timur, dan Amerika Utara
                  menjaga permintaan biji kopi berkualitas sepanjang tahun.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="demand-slider" className="text-[#F1E8D5]/80">
                  Permintaan Cita Rasa & Kafe Global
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
