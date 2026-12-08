import React, { useState } from 'react';
import { Lock, ShieldCheck, Store, UserCheck } from 'lucide-react';
import { RepPrincipleIllustration } from './CustomIllustrations';

const REP_ITEMS: {
  id: 'respect' | 'educate' | 'protect';
  letter: string;
  title: string;
  subtitle: string;
  summary: string;
  actionTip: string;
}[] = [
  {
    id: 'respect',
    letter: 'R',
    title: 'Respect',
    subtitle: 'Menghormati',
    summary: 'Menghormati privasi, karya digital, serta hak orang lain di ruang daring.',
    actionTip:
      'Tulis ulasan produk secara jujur dan santun; jangan pernah menyebarkan alamat pribadi, foto, atau data pelanggan tanpa izin.',
  },
  {
    id: 'educate',
    letter: 'E',
    title: 'Educate',
    subtitle: 'Mengedukasi',
    summary: 'Meningkatkan literasi digital pribadi serta membantu sesama mengenali risiko transaksi daring.',
    actionTip:
      'Pelajari cara kerja tautan pembayaran resmi, lencana penjual terverifikasi, dan bukti transaksi digital, lalu bagikan kebiasaan aman ini ke keluarga.',
  },
  {
    id: 'protect',
    letter: 'P',
    title: 'Protect',
    subtitle: 'Melindungi',
    summary: 'Melindungi data pribadi, kata sandi, dan akun keuangan dari kejahatan siber.',
    actionTip:
      'Jaga kerahasiaan kode OTP (One-Time Password), gunakan kata sandi kuat dan unik, serta jangan mengeklik tautan phishing mencurigakan.',
  },
];

export const DigitalCitizenship: React.FC = () => {
  const [activeRep, setActiveRep] = useState<'respect' | 'educate' | 'protect'>('protect');

  return (
    <section
      id="digital-citizenship"
      className="py-20 md:py-28 bg-[#F8F5EE] text-[#071426] border-t border-[#071426]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs tracking-widest uppercase text-[#B65A4A] font-semibold mb-3">
            11 · Etika & Keamanan Daring
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#071426] leading-tight mb-4">
            Kewarganegaraan Digital & Transaksi Aman
          </h2>
          <p className="text-base text-[#071426]/75 leading-relaxed">
            Perdagangan digital yang sehat bertumpu pada rasa saling percaya. Baik pemilik
            usaha maupun konsumen memiliki tanggung jawab yang jelas—berpanduan pada
            prinsip REP.
          </p>
        </div>

        {/* Peran Pemilik Usaha vs Konsumen */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-[#F1E8D5] border border-[#071426]/15 rounded p-6">
            <div className="flex items-center gap-2.5 text-[#102A43] mb-4">
              <Store className="w-5 h-5 text-[#B65A4A]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold">
                Tanggung Jawab Pemilik Usaha
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-[#071426]/85">
              <li>
                <strong>Informasi Produk Jujur:</strong> Menampilkan foto asli, ukuran,
                komposisi bahan, dan kondisi barang secara akurat.
              </li>
              <li>
                <strong>Harga Transparan:</strong> Mencantumkan total biaya, ongkos
                kirim, dan pajak secara terbuka tanpa biaya tersembunyi.
              </li>
              <li>
                <strong>Perlindungan Konsumen & Keamanan Data:</strong> Menjaga nama,
                alamat pengiriman, serta data pembayaran pembeli agar tidak bocor.
              </li>
              <li>
                <strong>Layanan Pelanggan Bertanggung Jawab:</strong> Memberikan pengembalian
                dana, penukaran barang, dan penyelesaian keluhan secara adil.
              </li>
            </ul>
          </div>

          <div className="bg-[#071426] text-[#F8F5EE] border border-[#D6A84F]/25 rounded p-6">
            <div className="flex items-center gap-2.5 text-[#D6A84F] mb-4">
              <UserCheck className="w-5 h-5" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold">
                Tanggung Jawab Konsumen
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-[#F1E8D5]/85">
              <li>
                <strong>Ulasan Jujur:</strong> Memberikan penilaian apa adanya sesuai
                pengalaman nyata, bukan ulasan palsu.
              </li>
              <li>
                <strong>Kerahasiaan Kode OTP:</strong> Tidak pernah membagikan kode
                verifikasi sekali pakai (OTP) kepada siapa pun—termasuk penelepon yang
                mengaku petugas toko.
              </li>
              <li>
                <strong>Waspada Tautan Phishing:</strong> Memeriksa alamat situs resmi
                dan menolak tautan hadiah mencurigakan maupun lampiran tagihan palsu.
              </li>
              <li>
                <strong>Menghormati Privasi & Aturan:</strong> Menyelesaikan pesanan
                secara sah dan menghargai hak kekayaan intelektual kreator.
              </li>
            </ul>
          </div>
        </div>

        {/* Galeri Prinsip REP Interaktif */}
        <div className="bg-[#102A43] text-[#F8F5EE] rounded border border-[#D6A84F]/30 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-1">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Kerangka Prinsip REP</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Respect · Educate · Protect
              </h3>
            </div>

            <div className="inline-flex items-center gap-2 text-xs text-[#F1E8D5]/75">
              <Lock className="w-3.5 h-3.5 text-[#4D9A96]" aria-hidden="true" />
              <span>Klik setiap panel untuk meninjau kebiasaan aman bertransaksi digital</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REP_ITEMS.map((item) => {
              const selected = activeRep === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveRep(item.id)}
                  className={`text-left rounded border p-5 transition-colors cursor-pointer flex flex-col justify-between ${
                    selected
                      ? 'bg-[#071426] border-[#D6A84F]'
                      : 'bg-[#071426]/65 border-[#D6A84F]/25 hover:border-[#D6A84F]/70'
                  }`}
                >
                  <div>
                    <div className="mb-4">
                      <RepPrincipleIllustration principle={item.id} />
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="font-serif text-3xl font-bold text-[#D6A84F]">
                        {item.letter}
                      </span>
                      <span className="font-serif text-2xl font-semibold text-[#F8F5EE]">
                        {item.title}
                      </span>
                      <span className="text-xs text-[#D6A84F]/85">
                        ({item.subtitle})
                      </span>
                    </div>
                    <p className="text-sm text-[#F1E8D5]/85 leading-relaxed mb-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F1E8D5]/10 text-xs text-[#4D9A96] leading-relaxed">
                    <strong>Praktik Nyata:</strong> {item.actionTip}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
