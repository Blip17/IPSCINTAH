/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useEffect } from 'react';
import { Compass, Globe2, Ship } from 'lucide-react';
import { Navbar } from './components/Navbar';

const HeroGlobe = lazy(() =>
  import('./components/HeroGlobe').then((m) => ({ default: m.HeroGlobe }))
);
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

const VALID_SECTION_IDS = new Set([
  'hero',
  'spice-route',
  'indonesia-spices',
  'silk-road',
  'maritime-kingdoms',
  'international-trade',
  'push-pull',
  'trade-policies',
  'industrial-revolution',
  'great-depression',
  'digital-commerce',
  'digital-citizenship',
  'learning-challenges',
  'knowledge-map',
]);

function HeroFallback({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-16 bg-[#071426] overflow-hidden flex items-center"
    >
      <div className="relative z-10 max-w-[1360px] mx-auto w-full px-5 md:px-8 py-16 md:py-24">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs tracking-widest uppercase text-[#D6A84F] font-medium mb-6">
            <span>Grade 9 Social Studies (IPS)</span>
            <span aria-hidden="true">·</span>
            <span>Interactive Digital Museum & Atlas</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4.25rem] font-semibold leading-[1.05] tracking-tight text-[#F8F5EE] mb-6">
            THE WORLD OF TRADE
          </h1>
          <p className="font-serif italic text-xl sm:text-2xl text-[#F1E8D5] mb-5">
            From the Spice Islands to the Global Economy.
          </p>
          <p className="text-base sm:text-lg text-[#F1E8D5]/80 leading-relaxed max-w-xl mb-10">
            Trace how aromatic cloves from Maluku, silk caravans across Central Asia,
            industrial steam power, and modern digital commerce connected continents,
            shaped empires, and transformed everyday life.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('spice-route')}
              className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold text-[#071426] bg-[#D6A84F] rounded"
            >
              <Ship className="w-4 h-4" aria-hidden="true" />
              <span>Explore the Spice Route</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('silk-road')}
              className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium text-[#F8F5EE] bg-[#102A43] border border-[#D6A84F]/40 rounded"
            >
              <Compass className="w-4 h-4 text-[#D6A84F]" aria-hidden="true" />
              <span>Discover the Silk Road</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('international-trade')}
              className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium text-[#F1E8D5] bg-[#071426] border border-[#4D9A96]/60 rounded"
            >
              <Globe2 className="w-4 h-4 text-[#4D9A96]" aria-hidden="true" />
              <span>Understand Global Trade</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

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
  const scrollToSection = useCallback((sectionId: string, updateUrl = true) => {
    const targetId = VALID_SECTION_IDS.has(sectionId) ? sectionId : 'hero';
    if (updateUrl) {
      const nextUrl = targetId === 'hero' ? '/' : `/${targetId}`;
      if (window.location.pathname !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
    }

    const scrollNow = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return true;
      }
      return false;
    };

    if (!scrollNow()) {
      // Wait briefly if the target section is still lazy-loading
      let attempts = 0;
      const retry = window.setInterval(() => {
        attempts += 1;
        if (scrollNow() || attempts > 20) {
          window.clearInterval(retry);
        }
      }, 100);
    }
  }, []);

  useEffect(() => {
    const resolveRoute = () => {
      const hashId = window.location.hash.replace('#', '');
      const pathId = window.location.pathname.replace(/^\/+|\/+$/g, '');
      const candidate = hashId || pathId;
      if (candidate && VALID_SECTION_IDS.has(candidate)) {
        scrollToSection(candidate, false);
      }
    };

    resolveRoute();
    window.addEventListener('popstate', resolveRoute);
    return () => window.removeEventListener('popstate', resolveRoute);
  }, [scrollToSection]);

  return (
    <div className="min-h-screen bg-[#071426] text-[#F8F5EE] font-sans overflow-x-clip">
      <Navbar onNavigate={(id) => scrollToSection(id, true)} />

      <main>
        <Suspense fallback={<HeroFallback onNavigate={(id) => scrollToSection(id, true)} />}>
          <HeroGlobe onNavigate={(id) => scrollToSection(id, true)} />
        </Suspense>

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
          <GlobalKnowledgeMap onNavigate={(id) => scrollToSection(id, true)} />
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
              onClick={() => scrollToSection('hero', true)}
              className="hover:text-[#D6A84F] cursor-pointer"
            >
              Back to Top
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('spice-route', true)}
              className="hover:text-[#D6A84F] cursor-pointer"
            >
              Spice Route
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('silk-road', true)}
              className="hover:text-[#D6A84F] cursor-pointer"
            >
              Silk Road
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('knowledge-map', true)}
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
