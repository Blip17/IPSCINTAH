import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Building2, Layers, Smartphone, Share2, ShoppingBag } from 'lucide-react';
import { COMMERCE_TYPES, MUSEUM_ASSETS } from '../data/tradeData';
import { MuseumImage } from './MuseumImage';

export const DigitalCommerce: React.FC = () => {
  const [focusLayer, setFocusLayer] = useState<'ebusiness' | 'ecommerce'>('ebusiness');
  const [selectedTx, setSelectedTx] = useState(COMMERCE_TYPES[0]);

  return (
    <section
      id="digital-commerce"
      className="py-20 md:py-28 bg-[#071426] text-[#F8F5EE] border-t border-[#D6A84F]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        {/* Tajuk + Ilustrasi Arsitektur Perdagangan Digital */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <div className="lg:col-span-6">
            <p className="text-xs tracking-widest uppercase text-[#4D9A96] font-semibold mb-3">
              10 · Ekonomi Global Modern
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-5">
              Ekosistem Perdagangan Digital
            </h2>
            <p className="text-base text-[#F1E8D5]/80 leading-relaxed mb-6">
              Jaringan digital telah mengubah cara perusahaan beroperasi di balik layar
              serta cara pembeli dan penjual terhubung lewat ponsel pintar, media sosial,
              dan rantai pasok global.
            </p>

            {/* Kartu Mobile & Social Commerce */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#102A43]/70 border border-[#D6A84F]/25 rounded">
                <div className="flex items-center gap-2 text-[#D6A84F] font-semibold text-sm mb-1.5">
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                  <span>Mobile Commerce</span>
                </div>
                <p className="text-xs text-[#F1E8D5]/80 leading-relaxed">
                  Membeli barang, membayar lewat dompet digital, dan melacak pengiriman
                  langsung melalui telepon genggam di mana saja.
                </p>
              </div>
              <div className="p-4 bg-[#102A43]/70 border border-[#4D9A96]/35 rounded">
                <div className="flex items-center gap-2 text-[#4D9A96] font-semibold text-sm mb-1.5">
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                  <span>Social Commerce</span>
                </div>
                <p className="text-xs text-[#F1E8D5]/80 leading-relaxed">
                  Menemukan, mendiskusikan ulasan, dan membeli produk secara langsung di
                  dalam platform media sosial maupun siaran langsung.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="rounded overflow-hidden border border-[#D6A84F]/30 bg-[#102A43]">
              <MuseumImage
                src={MUSEUM_ASSETS.digitalNetwork}
                alt="Ilustrasi arsitektural jaringan logistik perdagangan digital global dan belanja seluler"
                caption="Jaringan Perdagangan Digital Global"
                className="w-full h-64 sm:h-72 object-cover"
              />
              <figcaption className="px-4 py-2.5 text-xs font-serif italic text-[#F1E8D5]/75 border-t border-[#D6A84F]/15">
                Gbr. 3 — Keterhubungan pengiriman peti kemas, gudang otomatis, dan etalase belanja seluler.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Perbandingan Interaktif E-Business vs E-Commerce */}
        <div className="bg-[#102A43]/60 border border-[#D6A84F]/25 rounded p-6 md:p-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#D6A84F]" aria-hidden="true" />
                <span>E-Business vs. E-Commerce</span>
              </h3>
              <p className="text-sm text-[#F1E8D5]/75 mt-1">
                E-Commerce merupakan salah satu bagian penting di dalam sistem E-Business yang lebih luas. Klik tiap lapisan untuk membandingkan ruang lingkupnya.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#071426] rounded border border-[#D6A84F]/25 shrink-0">
              <button
                type="button"
                onClick={() => setFocusLayer('ebusiness')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded cursor-pointer transition-colors ${
                  focusLayer === 'ebusiness'
                    ? 'bg-[#D6A84F] text-[#071426] font-semibold'
                    : 'text-[#F1E8D5]/75 hover:text-[#F8F5EE]'
                }`}
              >
                E-Business (Sistem Utuh)
              </button>
              <button
                type="button"
                onClick={() => setFocusLayer('ecommerce')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded cursor-pointer transition-colors ${
                  focusLayer === 'ecommerce'
                    ? 'bg-[#4D9A96] text-[#071426] font-semibold'
                    : 'text-[#F1E8D5]/75 hover:text-[#F8F5EE]'
                }`}
              >
                E-Commerce (Transaksi)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <div
                onClick={() => setFocusLayer('ebusiness')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setFocusLayer('ebusiness')}
                className={`p-6 rounded border-2 transition-colors cursor-pointer ${
                  focusLayer === 'ebusiness'
                    ? 'bg-[#071426] border-[#D6A84F]'
                    : 'bg-[#071426]/65 border-[#D6A84F]/30'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-lg font-semibold text-[#D6A84F]">
                    E-BUSINESS · Seluruh Operasi Digital Perusahaan
                  </span>
                  <Building2 className="w-5 h-5 text-[#D6A84F]" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs text-center mb-5">
                  {['Pelacakan Stok Gudang', 'Rantai Pasok', 'Sumber Daya Manusia', 'Layanan Pelanggan'].map(
                    (fn) => (
                      <div
                        key={fn}
                        className="p-2.5 bg-[#102A43] rounded border border-[#D6A84F]/20 text-[#F1E8D5]"
                      >
                        {fn}
                      </div>
                    )
                  )}
                </div>

                {/* Kotak E-Commerce di Dalamnya */}
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setFocusLayer('ecommerce');
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.stopPropagation();
                      setFocusLayer('ecommerce');
                    }
                  }}
                  className={`p-4 rounded border-2 transition-colors cursor-pointer ${
                    focusLayer === 'ecommerce'
                      ? 'bg-[#4D9A96]/20 border-[#4D9A96]'
                      : 'bg-[#102A43]/80 border-[#4D9A96]/35'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif text-base font-semibold text-[#F8F5EE]">
                      E-COMMERCE · Jual Beli Secara Elektronik
                    </span>
                    <ShoppingBag className="w-4 h-4 text-[#4D9A96]" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-[#F1E8D5]/80">
                    Etalase toko daring, proses keranjang belanja, pembayaran digital, dan pemesanan.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#071426] border border-[#D6A84F]/25 rounded p-6">
              <div className="text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-2">
                {focusLayer === 'ebusiness' ? 'Sistem yang Lebih Luas' : 'Lapisan Transaksi Khusus'}
              </div>
              <h4 className="font-serif text-2xl font-semibold text-[#F8F5EE] mb-3">
                {focusLayer === 'ebusiness' ? 'E-Business' : 'E-Commerce'}
              </h4>
              <p className="text-sm text-[#F1E8D5]/85 leading-relaxed mb-4">
                {focusLayer === 'ebusiness'
                  ? 'E-business mencakup seluruh operasional perusahaan berbasis teknologi digital—termasuk sistem stok gudang, koordinasi pemasok, manajemen SDM, akuntansi, hingga layanan pelanggan.'
                  : 'E-commerce merujuk secara khusus pada aktivitas jual beli barang dan jasa secara elektronik melalui internet—seperti melihat katalog, checkout, dan pembayaran digital.'}
              </p>
              <p className="text-xs text-[#4D9A96] font-medium">
                Inti Pemahaman: Setiap transaksi e-commerce bergantung pada kelancaran sistem e-business di balik layar.
              </p>
            </div>
          </div>
        </div>

        {/* Diagram 4 Model Transaksi: B2B, B2C, C2C, C2B */}
        <div className="bg-[#102A43]/60 border border-[#D6A84F]/25 rounded p-6 md:p-8">
          <div className="mb-6">
            <h3 className="font-serif text-2xl font-semibold text-[#F8F5EE] mb-1">
              Model Transaksi Digital Interaktif (B2B · B2C · C2C · C2B)
            </h3>
            <p className="text-sm text-[#F1E8D5]/75">
              Klik salah satu model transaksi untuk melihat alur nilai dan pembayaran dalam contoh nyata sehari-hari.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {COMMERCE_TYPES.map((tx) => {
              const active = tx.code === selectedTx.code;
              return (
                <button
                  key={tx.code}
                  type="button"
                  onClick={() => setSelectedTx(tx)}
                  className={`text-left p-4 rounded border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D6A84F] text-[#071426] border-[#D6A84F]'
                      : 'bg-[#071426]/80 text-[#F8F5EE] border-[#D6A84F]/25 hover:border-[#D6A84F]'
                  }`}
                >
                  <div className="font-mono text-lg font-bold mb-0.5">{tx.code}</div>
                  <div className="font-serif text-sm font-semibold">{tx.title}</div>
                  <div
                    className={`text-[11px] mt-1 ${
                      active ? 'text-[#071426]/80' : 'text-[#F1E8D5]/65'
                    }`}
                  >
                    {tx.parties}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-[#071426] border border-[#D6A84F]/30 rounded p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 p-4 bg-[#102A43] rounded border border-[#D6A84F]/30 text-center">
              <div className="text-[11px] uppercase tracking-wider text-[#D6A84F] mb-1">
                Penyedia / Penjual
              </div>
              <div className="font-serif text-lg font-semibold text-[#F8F5EE]">
                {selectedTx.flowFrom}
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col items-center justify-center">
              <div className="w-full relative h-8 bg-[#102A43] rounded border border-[#4D9A96]/40 flex items-center justify-center overflow-hidden">
                <motion.div
                  key={selectedTx.code}
                  className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[#D6A84F]/45 to-transparent"
                  animate={{ left: ['-25%', '105%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                />
                <span className="text-xs font-mono text-[#F8F5EE] flex items-center gap-1.5 z-10">
                  <span>{selectedTx.code}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D6A84F]" />
                </span>
              </div>
            </div>

            <div className="lg:col-span-3 p-4 bg-[#102A43] rounded border border-[#4D9A96]/30 text-center">
              <div className="text-[11px] uppercase tracking-wider text-[#4D9A96] mb-1">
                Pembeli / Klien
              </div>
              <div className="font-serif text-lg font-semibold text-[#F8F5EE]">
                {selectedTx.flowTo}
              </div>
            </div>

            <div className="lg:col-span-3 space-y-2 text-sm">
              <div className="font-semibold text-[#D6A84F]">{selectedTx.exampleTitle}</div>
              <p className="text-xs text-[#F1E8D5]/80 leading-relaxed">
                {selectedTx.exampleDetail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
