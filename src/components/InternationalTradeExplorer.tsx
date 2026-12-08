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
    label: 'Ekspor (Barang)',
    title: 'Nusantaria Mengekspor Kopi & Rempah → Valoria',
    flowLabel: 'Barang Fisik (Biji Kopi & Rempah)',
    returnLabel: 'Devisa / Pendapatan Ekspor',
    explanation:
      'Ekspor terjadi ketika produsen dalam negeri menjual barang melintasi batas negara kepada pembeli di negara lain.',
    benefit:
      'Menghasilkan devisa negara, memperluas skala produksi, serta menciptakan lapangan kerja di sektor pertanian dan pelayaran.',
  },
  'import-goods': {
    label: 'Impor (Barang)',
    title: 'Nusantaria Mengimpor Mesin Presisi ← Valoria',
    flowLabel: 'Mesin Industri & Peralatan Medis',
    returnLabel: 'Pembayaran Impor kepada Pemasok Asing',
    explanation:
      'Impor terjadi ketika pembeli dalam negeri membeli barang buatan luar negeri yang belum tersedia atau lebih mahal jika diproduksi sendiri.',
    benefit:
      'Memberi pabrik lokal akses pada teknologi peralatan modern serta memberi konsumen lebih banyak pilihan produk.',
  },
  services: {
    label: 'Jasa',
    title: 'Perdagangan Jasa Lintas Negara (Pariwisata, Pelayaran & Perangkat Lunak)',
    flowLabel: 'Desain Digital, Angkutan Laut & Pariwisata',
    returnLabel: 'Biaya Jasa & Lisensi Layanan',
    explanation:
      'Perdagangan internasional bukan hanya peti barang—negara juga mengekspor dan mengimpor jasa tak berwujud seperti logistik, rekayasa, pariwisata, dan perangkat lunak.',
    benefit:
      'Menciptakan lapangan kerja terampil di sektor jasa tanpa bergantung pada pengerukan sumber daya mentah yang berat.',
  },
  capital: {
    label: 'Modal',
    title: 'Arus Modal & Investasi Lintas Negara',
    flowLabel: 'Investasi Pabrik, Pendanaan Alat & Kredit',
    returnLabel: 'Imbal Hasil, Dividen & Pertumbuhan Bersama',
    explanation:
      'Arus modal memindahkan sumber daya keuangan melintasi batas negara untuk membangun pelabuhan, pabrik, pembangkit energi bersih, atau usaha rintisan.',
    benefit:
      'Membantu perekonomian berkembang membiayai infrastruktur dan alih teknologi lebih cepat daripada mengandalkan tabungan domestik saja.',
  },
};

const COMP_ADV_DATA = {
  before: [
    { product: 'Kopi (Ton)', Nusantaria: 40, Valoria: 20 },
    { product: 'Mesin (Unit)', Nusantaria: 10, Valoria: 40 },
  ],
  after: [
    { product: 'Kopi (Ton)', Nusantaria: 80, Valoria: 0 },
    { product: 'Mesin (Unit)', Nusantaria: 0, Valoria: 80 },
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
            05 · Dasar-Dasar Pertukaran Global
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#071426] leading-tight mb-4">
            Penjelajah Perdagangan Internasional
          </h2>
          <p className="text-base text-[#071426]/75 leading-relaxed">
            Pelajari bagaimana ekspor, impor, barang, jasa, modal, serta keunggulan
            komparatif memungkinkan dua negara mitra menghasilkan total output lebih
            banyak dibandingkan jika masing-masing bekerja sendiri.
          </p>
        </div>

        {/* Kartu Konsep Inti */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            {
              icon: Package,
              title: 'Barang',
              desc: 'Produk berwujud fisik yang dikirim melintasi batas negara—rempah, kopi, tekstil, hingga mesin.',
            },
            {
              icon: Briefcase,
              title: 'Jasa',
              desc: 'Kegiatan ekonomi tak berwujud—pelayaran maritim, pariwisata, perbankan, dan perangkat lunak.',
            },
            {
              icon: Coins,
              title: 'Modal',
              desc: 'Investasi keuangan lintas negara untuk membangun pabrik, pelabuhan, serta teknologi baru.',
            },
            {
              icon: Scale,
              title: 'Keunggulan Komparatif',
              desc: 'Memproduksi barang dengan biaya peluang paling rendah dibandingkan negara mitra dagang.',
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

        {/* Simulator Arus Perdagangan Dua Negara */}
        <div className="bg-[#071426] text-[#F8F5EE] rounded border border-[#D6A84F]/30 p-6 md:p-8 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#D6A84F]/20">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE]">
                Simulator Arus Perdagangan Dua Negara
              </h3>
              <p className="text-xs text-[#F1E8D5]/70 mt-1">
                Pilih jenis transaksi untuk mengamati pergerakan barang, jasa, modal, serta pembayaran di antara dua negara ilustrasi.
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 p-5 bg-[#102A43] border border-[#4D9A96]/40 rounded text-center">
              <div className="text-xs font-mono uppercase tracking-wider text-[#4D9A96] mb-1">
                Negara A
              </div>
              <div className="font-serif text-2xl font-semibold text-[#F8F5EE]">
                Nusantaria
              </div>
              <p className="text-xs text-[#F1E8D5]/75 mt-2">
                Iklim tropis · Kaya kopi, rempah & layanan pariwisata
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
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
                Negara B
              </div>
              <div className="font-serif text-2xl font-semibold text-[#F8F5EE]">
                Valoria
              </div>
              <p className="text-xs text-[#F1E8D5]/75 mt-2">
                Basis industri · Unggul dalam mesin presisi & rekayasa teknik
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
                Manfaat Ekonomi
              </div>
              <p className="text-[#F1E8D5]/85 leading-relaxed">{active.benefit}</p>
            </div>
          </div>
        </div>

        {/* Visualisasi Keunggulan Komparatif & Biaya Peluang */}
        <div className="bg-[#F1E8D5] border border-[#071426]/15 rounded p-6 md:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#071426]">
                Keunggulan Komparatif & Biaya Peluang (Contoh Ilustratif)
              </h3>
              <p className="text-sm text-[#071426]/75 mt-1">
                Saat masing-masing negara berfokus pada produk berbiaya peluang terendah lalu bertukar, total hasil produksi gabungan meningkat.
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
                Tanpa Spesialisasi (60 + 50)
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
                Dengan Spesialisasi (80 + 80)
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
                  Mengapa Nusantaria Berfokus pada Kopi
                </div>
                <p className="text-[#071426]/80 leading-relaxed">
                  Membuat 1 unit mesin di Nusantaria berarti merelakan 4 ton kopi (biaya peluang tinggi). Memusatkan tenaga pada kopi menghasilkan <strong>80 ton</strong> alih-alih 40 ton.
                </p>
              </div>
              <div className="p-4 bg-[#F8F5EE] rounded border border-[#071426]/10">
                <div className="font-semibold text-[#071426] mb-1">
                  Mengapa Valoria Berfokus pada Mesin
                </div>
                <p className="text-[#071426]/80 leading-relaxed">
                  Valoria hanya merelakan 0,5 ton kopi per mesin. Spesialisasi pada mesin menghasilkan <strong>80 unit</strong>, lalu kedua negara berdagang agar sama-sama menikmati lebih banyak kopi dan mesin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
