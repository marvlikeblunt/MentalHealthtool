import { SupportedLanguage } from './types';

export interface Country {
  code: string;
  name: Record<SupportedLanguage, string>;
  flag: string;
  languages: SupportedLanguage[];
}

export const countries: Country[] = [
  { code: 'FR', name: { fr: 'France', en: 'France', es: 'Francia', zh: '法国', ar: 'فرنسا' }, flag: '🇫🇷', languages: ['fr'] },
  { code: 'BE', name: { fr: 'Belgique', en: 'Belgium', es: 'Bélgica', zh: '比利时', ar: 'بلجيكا' }, flag: '🇧🇪', languages: ['fr'] },
  { code: 'CH', name: { fr: 'Suisse', en: 'Switzerland', es: 'Suiza', zh: '瑞士', ar: 'سويسرا' }, flag: '🇨🇭', languages: ['fr'] },
  { code: 'CA', name: { fr: 'Canada', en: 'Canada', es: 'Canadá', zh: '加拿大', ar: 'كندا' }, flag: '🇨🇦', languages: ['fr', 'en'] },
  { code: 'GF', name: { fr: 'Guyane française', en: 'French Guiana', es: 'Guayana Francesa', zh: '法属圭亚那', ar: 'غيانا الفرنسية' }, flag: '🇬🇫', languages: ['fr'] },
  { code: 'RE', name: { fr: 'La Réunion', en: 'Réunion', es: 'Reunión', zh: '留尼汪', ar: 'لا ريونيون' }, flag: '🇷🇪', languages: ['fr'] },
  { code: 'MQ', name: { fr: 'Martinique', en: 'Martinique', es: 'Martinica', zh: '马提尼克', ar: 'مارتينيك' }, flag: '🇲🇶', languages: ['fr'] },
  { code: 'GP', name: { fr: 'Guadeloupe', en: 'Guadeloupe', es: 'Guadalupe', zh: '瓜德罗普', ar: 'غوادلوب' }, flag: '🇬🇵', languages: ['fr'] },
  { code: 'MA', name: { fr: 'Maroc', en: 'Morocco', es: 'Marruecos', zh: '摩洛哥', ar: 'المغرب' }, flag: '🇲🇦', languages: ['fr', 'ar'] },
  { code: 'DZ', name: { fr: 'Algérie', en: 'Algeria', es: 'Argelia', zh: '阿尔及ليا', ar: 'الجزائر' }, flag: '🇩🇿', languages: ['fr', 'ar'] },
  { code: 'US', name: { fr: 'États-Unis', en: 'United States', es: 'Estados Unidos', zh: '美国', ar: 'الولايات المتحدة' }, flag: '🇺🇸', languages: ['en'] },
  { code: 'GB', name: { fr: 'Royaume-Uni', en: 'United Kingdom', es: 'Reino Unido', zh: '英国', ar: 'المملكة المتحدة' }, flag: '🇬🇧', languages: ['en'] },
  { code: 'IN', name: { fr: 'Inde', en: 'India', es: 'India', zh: '印度', ar: 'الهند' }, flag: '🇮🇳', languages: ['en'] },
  { code: 'ES', name: { fr: 'Espagne', en: 'Spain', es: 'España', zh: '西班牙', ar: 'إسبانيا' }, flag: '🇪🇸', languages: ['es'] },
  { code: 'MX', name: { fr: 'Mexique', en: 'Mexico', es: 'México', zh: '墨西哥', ar: 'المكسيك' }, flag: '🇲🇽', languages: ['es'] },
  { code: 'AR', name: { fr: 'Argentine', en: 'Argentina', es: 'Argentina', zh: '阿根廷', ar: 'الأرجنتين' }, flag: '🇦🇷', languages: ['es'] },
  { code: 'CO', name: { fr: 'Colombie', en: 'Colombia', es: 'Colombia', zh: '哥伦比亚', ar: 'كولومبيا' }, flag: '🇨🇴', languages: ['es'] },
  { code: 'CN', name: { fr: 'Chine', en: 'China', es: 'China', zh: '中国', ar: 'الصين' }, flag: '🇨🇳', languages: ['zh'] },
  { code: 'SA', name: { fr: 'Arabie Saoudite', en: 'Saudi Arabia', es: 'Arabia Saudita', zh: '沙特阿拉伯', ar: 'المملكة العربية السعودية' }, flag: '🇸🇦', languages: ['ar'] },
  { code: 'EG', name: { fr: 'Égypte', en: 'Egypt', es: 'Egipto', zh: '埃及', ar: 'مصر' }, flag: '🇪🇬', languages: ['ar'] },
  { code: 'BR', name: { fr: 'Brésil', en: 'Brazil', es: 'Brasil', zh: '巴西', ar: 'البرازيل' }, flag: '🇧🇷', languages: [] },
  { code: 'DE', name: { fr: 'Allemagne', en: 'Germany', es: 'Alemania', zh: '德国', ar: 'ألمانيا' }, flag: '🇩🇪', languages: [] },
];
