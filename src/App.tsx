/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { HeroGlobe } from './components/HeroGlobe';

// Lazy-load heavy interactive map and chart sections for smooth initial load
const SpiceRouteAtlas = lazy(() =>
  import('./components/SpiceRouteAtlas').then((m) => ({ default: m.SpiceRouteAtlas }))
);
const IndonesiaSpiceMap = lazy(() =>
  import('./components/IndonesiaSpiceMap').then((m) => ({ default: m.IndonesiaSpiceMap }))
);
const SilkRoadAtlas = lazy(() =>
  import('./components/SilkRoadAtlas').then((m) => ({ default: m.SilkRoadAtlas }))
);
const MaritimeKingdoms = lazy(() =>
  import('./components/MaritimeKingdoms').then((m) => ({ default: m.MaritimeKingdoms }))
);
const InternationalTradeExplorer = lazy(() =>
  import('./components/InternationalTradeExplorer').then((m) => ({
    default: m.InternationalTradeExplorer,
  }))
);
const PushPullFactors = lazy(() =>
  import('./components/PushPullFactors').then((m) => ({ default: m.PushPullFactors }))
);
const TradePoliciesLab = lazy(() =>
  import('./components/TradePoliciesLab').then((m) => ({ default: m.TradePoliciesLab }))
);
const IndustrialRevolution = lazy(() =>
  import('./components/IndustrialRevolution').then((m) => ({
    default: m.IndustrialRevolution,
  }))
);
const GreatDepressionTimeline = lazy(() =>
  import('./components/GreatDepressionTimeline').then((m) => ({
    default: m.GreatDepressionTimeline,
  }))
);
const DigitalCommerce = lazy(() =>
  import('./components/DigitalCommerce').then((m) => ({ default: m.DigitalCommerce }))
);
const DigitalCitizenship = lazy(() =>
  import('./components/DigitalCitizenship').then((m) => ({
    default: m.DigitalCitizenship,
  }))
);
const LearningChallenges = lazy(() =>
  import('./components/LearningChallenges').then((m) => ({
    default: m.LearningChallenges,
  }))
);
const GlobalKnowledgeMap = lazy(() =>
  import('./components/GlobalKnowledgeMap').then((m) => ({
    default: m.GlobalKnowledgeMap,
  }))
);

function SectionFallback() {
  return (
    <div className="py-24 bg-[#071426] border-t border-[#D6A84F]/15 flex items-center justify-center">
      <div className="text-xs tracking-widest uppercase text-[#D6A84F]">
        Loading Exhibition…
      </div>
    </div>
  );
}

export default function App() {
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#071426] text-[#F8F5EE] font-sans">
      <Navbar onNavigate={handleNavigate} />

      <main>
        <HeroGlobe onNavigate={handleNavigate} />

        <Suspense fallback={<SectionFallback />}>
          <SpiceRouteAtlas />
          <IndonesiaSpiceMap />
          <SilkRoadAtlas />
          <MaritimeKingdoms />
          <InternationalTradeExplorer />
          <PushPullFactors />
          <TradePoliciesLab />
          <IndustrialRevolution />
          <GreatDepressionTimeline />
          <DigitalCommerce />
          <DigitalCitizenship />
          <LearningChallenges />
          <GlobalKnowledgeMap onNavigate={handleNavigate} />
        </Suspense>
      </main>

      <footer className="bg-[#071426] border-t border-[#D6A84F]/20 py-10 text-xs text-[#F1E8D5]/65">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-serif text-sm text-[#F8F5EE]">
            The World of Trade · Grade 9 Indonesian Social Studies (IPS)
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('hero')}
              className="hover:text-[#D6A84F] cursor-pointer"
            >
              Back to Top
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('spice-route')}
              className="hover:text-[#D6A84F] cursor-pointer"
            >
              Spice Route
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('silk-road')}
              className="hover:text-[#D6A84F] cursor-pointer"
            >
              Silk Road
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('knowledge-map')}
              className="hover:text-[#D6A84F] cursor-pointer"
            >
              Knowledge Map
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
