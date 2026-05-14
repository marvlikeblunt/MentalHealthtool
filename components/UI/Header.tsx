'use client';

import Link from 'next/link';
import { useUser } from '@/contexts/UserContext';
import { translate } from '@/lib/translations';
import { hotlines } from '@/lib/hotlines';

export default function Header() {
  const { language, country, isRTL } = useUser();
  const countryData = hotlines[country];
  const flag = countryData?.flag || '🌍';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#16213e]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between" dir={isRTL ? 'rtl' : 'ltr'}>
        <Link href="/chat" className="flex items-center gap-2 group">
          <span className="text-2xl">🫂</span>
          <span className="text-white font-bold text-lg hidden sm:block group-hover:text-teal-300 transition-colors">
            MindCare
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <span className="text-xl" title={countryData?.countryName[language] || country}>
            {flag}
          </span>

          <Link
            href="/urgence"
            className="flex items-center gap-1.5 bg-red-500/20 hover:bg-red-500/40 border border-red-400/30 text-red-300 hover:text-red-200 px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-200"
          >
            <span>🆘</span>
            <span className="hidden sm:inline">{translate('chat.emergency', language)}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
