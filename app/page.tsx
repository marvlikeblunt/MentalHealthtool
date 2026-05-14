'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { SupportedLanguage, MoodLevel } from '@/lib/types';
import { translate } from '@/lib/translations';
import LanguageSelect from '@/components/Onboarding/LanguageSelect';
import CountrySelect from '@/components/Onboarding/CountrySelect';
import MoodSelector from '@/components/UI/MoodSelector';
import Disclaimer from '@/components/UI/Disclaimer';

type Step = 1 | 2 | 3;

export default function OnboardingPage() {
  const router = useRouter();
  const { language, setLanguage, country, setCountry, moodLevel, setMoodLevel, setOnboardingComplete } = useUser();
  const [step, setStep] = useState<Step>(1);

  const handleLanguageSelect = (lang: SupportedLanguage) => {
    setLanguage(lang);
  };

  const handleNext = () => {
    if (step < 3) {
      setStep((s) => (s + 1) as Step);
    } else {
      handleStart();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => (s - 1) as Step);
    }
  };

  const handleMoodSelect = (level: MoodLevel) => {
    setMoodLevel(level);
    if (level === 5) {
      router.push('/urgence');
      return;
    }
  };

  const handleStart = () => {
    setOnboardingComplete(true);
    router.push('/chat');
  };

  const isRTL = language === 'ar';

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="w-full max-w-md flex flex-col items-center gap-8">
        {/* Logo & Title */}
        <div className="text-center">
          <div className="text-6xl mb-4">🫂</div>
          <h1 className="text-3xl font-extrabold text-white mb-2">MindCare</h1>
          <p className="text-teal-300 font-semibold text-lg">
            {translate('onboarding.welcome', language)}
          </p>
          <p className="text-white/50 text-sm mt-1 max-w-xs mx-auto leading-relaxed">
            {translate('onboarding.subtitle', language)}
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s === step ? 'w-8 bg-teal-400' : s < step ? 'w-4 bg-teal-600' : 'w-4 bg-white/20'
              }`}
            />
          ))}
        </div>

        {/* Step content */}
        <div className="w-full flex flex-col items-center gap-6 animate-fade-slide-up">
          {step === 1 && (
            <>
              <h2 className="text-white font-bold text-xl text-center">
                {translate('onboarding.step1.title', language)}
              </h2>
              <LanguageSelect selected={language} onChange={handleLanguageSelect} />
            </>
          )}

          {step === 2 && (
            <>
              <div className="text-center">
                <h2 className="text-white font-bold text-xl">
                  {translate('onboarding.step2.title', language)}
                </h2>
                <p className="text-white/50 text-sm mt-1">
                  {translate('onboarding.step2.subtitle', language)}
                </p>
              </div>
              <CountrySelect
                selected={country}
                onChange={setCountry}
                language={language}
                priorityLanguage={language}
              />
            </>
          )}

          {step === 3 && (
            <>
              <div className="text-center">
                <h2 className="text-white font-bold text-xl">
                  {translate('onboarding.step3.title', language)}
                </h2>
                <p className="text-white/50 text-sm mt-1 max-w-xs">
                  {translate('onboarding.step3.subtitle', language)}
                </p>
              </div>
              <MoodSelector
                value={moodLevel}
                onChange={handleMoodSelect}
                language={language}
              />
            </>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="flex flex-col gap-3 w-full max-w-sm">
          {step < 3 ? (
            <button
              onClick={handleNext}
              className="w-full py-4 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-base transition-all duration-200 shadow-lg hover:shadow-teal-500/25 active:scale-95"
            >
              {step === 1
                ? '→ ' + translate('onboarding.step2.title', language)
                : '→ ' + translate('onboarding.step3.title', language)}
            </button>
          ) : (
            moodLevel !== 5 && (
              <button
                onClick={handleStart}
                className="w-full py-4 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-base transition-all duration-200 shadow-lg hover:shadow-teal-500/25 active:scale-95"
              >
                {translate('onboarding.start', language)}
              </button>
            )
          )}

          {step > 1 && (
            <button
              onClick={handleBack}
              className="w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white font-medium text-sm transition-all duration-200"
            >
              ← {translate('onboarding.back', language)}
            </button>
          )}
        </div>

        <Disclaimer />
      </div>
    </div>
  );
}
