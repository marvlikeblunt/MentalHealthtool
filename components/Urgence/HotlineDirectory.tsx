'use client';

import { useUser } from '@/contexts/UserContext';
import { translate } from '@/lib/translations';
import { hotlines, internationalResources } from '@/lib/hotlines';
import HotlineCard from './HotlineCard';

export default function HotlineDirectory() {
  const { language, country } = useUser();
  const countryData = hotlines[country];

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6 flex flex-col gap-6">
      {countryData ? (
        <>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{countryData.flag}</span>
            <div>
              <h2 className="text-white font-bold text-xl">
                {countryData.countryName[language]}
              </h2>
              <p className="text-white/50 text-sm">
                Urgences : <strong className="text-white">{countryData.emergencyNumber}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {countryData.hotlines.map((hotline, i) => (
              <HotlineCard key={i} hotline={hotline} />
            ))}
          </div>
        </>
      ) : (
        <p className="text-white/60 text-sm">{translate('emergency.no_country', language)}</p>
      )}

      <div className="mt-4">
        <h3 className="text-white/60 text-sm font-semibold uppercase tracking-wider mb-3">
          {translate('emergency.international', language)}
        </h3>
        <div className="flex flex-col gap-3">
          {internationalResources.map((resource, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-white font-semibold text-sm">{resource.name}</p>
              <p className="text-white/50 text-xs mt-1">{resource.description}</p>
              <p className="text-teal-400 text-xs mt-1">{resource.url}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
