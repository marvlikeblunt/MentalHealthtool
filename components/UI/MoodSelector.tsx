'use client';

import { MoodLevel, SupportedLanguage } from '@/lib/types';
import { translate } from '@/lib/translations';

interface MoodSelectorProps {
  value: MoodLevel;
  onChange: (level: MoodLevel) => void;
  language: SupportedLanguage;
}

const MOODS: { level: MoodLevel; emoji: string; key: string }[] = [
  { level: 1, emoji: '😊', key: 'mood.1' },
  { level: 2, emoji: '😐', key: 'mood.2' },
  { level: 3, emoji: '😔', key: 'mood.3' },
  { level: 4, emoji: '😢', key: 'mood.4' },
  { level: 5, emoji: '🆘', key: 'mood.5' },
];

export default function MoodSelector({ value, onChange, language }: MoodSelectorProps) {
  return (
    <div className="flex flex-col gap-3 w-full max-w-md">
      {MOODS.map(({ level, emoji, key }) => (
        <button
          key={level}
          onClick={() => onChange(level)}
          className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 text-left ${
            value === level
              ? level === 5
                ? 'bg-red-500/20 border-red-400 text-white scale-105'
                : 'bg-teal-500/20 border-teal-400 text-white scale-105'
              : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20'
          }`}
        >
          <span className="text-3xl">{emoji}</span>
          <span className="font-medium text-sm leading-tight">
            {translate(key, language)}
          </span>
          {value === level && (
            <span className="ml-auto text-teal-400">✓</span>
          )}
        </button>
      ))}
    </div>
  );
}
