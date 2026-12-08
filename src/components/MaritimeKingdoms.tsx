import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Anchor, Compass, ShieldAlert, ShieldCheck, Wind } from 'lucide-react';
import { MARITIME_FACTORS, MUSEUM_ASSETS } from '../data/tradeData';
import { MuseumImage } from './MuseumImage';

const CULTURAL_ECONOMIC_EFFECTS = [
  {
    title: 'Peningkatan Pendapatan Kerajaan & Pelabuhan',
    detail: 'Bea pelabuhan, pajak sandar, dan penjualan rempah memperkaya kerajaan pesisir serta serikat dagang.',
  },
  {
    title: 'Pertumbuhan Kota-Kota Pelabuhan',
    detail: 'Pelabuhan berkembang menjadi pusat kota kosmopolitan yang dilengkapi gudang, galangan kapal, dan kawasan pasar.',
  },
  {
    title: 'Perluasan Jaringan Perdagangan',
    detail: 'Produsen lokal terhubung langsung ke jalur niaga India, Arab, Persia, hingga Tiongkok.',
  },
  {
    title: 'Pertukaran Budaya',
    detail: 'Bahasa, tradisi kuliner, teknik pembuatan kapal, dan arsitektur saling berakulturasi di masyarakat pesisir.',
  },
  {
    title: 'Penyebaran Agama & Ilmu Pengetahuan',
    detail: 'Cendekiawan, biksu, dan pedagang membawa ajaran Hindu-Buddha, Islam, astronomi, serta aksara dan literasi.',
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
        {/* Tajuk + Lukisan Sejarah */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-3">
              04 · Kekuatan Bahari Nusantara
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-5">
              Sriwijaya & Majapahit: Penguasa Jalur Laut
            </h2>
            <p className="text-base text-[#F1E8D5]/80 leading-relaxed mb-6">
              Berada tepat di antara Samudra Hindia dan Samudra Pasifik, kerajaan maritim
              Nusantara berjaya dengan menjaga Selat Malaka, mengelola pelabuhan
              berbekal lengkap, serta memanfaatkan angin muson musiman.
            </p>
            <div className="flex flex-wrap gap-6 text-xs text-[#F1E8D5]/75 border-t border-[#D6A84F]/20 pt-4">
              <div>
                <span className="block text-[#D6A84F] font-semibold text-sm">Sriwijaya</span>
                <span>Berpusat di Sumatra · Gerbang Selat Malaka</span>
              </div>
              <div>
                <span className="block text-[#D6A84F] font-semibold text-sm">Majapahit</span>
                <span>Berpusat di Jawa Timur · Jaringan Maritim Nusantara</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="rounded overflow-hidden border border-[#D6A84F]/30 bg-[#102A43]">
              <MuseumImage
                src={MUSEUM_ASSETS.maritimeShip}
                alt="Lukisan sejarah kapal layar Nusantara kuno melintasi Selat Malaka"
                caption="Kapal Niaga Nusantara · Selat Malaka"
                className="w-full h-64 sm:h-72 object-cover"
              />
              <figcaption className="px-4 py-2.5 text-xs font-serif italic text-[#F1E8D5]/75 border-t border-[#D6A84F]/15">
                Gbr. 1 — Kapal niaga bercadik Nusantara berlayar melintasi perairan tenang Selat Malaka.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Diagram Sebab-Akibat Interaktif */}
        <div className="bg-[#102A43]/60 border border-[#D6A84F]/25 rounded p-6 md:p-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#F1E8D5]/10">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE]">
                Diagram Sebab-Akibat Interaktif: Sumber Kekuatan Maritim
              </h3>
              <p className="text-sm text-[#F1E8D5]/70 mt-1">
                Klik faktor strategis di bawah ini untuk melihat bagaimana letak geografis dan tata kelola membangun kewibawaan maritim.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-[#4D9A96]">
              <Wind className="w-4 h-4" aria-hidden="true" />
              <span>Pelayaran musiman berbasis angin muson</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Simpul Faktor */}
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
                      FAKTOR 0{idx + 1}
                    </div>
                    <div className="font-serif text-base font-semibold">
                      {factor.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Kotak Detail Dampak */}
            <div className="lg:col-span-5 bg-[#071426] border border-[#D6A84F]/35 rounded p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-2">
                  Faktor Strategis Terpilih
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
                      Konteks Sejarah
                    </span>
                    <p className="text-[#F1E8D5]/80">{selectedFactor.kingdomExample}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold block mb-0.5">
                      Dampak Kekuatan Maritim
                    </span>
                    <p className="text-[#F8F5EE]">{selectedFactor.causalEffect}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Simulasi Keamanan Maritim + Dampak Budaya & Ekonomi */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-[#102A43]/60 border border-[#D6A84F]/25 rounded p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="font-serif text-xl font-semibold text-[#F8F5EE] flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#D6A84F]" aria-hidden="true" />
                  <span>Mengapa Keamanan Laut Penting</span>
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
                    Terpatroli & Aman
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
                    Risiko Perompakan
                  </button>
                </div>
              </div>

              {/* Diagram SVG Keamanan Selat */}
              <div className="bg-[#071426] rounded border border-[#D6A84F]/20 p-4 mb-4">
                <svg viewBox="0 0 420 170" className="w-full h-40">
                  <path d="M0 15 Q120 38 220 75 Q300 95 420 55 L420 0 L0 0 Z" fill="#183654" />
                  <path d="M0 120 Q110 92 210 130 Q300 155 420 135 L420 170 L0 170 Z" fill="#183654" />

                  <circle cx="215" cy="108" r="8" fill="#D6A84F" />
                  <text x="215" y="128" textAnchor="middle" fill="#F8F5EE" fontSize="10">
                    Pelabuhan Niaga Kerajaan
                  </text>

                  <circle cx="365" cy="148" r="6" fill="#4D9A96" />
                  <text x="355" y="164" textAnchor="middle" fill="#F1E8D5" fontSize="9">
                    Pelabuhan Pesaing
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
                      <text x="210" y="34" textAnchor="middle" fill="#4D9A96" fontSize="10.5" fontWeight="600">
                        PATROLI AKTIF · KAPAL DAGANG BERSANDAR & BAYAR BEA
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
                      <text x="210" y="34" textAnchor="middle" fill="#B65A4A" fontSize="10.5" fontWeight="600">
                        PEROMPAKAN DI SELAT · KAPAL BERALIH KE PELABUHAN LAIN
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
                  ? 'Perlindungan armada laut yang kuat meyakinkan nakhoda asing bahwa muatan rempah, sutra, dan perak mereka aman. Rasa aman ini menarik arus perdagangan terus-menerus serta pemasukan bea pelabuhan.'
                  : 'Jika perompakan dan gangguan keamanan meningkat di jalur laut, para pedagang segera mengalihkan kapal ke pelabuhan lain yang lebih aman—menyebabkan pendapatan niaga dan pengaruh politik menurun.'}
              </p>
            </div>
          </div>

          {/* Dampak Ekonomi & Budaya */}
          <div className="lg:col-span-6 bg-[#102A43]/60 border border-[#D6A84F]/25 rounded p-6">
            <h3 className="font-serif text-xl font-semibold text-[#F8F5EE] flex items-center gap-2 mb-5">
              <Anchor className="w-5 h-5 text-[#D6A84F]" aria-hidden="true" />
              <span>Dampak Ekonomi & Budaya Jalur Rempah</span>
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
