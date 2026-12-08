import React, { useState } from 'react';
import { Lock, ShieldCheck, Store, UserCheck } from 'lucide-react';
import { RepPrincipleIllustration } from './CustomIllustrations';

const REP_ITEMS: {
  id: 'respect' | 'educate' | 'protect';
  letter: string;
  title: string;
  summary: string;
  actionTip: string;
}[] = [
  {
    id: 'respect',
    letter: 'R',
    title: 'Respect',
    summary: 'Respecting other people’s privacy, digital property, and rights online.',
    actionTip:
      'Write honest, respectful product reviews; never share private customer addresses, photos, or personal data without permission.',
  },
  {
    id: 'educate',
    letter: 'E',
    title: 'Educate',
    summary: 'Improving your own digital literacy and helping peers spot online risks.',
    actionTip:
      'Learn how secure payment links, verified seller badges, and digital receipts work, and share safer habits with family.',
  },
  {
    id: 'protect',
    letter: 'P',
    title: 'Protect',
    summary: 'Protecting personal information, passwords, and financial accounts against cybercrime.',
    actionTip:
      'Keep One-Time Passwords (OTPs) strictly confidential, use strong unique passwords, and never click suspicious phishing links.',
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
            11 · Ethics & Security Online
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#071426] leading-tight mb-4">
            Digital Citizenship & Safe Commerce
          </h2>
          <p className="text-base text-[#071426]/75 leading-relaxed">
            Healthy digital trade depends on trust. Both business owners and consumers
            share clear responsibilities—guided by the REP framework.
          </p>
        </div>

        {/* Consumer vs Business Owner Roles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-[#F1E8D5] border border-[#071426]/15 rounded p-6">
            <div className="flex items-center gap-2.5 text-[#102A43] mb-4">
              <Store className="w-5 h-5 text-[#B65A4A]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold">
                Responsibilities of Business Owners
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-[#071426]/85">
              <li>
                <strong>Honest Product Information:</strong> Accurate photos, dimensions,
                ingredients, and condition descriptions.
              </li>
              <li>
                <strong>Transparent Prices:</strong> Clear listing of total costs, shipping
                fees, and taxes with no hidden charges.
              </li>
              <li>
                <strong>Consumer Protection & Data Security:</strong> Safeguarding buyer
                names, addresses, and payment records from leaks.
              </li>
              <li>
                <strong>Responsible Customer Service:</strong> Fair refund, return, and
                complaint resolution when issues arise.
              </li>
            </ul>
          </div>

          <div className="bg-[#071426] text-[#F8F5EE] border border-[#D6A84F]/25 rounded p-6">
            <div className="flex items-center gap-2.5 text-[#D6A84F] mb-4">
              <UserCheck className="w-5 h-5" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold">
                Responsibilities of Consumers
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-[#F1E8D5]/85">
              <li>
                <strong>Honest Reviews:</strong> Sharing truthful feedback based on real
                product experience rather than fake ratings.
              </li>
              <li>
                <strong>OTP Confidentiality:</strong> Never sharing One-Time Password
                verification codes with anyone—even callers claiming to be store staff.
              </li>
              <li>
                <strong>Avoiding Phishing Links:</strong> Checking official URLs and
                refusing suspicious prize links or fake invoice attachments.
              </li>
              <li>
                <strong>Respecting Privacy & Terms:</strong> Completing legitimate orders
                and respecting creators’ intellectual property.
              </li>
            </ul>
          </div>
        </div>

        {/* REP Principle Interactive Three-Illustration Gallery */}
        <div className="bg-[#102A43] text-[#F8F5EE] rounded border border-[#D6A84F]/30 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D6A84F] font-semibold mb-1">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>The REP Framework</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Respect · Educate · Protect
              </h3>
            </div>

            <div className="inline-flex items-center gap-2 text-xs text-[#F1E8D5]/75">
              <Lock className="w-3.5 h-3.5 text-[#4D9A96]" aria-hidden="true" />
              <span>Click each plate to inspect daily digital safety habits</span>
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
                    </div>
                    <p className="text-sm text-[#F1E8D5]/85 leading-relaxed mb-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F1E8D5]/10 text-xs text-[#4D9A96] leading-relaxed">
                    <strong>In Practice:</strong> {item.actionTip}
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
