'use client';

import { useUser } from '@/contexts/UserContext';
import { translate } from '@/lib/translations';

export default function Disclaimer() {
  const { language } = useUser();

  return (
    <div className="text-center text-xs text-white/30 px-4 py-3 max-w-2xl mx-auto leading-relaxed">
      {translate('disclaimer', language)}
    </div>
  );
}
