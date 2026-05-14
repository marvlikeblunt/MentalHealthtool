'use client';

import { useState, useMemo } from 'react';
import { SupportedLanguage } from '@/lib/types';
import { countries } from '@/lib/countries';
import { translate } from '@/lib/translations';

interface CountrySelectProps {
  selected: string;
  onChange: (country: string) => void;
  language: SupportedLanguage;
  priorityLanguage?: SupportedLanguage;
}

export default function CountrySelect({ selected, onChange, language, priorityLanguage }: CountrySelectProps) {
  const [search, setSearch] = useState('');

  const sorted = useMemo(() => {
    const lang = priorityLanguage || language;
    const priority = countries.filter(c => c.languages.includes(lang));
    const rest = countries.filter(c => !c.languages.includes(lang));
    return [...priority, ...rest];
  }, [language, priorityLanguage]);

  const filtered = useMemo(() => {
    if (!search) return sorted;
    const q = search.toLowerCase();
    return sorted.filter(c =>
      c.name[language].toLowerCase().includes(q) ||
      c.name['en'].toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q)
    );
  }, [search, sorted, language]);

  return (
    <div className="w-full max-w-sm flex flex-col gap-3">
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder={translate('onboarding.step2.search', language)}
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-teal-500/50 text-base"
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      />
      <div className="max-h-64 overflow-y-auto flex flex-col gap-2 pr-1">
        {filtered.map(country => (
          <button
            key={country.code}
            onClick={() => onChange(country.code)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-150 text-left ${
              selected === country.code
                ? 'bg-teal-500/20 border-teal-400 text-white'
                : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <span className="text-xl">{country.flag}</span>
            <span className="font-medium text-sm">{country.name[language]}</span>
            {selected === country.code && <span className="ml-auto text-teal-400 text-sm">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
