export type SupportedLanguage = 'fr' | 'en' | 'es' | 'zh' | 'ar';

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export type CrisisLevel = 'none' | 'low' | 'medium' | 'high' | 'critical';

export type HotlineType = 'suicide' | 'violence' | 'addiction' | 'general' | 'children';

export interface Hotline {
  name: string;
  phone: string;
  description: string;
  available: string;
  type: HotlineType;
}

export interface CountryHotlineData {
  countryName: Record<SupportedLanguage, string>;
  emergencyNumber: string;
  flag: string;
  hotlines: Hotline[];
}

export type CountryHotlines = Record<string, CountryHotlineData>;

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  crisisLevel?: CrisisLevel;
}

export interface UserSession {
  language: SupportedLanguage;
  country: string;
  moodLevel: MoodLevel;
  messages: Message[];
}

export interface CrisisDetectionResult {
  level: CrisisLevel;
  triggers: string[];
  shouldShowBanner: boolean;
  shouldShowHotlines: boolean;
}

export interface ChatRequest {
  message: string;
  language: SupportedLanguage;
  country: string;
  moodLevel: MoodLevel;
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
}
