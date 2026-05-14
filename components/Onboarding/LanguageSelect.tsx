'use client';

import { SupportedLanguage } from '@/lib/types';

interface LanguageSelectProps {
  selected: SupportedLanguage;
  onChange: (lang: SupportedLanguage) => void;
}

const LANGUAGES: { code: SupportedLanguage; label: string; flag: string; dir?: string }[] = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
];

export default function LanguageSelect({ selected, onChange }: LanguageSelectProps) {
  return (
    <div className="grid grid-cols-1 gap-3 w-full max-w-sm">
      {LANGUAGES.map(({ code, label, flag, dir }) => (
        <button
          key={code}
          onClick={() => onChange(code)}
          dir={dir}
          className={`flex items-center gap-4 px-6 py-4 rounded-2xl border transition-all duration-200 text-left ${
            selected === code
              ? 'bg-teal-500/20 border-teal-400 text-white scale-105 shadow-lg shadow-teal-500/10'
              : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/25 hover:text-white'
          }`}
        >
          <span className="text-3xl">{flag}</span>
          <span className="font-semibold text-lg">{label}</span>
          {selected === code && <span className="ml-auto text-teal-400 text-lg">✓</span>}
        </button>
      ))}
    </div>
  );
}
