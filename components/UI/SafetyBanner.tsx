'use client';

import { useRouter } from 'next/navigation';
import { CrisisLevel } from '@/lib/types';
import { useUser } from '@/contexts/UserContext';
import { translate } from '@/lib/translations';
import { hotlines } from '@/lib/hotlines';

interface SafetyBannerProps {
  level: CrisisLevel;
  onDismiss?: () => void;
}

export default function SafetyBanner({ level, onDismiss }: SafetyBannerProps) {
  const { language, country } = useUser();
  const router = useRouter();
  const countryData = hotlines[country];
  const mainHotline = countryData?.hotlines[0];
  const emergencyNumber = countryData?.emergencyNumber || '112';

  if (level === 'none' || level === 'low') return null;

  const isCritical = level === 'critical';

  return (
    <div
      className={`fixed ${isCritical ? 'top-16 inset-x-0' : 'bottom-20 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm'} z-40 animate-fade-slide-up`}
    >
      <div
        className={`rounded-2xl border p-4 shadow-2xl backdrop-blur-sm ${
          isCritical
            ? 'bg-red-900/95 border-red-400 text-white'
            : 'bg-orange-900/90 border-orange-400/60 text-orange-100'
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">{isCritical ? '🆘' : '⚠️'}</span>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm mb-1">
              {isCritical
                ? translate('crisis.banner.critical', language)
                : translate('crisis.banner.high', language)}
            </p>
            {mainHotline && (
              <a
                href={`tel:${mainHotline.phone.replace(/\s/g, '')}`}
                className={`block text-xl font-bold mb-2 hover:underline ${
                  isCritical ? 'text-red-200' : 'text-orange-200'
                }`}
              >
                📞 {mainHotline.phone}
              </a>
            )}
            {isCritical && (
              <p className="text-xs text-red-200 mb-2">
                Urgences : {emergencyNumber}
              </p>
            )}
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => router.push('/urgence')}
                className={`text-xs px-3 py-1.5 rounded-full font-semibold transition-colors ${
                  isCritical
                    ? 'bg-red-400 text-red-900 hover:bg-red-300'
                    : 'bg-orange-400 text-orange-900 hover:bg-orange-300'
                }`}
              >
                {translate('crisis.see_hotlines', language)}
              </button>
              {onDismiss && (
                <button
                  onClick={onDismiss}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
