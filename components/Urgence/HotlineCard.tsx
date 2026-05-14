'use client';

import { Hotline } from '@/lib/types';
import { useUser } from '@/contexts/UserContext';
import { translate } from '@/lib/translations';

interface HotlineCardProps {
  hotline: Hotline;
}

const TYPE_COLORS: Record<string, string> = {
  suicide: 'bg-red-500/20 text-red-300 border-red-400/30',
  violence: 'bg-orange-500/20 text-orange-300 border-orange-400/30',
  addiction: 'bg-purple-500/20 text-purple-300 border-purple-400/30',
  general: 'bg-teal-500/20 text-teal-300 border-teal-400/30',
  children: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
};

export default function HotlineCard({ hotline }: HotlineCardProps) {
  const { language } = useUser();
  const typeColor = TYPE_COLORS[hotline.type] || TYPE_COLORS.general;
  const typeLabel = translate(`type.${hotline.type}`, language);

  const phoneLink = hotline.phone.toLowerCase().startsWith('text')
    ? null
    : `tel:${hotline.phone.replace(/[\s\-().]/g, '')}`;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/8 transition-all duration-200">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-bold text-white text-base leading-tight">{hotline.name}</h3>
        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium flex-shrink-0 ${typeColor}`}>
          {typeLabel}
        </span>
      </div>

      <p className="text-white/60 text-sm mb-4 leading-relaxed">{hotline.description}</p>

      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-white/40 text-xs">
          <span>🕐</span>
          <span>{translate('emergency.available', language)} : {hotline.available}</span>
        </div>

        {phoneLink ? (
          <a
            href={phoneLink}
            className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-xl font-bold text-sm transition-colors shadow-md"
            aria-label={`${translate('emergency.call', language)} ${hotline.name}`}
          >
            <span>📞</span>
            <span>{hotline.phone}</span>
          </a>
        ) : (
          <div className="flex items-center gap-2 bg-teal-600/20 border border-teal-500/30 text-teal-300 px-4 py-2 rounded-xl text-sm">
            <span>💬</span>
            <span>{hotline.phone}</span>
          </div>
        )}
      </div>
    </div>
  );
}
