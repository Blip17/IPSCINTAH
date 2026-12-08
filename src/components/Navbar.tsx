import React, { useEffect, useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'spice-route', label: 'Spice Route' },
  { id: 'silk-road', label: 'Silk Road' },
  { id: 'international-trade', label: 'Trade Economics' },
  { id: 'industrial-revolution', label: 'History & Policy' },
  { id: 'digital-commerce', label: 'Digital Era' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#071426]/95 border-b border-[#D6A84F]/20">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="font-serif text-lg md:text-xl font-semibold tracking-tight text-[#F8F5EE] hover:text-[#D6A84F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F]"
        >
          The World of Trade
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#F1E8D5]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="hover:text-[#D6A84F] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A84F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('knowledge-map')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#071426] bg-[#D6A84F] hover:bg-[#E2BA6A] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F5EE]"
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Knowledge Map</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#F1E8D5] border border-[#D6A84F]/30 rounded hover:border-[#D6A84F] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <div className="h-[2px] w-full bg-[#102A43]" aria-hidden="true">
        <div
          className="h-full bg-[#D6A84F] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#071426] border-b border-[#D6A84F]/25 px-5 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="block w-full text-left py-2.5 px-2 text-sm font-medium text-[#F1E8D5] hover:text-[#D6A84F] border-b border-[#102A43] cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('knowledge-map')}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#071426] bg-[#D6A84F] rounded cursor-pointer"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Open Knowledge Map</span>
          </button>
        </div>
      )}
    </header>
  );
};
