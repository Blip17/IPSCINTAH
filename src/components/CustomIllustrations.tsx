import React from 'react';

export const SpiceStopIllustration: React.FC<{
  type: 'cloves' | 'port' | 'strait' | 'textiles' | 'gulf' | 'sea' | 'caravan' | 'europe';
}> = ({ type }) => {
  switch (type) {
    case 'cloves':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-28 bg-[#071426] rounded border border-[#D6A84F]/25">
          <circle cx="70" cy="62" r="32" fill="#102A43" stroke="#D6A84F" strokeOpacity="0.4" />
          <path d="M55 82 L75 45 M75 45 C70 36,83 33,82 43 C90 45,84 56,75 45 Z" stroke="#D6A84F" strokeWidth="2.5" fill="#B65A4A" />
          <circle cx="150" cy="64" r="24" fill="#8C5B32" stroke="#D6A84F" strokeWidth="1.5" />
          <path d="M135 55 Q150 40 166 58 Q154 76 135 66" fill="none" stroke="#B65A4A" strokeWidth="3.5" />
          <path d="M195 35 L235 85 M205 35 L185 85" stroke="#D6A84F" strokeWidth="2" strokeLinecap="round" />
          <circle cx="210" cy="34" r="6" fill="none" stroke="#D6A84F" strokeWidth="2" />
        </svg>
      );
    case 'port':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-28 bg-[#071426] rounded border border-[#D6A84F]/25">
          <path d="M0 90 Q70 82 140 90 T280 90 L280 120 L0 120 Z" fill="#102A43" />
          <path d="M35 88 L85 88 L78 100 L42 100 Z" fill="#D6A84F" />
          <path d="M58 40 L58 88 M58 42 L84 62 L58 76 Z" stroke="#F8F5EE" strokeWidth="2" fill="#F1E8D5" fillOpacity="0.85" />
          <rect x="130" y="64" width="46" height="26" fill="#1B3C59" stroke="#D6A84F" strokeOpacity="0.5" />
          <polygon points="126,64 153,48 180,64" fill="#B65A4A" />
          <circle cx="220" cy="78" r="10" fill="#4D9A96" fillOpacity="0.6" />
          <circle cx="242" cy="78" r="10" fill="#4D9A96" fillOpacity="0.6" />
        </svg>
      );
    case 'strait':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-28 bg-[#071426] rounded border border-[#D6A84F]/25">
          <path d="M0 15 Q90 35 150 58 Q210 72 280 48 L280 0 L0 0 Z" fill="#1B3C59" />
          <path d="M0 80 Q80 65 150 86 Q220 105 280 88 L280 120 L0 120 Z" fill="#1B3C59" />
          <path d="M18 52 Q140 72 262 66" stroke="#D6A84F" strokeWidth="2.5" strokeDasharray="6 4" fill="none" />
          <circle cx="145" cy="70" r="6" fill="#D6A84F" />
          <path d="M210 68 L225 60 L225 76 Z" fill="#4D9A96" />
        </svg>
      );
    case 'textiles':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-28 bg-[#071426] rounded border border-[#D6A84F]/25">
          <rect x="36" y="25" width="74" height="70" rx="2" fill="#B65A4A" fillOpacity="0.85" stroke="#D6A84F" />
          <path d="M36 45 H110 M36 65 H110 M58 25 V95 M86 25 V95" stroke="#F1E8D5" strokeOpacity="0.45" />
          <circle cx="195" cy="60" r="26" fill="#102A43" stroke="#4D9A96" strokeWidth="2" />
          <path d="M182 60 L208 60 M195 47 L195 73" stroke="#D6A84F" strokeWidth="2.5" />
        </svg>
      );
    case 'gulf':
    case 'sea':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-28 bg-[#071426] rounded border border-[#D6A84F]/25">
          <path d="M0 95 Q45 84 90 95 T180 95 T270 95" stroke="#4D9A96" strokeWidth="2.5" fill="none" />
          <path d="M10 106 Q55 96 100 106 T190 106 T275 106" stroke="#4D9A96" strokeOpacity="0.5" strokeWidth="2" fill="none" />
          <path d="M115 76 L165 76 L154 88 L124 88 Z" fill="#D6A84F" />
          <path d="M138 30 L138 76 M138 32 L176 72 L138 72 Z" fill="#F1E8D5" stroke="#D6A84F" strokeWidth="1.5" />
        </svg>
      );
    case 'caravan':
      return (
        <svg viewBox="0 0 280 120" className="w-full h-28 bg-[#071426] rounded border border-[#D6A84F]/25">
          <path d="M0 92 Q70 72 140 88 T280 86 L280 120 L0 120 Z" fill="#2A241A" />
          <polygon points="75,86 115,32 155,86" fill="#D6A84F" fillOpacity="0.35" stroke="#D6A84F" />
          <polygon points="138,86 172,44 206,86" fill="#D6A84F" fillOpacity="0.2" stroke="#D6A84F" />
          <circle cx="225" cy="34" r="14" fill="#F1E8D5" fillOpacity="0.85" />
        </svg>
      );
    case 'europe':
    default:
      return (
        <svg viewBox="0 0 280 120" className="w-full h-28 bg-[#071426] rounded border border-[#D6A84F]/25">
          <rect x="45" y="45" width="190" height="50" fill="#102A43" stroke="#D6A84F" strokeOpacity="0.4" />
          <path d="M68 95 V68 A14 14 0 0 1 96 68 V95 Z" fill="#071426" stroke="#D6A84F" />
          <path d="M126 95 V68 A14 14 0 0 1 154 68 V95 Z" fill="#071426" stroke="#D6A84F" />
          <path d="M184 95 V68 A14 14 0 0 1 212 68 V95 Z" fill="#071426" stroke="#D6A84F" />
          <path d="M115 45 Q140 16 165 45 Z" fill="#B65A4A" stroke="#D6A84F" />
        </svg>
      );
  }
};

export const RepPrincipleIllustration: React.FC<{
  principle: 'respect' | 'educate' | 'protect';
}> = ({ principle }) => {
  if (principle === 'respect') {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-44 bg-[#071426] rounded border border-[#D6A84F]/25">
        <circle cx="110" cy="84" r="34" fill="#102A43" stroke="#4D9A96" strokeWidth="2" />
        <circle cx="210" cy="84" r="34" fill="#102A43" stroke="#D6A84F" strokeWidth="2" />
        <circle cx="110" cy="76" r="11" fill="#4D9A96" />
        <path d="M90 105 C95 92,125 92,130 105" fill="none" stroke="#4D9A96" strokeWidth="2.5" />
        <circle cx="210" cy="76" r="11" fill="#D6A84F" />
        <path d="M190 105 C195 92,225 92,230 105" fill="none" stroke="#D6A84F" strokeWidth="2.5" />
        <path d="M148 84 H172" stroke="#F1E8D5" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="132" y="132" width="56" height="22" rx="3" fill="#102A43" stroke="#D6A84F" strokeOpacity="0.6" />
        <text x="160" y="147" textAnchor="middle" fill="#F8F5EE" fontSize="10" fontFamily="Plus Jakarta Sans">PRIVASI</text>
      </svg>
    );
  }
  if (principle === 'educate') {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-44 bg-[#071426] rounded border border-[#D6A84F]/25">
        <path d="M85 45 L160 58 L235 45 V125 L160 138 L85 125 Z" fill="#102A43" stroke="#D6A84F" strokeWidth="2" />
        <line x1="160" y1="58" x2="160" y2="138" stroke="#D6A84F" strokeWidth="1.5" />
        <line x1="102" y1="74" x2="144" y2="81" stroke="#4D9A96" strokeWidth="2.5" />
        <line x1="102" y1="92" x2="144" y2="99" stroke="#F1E8D5" strokeOpacity="0.6" strokeWidth="2" />
        <line x1="176" y1="81" x2="218" y2="74" stroke="#D6A84F" strokeWidth="2.5" />
        <line x1="176" y1="99" x2="218" y2="92" stroke="#F1E8D5" strokeOpacity="0.6" strokeWidth="2" />
        <circle cx="160" cy="30" r="12" fill="#D6A84F" fillOpacity="0.25" stroke="#D6A84F" strokeWidth="1.5" />
        <path d="M156 30 L160 24 L164 30 L160 36 Z" fill="#D6A84F" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 180" className="w-full h-44 bg-[#071426] rounded border border-[#D6A84F]/25">
      <path d="M160 28 L218 50 V94 C218 128 190 148 160 158 C130 148 102 128 102 94 V50 Z" fill="#102A43" stroke="#D6A84F" strokeWidth="2.5" />
      <rect x="142" y="82" width="36" height="28" rx="3" fill="#071426" stroke="#4D9A96" strokeWidth="2" />
      <path d="M150 82 V72 A10 10 0 0 1 170 72 V82" fill="none" stroke="#4D9A96" strokeWidth="2.5" />
      <circle cx="160" cy="96" r="4" fill="#D6A84F" />
      <text x="160" y="164" textAnchor="middle" fill="#B65A4A" fontSize="9.5" fontFamily="IBM Plex Mono">STOP BAGI OTP · WASPADA PHISHING</text>
    </svg>
  );
};
