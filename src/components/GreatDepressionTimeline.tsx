import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { GREAT_DEPRESSION_CHAIN } from '../data/tradeData';

export const GreatDepressionTimeline: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState(1);

  const currentStage =
    GREAT_DEPRESSION_CHAIN.find((s) => s.step === selectedStep) ??
    GREAT_DEPRESSION_CHAIN[0];
  const nextStage = GREAT_DEPRESSION_CHAIN.find((s) => s.step === selectedStep + 1);

  const chartData = GREAT_DEPRESSION_CHAIN.map((s) => ({
    name: s.year,
    step: s.step,
    'Aktivitas Dagang Relatif': s.severity,
    title: s.title,
  }));

  return (
    <section
      id="great-depression"
      className="py-20 md:py-28 bg-[#F8F5EE] text-[#071426] border-t border-[#071426]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs tracking-widest uppercase text-[#B65A4A] font-semibold mb-3">
            09 · Runtuhnya Perdagangan & Krisis Global
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#071426] leading-tight mb-4">
            Depresi Besar 1929: Rantai Sebab-Akibat
          </h2>
          <p className="text-base text-[#071426]/75 leading-relaxed">
            Telusuri bagaimana kehancuran pasca–Perang Dunia I, utang perang, tembok
            tarif proteksionis, dan perang dagang saling balas bergulir menjadi
            pengangguran massal dan ketidakstabilan politik menjelang Perang Dunia II.
          </p>
        </div>

        {/* Rel Rantai Sebab-Akibat Interaktif */}
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 mb-8">
          {GREAT_DEPRESSION_CHAIN.map((stage) => {
            const active = stage.step === selectedStep;
            const visited = stage.step < selectedStep;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelectedStep(stage.step)}
                className={`text-left p-3 rounded border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B65A4A] text-[#F8F5EE] border-[#B65A4A]'
                    : visited
                    ? 'bg-[#071426] text-[#F8F5EE] border-[#071426]'
                    : 'bg-[#F1E8D5] text-[#071426] border-[#071426]/15 hover:border-[#B65A4A]'
                }`}
              >
                <div
                  className={`text-[10px] font-mono tabular-nums mb-1 ${
                    active
                      ? 'text-[#F8F5EE]/90'
                      : visited
                      ? 'text-[#D6A84F]'
                      : 'text-[#B65A4A]'
                  }`}
                >
                  {String(stage.step).padStart(2, '0')} · {stage.year}
                </div>
                <div className="text-xs font-semibold leading-snug line-clamp-3">
                  {stage.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Kartu Detail + Grafik Spiral Ilustratif */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-[#071426] text-[#F8F5EE] rounded p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-[#D6A84F] font-mono mb-3">
                <span>PERISTIWA {String(currentStage.step).padStart(2, '0')} DARI 10</span>
                <span>{currentStage.year}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-4">
                {currentStage.title}
              </h3>

              <p className="text-sm sm:text-base text-[#F1E8D5]/85 leading-relaxed mb-6">
                {currentStage.summary}
              </p>

              <div className="p-4 bg-[#102A43] border border-[#B65A4A]/50 rounded">
                <div className="text-xs uppercase tracking-wider text-[#D6A84F] font-semibold mb-1 flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-[#B65A4A]" aria-hidden="true" />
                  <span>
                    {nextStage
                      ? `Dampaknya menuju Tahap ${nextStage.step}: ${nextStage.title}`
                      : 'Pelajaran Sejarah'}
                  </span>
                </div>
                <p className="text-sm text-[#F8F5EE] leading-relaxed">
                  {currentStage.causalLink}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#F1E8D5]/15">
              <button
                type="button"
                disabled={selectedStep <= 1}
                onClick={() => setSelectedStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded border border-[#D6A84F]/35 text-[#F8F5EE] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed hover:border-[#D6A84F]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Peristiwa Sebelumnya</span>
              </button>

              <button
                type="button"
                disabled={selectedStep >= GREAT_DEPRESSION_CHAIN.length}
                onClick={() =>
                  setSelectedStep((s) => Math.min(GREAT_DEPRESSION_CHAIN.length, s + 1))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded bg-[#D6A84F] text-[#071426] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed hover:bg-[#E2BA6A]"
              >
                <span>Kaitan Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#F1E8D5] border border-[#071426]/15 rounded p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#071426] mb-1">
                Kurva Konseptual Kontraksi Perdagangan (Lintasan Ilustratif)
              </h3>
              <p className="text-xs text-[#071426]/70 mb-4">
                Menggambarkan arah tekanan penurunan perdagangan internasional saat
                tarif proteksionis dan perang dagang meningkat (pola ilustratif konseptual,
                bukan angka statistik mentah).
              </p>
            </div>

            <div className="h-64 bg-[#F8F5EE] p-3 rounded border border-[#071426]/10">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={220}>
                <AreaChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(7,20,38,0.1)" />
                  <XAxis dataKey="name" tick={{ fill: '#071426', fontSize: 10 }} />
                  <YAxis tick={{ fill: '#071426', fontSize: 10 }} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#071426',
                      border: '1px solid #D6A84F',
                      color: '#F8F5EE',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="Aktivitas Dagang Relatif"
                    stroke="#B65A4A"
                    fill="#B65A4A"
                    fillOpacity={0.25}
                    strokeWidth={2.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
