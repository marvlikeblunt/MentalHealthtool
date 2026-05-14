'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SupportedLanguage, MoodLevel, Message, UserSession } from '@/lib/types';

interface UserContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  country: string;
  setCountry: (country: string) => void;
  moodLevel: MoodLevel;
  setMoodLevel: (level: MoodLevel) => void;
  messages: Message[];
  addMessage: (message: Message) => void;
  clearMessages: () => void;
  onboardingComplete: boolean;
  setOnboardingComplete: (v: boolean) => void;
  isRTL: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<SupportedLanguage>('fr');
  const [country, setCountryState] = useState<string>('FR');
  const [moodLevel, setMoodLevelState] = useState<MoodLevel>(1);
  const [messages, setMessages] = useState<Message[]>([]);
  const [onboardingComplete, setOnboardingCompleteState] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('userSession');
      if (saved) {
        try {
          const session: UserSession = JSON.parse(saved);
          setLanguageState(session.language);
          setCountryState(session.country);
          setMoodLevelState(session.moodLevel);
          setMessages(session.messages.map(m => ({ ...m, timestamp: new Date(m.timestamp) })));
          setOnboardingCompleteState(true);
        } catch {}
      }
    }
  }, []);

  const saveSession = (session: Partial<UserSession>) => {
    if (typeof window !== 'undefined') {
      const current = {
        language,
        country,
        moodLevel,
        messages,
        ...session,
      };
      sessionStorage.setItem('userSession', JSON.stringify(current));
    }
  };

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
    saveSession({ language: lang });
  };

  const setCountry = (c: string) => {
    setCountryState(c);
    saveSession({ country: c });
  };

  const setMoodLevel = (level: MoodLevel) => {
    setMoodLevelState(level);
    saveSession({ moodLevel: level });
  };

  const setOnboardingComplete = (v: boolean) => {
    setOnboardingCompleteState(v);
  };

  const addMessage = (message: Message) => {
    setMessages(prev => {
      const updated = [...prev, message];
      saveSession({ messages: updated });
      return updated;
    });
  };

  const clearMessages = () => {
    setMessages([]);
    saveSession({ messages: [] });
  };

  const isRTL = language === 'ar';

  return (
    <UserContext.Provider
      value={{
        language,
        setLanguage,
        country,
        setCountry,
        moodLevel,
        setMoodLevel,
        messages,
        addMessage,
        clearMessages,
        onboardingComplete,
        setOnboardingComplete,
        isRTL,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
