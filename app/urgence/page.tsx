'use client';

import Link from 'next/link';
import { useUser } from '@/contexts/UserContext';
import { translate } from '@/lib/translations';
import HotlineDirectory from '@/components/Urgence/HotlineDirectory';
import Disclaimer from '@/components/UI/Disclaimer';

export default function UrgencePage() {
  const { language, isRTL } = useUser();

  return (
    <div
      className="min-h-screen flex flex-col"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <div className="bg-[#16213e]/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center gap-4">
          <Link
            href="/chat"
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium"
          >
            <span>←</span>
            <span>{translate('emergency.back', language)}</span>
          </Link>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <span className="text-2xl">🆘</span>
            <h1 className="text-white font-bold text-lg">
              {translate('emergency.title', language)}
            </h1>
          </div>
        </div>
      </div>

      {/* Hero message */}
      <div className="bg-gradient-to-r from-teal-900/40 to-blue-900/40 border-b border-white/10">
        <div className="max-w-2xl mx-auto px-4 py-6 text-center">
          <p className="text-teal-200 font-semibold text-base leading-relaxed">
            {translate('emergency.subtitle', language)}
          </p>
        </div>
      </div>

      {/* Directory */}
      <main className="flex-1">
        <HotlineDirectory />
      </main>

      <Disclaimer />
    </div>
  );
}
