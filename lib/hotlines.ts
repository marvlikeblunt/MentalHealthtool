import { CountryHotlines } from './types';

export const hotlines: CountryHotlines = {
  FR: {
    countryName: {
      fr: 'France',
      en: 'France',
      es: 'Francia',
      zh: '法国',
      ar: 'فرنسا',
    },
    emergencyNumber: '15',
    flag: '🇫🇷',
    hotlines: [
      {
        name: '3114 — Numéro national de prévention du suicide',
        phone: '3114',
        description: 'Ligne nationale de prévention du suicide, disponible 24h/24 et 7j/7',
        available: '24/7',
        type: 'suicide',
      },
      {
        name: 'SOS Amitié',
        phone: '09 72 39 40 50',
        description: 'Écoute bienveillante et confidentielle pour les personnes en détresse',
        available: '24/7',
        type: 'general',
      },
      {
        name: 'Fil Santé Jeunes',
        phone: '0 800 235 236',
        description: 'Écoute gratuite et anonyme pour les jeunes (santé, sexualité, moral)',
        available: '9h-23h, 7j/7',
        type: 'general',
      },
      {
        name: 'SOS Violence Conjugale',
        phone: '3919',
        description: 'Aide aux victimes de violences conjugales et à leurs proches',
        available: '24/7',
        type: 'violence',
      },
      {
        name: 'Enfance en Danger',
        phone: '119',
        description: 'Signalement et aide pour les enfants en danger',
        available: '24/7',
        type: 'children',
      },
    ],
  },
  GF: {
    countryName: {
      fr: 'Guyane française',
      en: 'French Guiana',
      es: 'Guayana Francesa',
      zh: '法属圭亚那',
      ar: 'غيانا الفرنسية',
    },
    emergencyNumber: '15',
    flag: '🇬🇫',
    hotlines: [
      {
        name: '3114 — Prévention suicide',
        phone: '3114',
        description: 'Numéro national, disponible en outre-mer',
        available: '24/7',
        type: 'suicide',
      },
      {
        name: 'Croix-Rouge Écoute',
        phone: '0 800 858 858',
        description: 'Ligne d\'écoute et de soutien psychologique',
        available: '24/7',
        type: 'general',
      },
    ],
  },
  RE: {
    countryName: {
      fr: 'La Réunion',
      en: 'Réunion',
      es: 'Reunión',
      zh: '留尼汪',
      ar: 'لا ريونيون',
    },
    emergencyNumber: '15',
    flag: '🇷🇪',
    hotlines: [
      {
        name: '3114 — Prévention suicide',
        phone: '3114',
        description: 'Numéro national, disponible en outre-mer',
        available: '24/7',
        type: 'suicide',
      },
      {
        name: 'SOS Amitié Réunion',
        phone: '0262 44 09 09',
        description: 'Écoute et soutien psychologique local',
        available: '24/7',
        type: 'general',
      },
    ],
  },
  MQ: {
    countryName: {
      fr: 'Martinique',
      en: 'Martinique',
      es: 'Martinica',
      zh: '马提尼克',
      ar: 'مارتينيك',
    },
    emergencyNumber: '15',
    flag: '🇲🇶',
    hotlines: [
      {
        name: '3114 — Prévention suicide',
        phone: '3114',
        description: 'Numéro national, disponible en outre-mer',
        available: '24/7',
        type: 'suicide',
      },
    ],
  },
  GP: {
    countryName: {
      fr: 'Guadeloupe',
      en: 'Guadeloupe',
      es: 'Guadalupe',
      zh: '瓜德罗普',
      ar: 'غوادلوب',
    },
    emergencyNumber: '15',
    flag: '🇬🇵',
    hotlines: [
      {
        name: '3114 — Prévention suicide',
        phone: '3114',
        description: 'Numéro national, disponible en outre-mer',
        available: '24/7',
        type: 'suicide',
      },
    ],
  },
  BE: {
    countryName: {
      fr: 'Belgique',
      en: 'Belgium',
      es: 'Bélgica',
      zh: '比利时',
      ar: 'بلجيكا',
    },
    emergencyNumber: '112',
    flag: '🇧🇪',
    hotlines: [
      {
        name: 'Centre de Prévention du Suicide',
        phone: '0800 32 123',
        description: 'Écoute et soutien en cas de pensées suicidaires',
        available: '24/7',
        type: 'suicide',
      },
      {
        name: 'Télé-Accueil',
        phone: '107',
        description: 'Ligne d\'écoute bienveillante et confidentielle',
        available: '24/7',
        type: 'general',
      },
    ],
  },
  CH: {
    countryName: {
      fr: 'Suisse',
      en: 'Switzerland',
      es: 'Suiza',
      zh: '瑞士',
      ar: 'سويسرا',
    },
    emergencyNumber: '144',
    flag: '🇨🇭',
    hotlines: [
      {
        name: 'La Main Tendue / Die Dargebotene Hand',
        phone: '143',
        description: 'Écoute psychologique anonyme et gratuite',
        available: '24/7',
        type: 'general',
      },
      {
        name: 'Pro Juventute',
        phone: '147',
        description: 'Aide pour les jeunes en difficulté',
        available: '24/7',
        type: 'children',
      },
    ],
  },
  US: {
    countryName: {
      fr: 'États-Unis',
      en: 'United States',
      es: 'Estados Unidos',
      zh: '美国',
      ar: 'الولايات المتحدة',
    },
    emergencyNumber: '911',
    flag: '🇺🇸',
    hotlines: [
      {
        name: '988 Suicide & Crisis Lifeline',
        phone: '988',
        description: 'Call or text 988 — free, confidential crisis support 24/7',
        available: '24/7',
        type: 'suicide',
      },
      {
        name: 'Crisis Text Line',
        phone: 'Text HOME to 741741',
        description: 'Text-based crisis support, free and confidential',
        available: '24/7',
        type: 'general',
      },
      {
        name: 'SAMHSA National Helpline',
        phone: '1-800-662-4357',
        description: 'Treatment referral and information service (mental health & substance use)',
        available: '24/7',
        type: 'addiction',
      },
    ],
  },
  GB: {
    countryName: {
      fr: 'Royaume-Uni',
      en: 'United Kingdom',
      es: 'Reino Unido',
      zh: '英国',
      ar: 'المملكة المتحدة',
    },
    emergencyNumber: '999',
    flag: '🇬🇧',
    hotlines: [
      {
        name: 'Samaritans',
        phone: '116 123',
        description: 'Free, confidential listening — whatever you\'re going through',
        available: '24/7',
        type: 'general',
      },
      {
        name: 'SHOUT Crisis Text Line',
        phone: 'Text SHOUT to 85258',
        description: 'Free text-based mental health support',
        available: '24/7',
        type: 'general',
      },
      {
        name: 'CALM (Campaign Against Living Miserably)',
        phone: '0800 58 58 58',
        description: 'Support for men feeling low or in crisis',
        available: '17h-midnight',
        type: 'suicide',
      },
    ],
  },
  CA: {
    countryName: {
      fr: 'Canada',
      en: 'Canada',
      es: 'Canadá',
      zh: '加拿大',
      ar: 'كندا',
    },
    emergencyNumber: '911',
    flag: '🇨🇦',
    hotlines: [
      {
        name: 'Talk Suicide Canada',
        phone: '988',
        description: 'Call or text 988 — suicide crisis support, 24/7',
        available: '24/7',
        type: 'suicide',
      },
      {
        name: 'Tel-Aide (francophone)',
        phone: '514-935-1101',
        description: 'Écoute et soutien psychologique en français',
        available: '24/7',
        type: 'general',
      },
      {
        name: 'Kids Help Phone',
        phone: '1-800-668-6868',
        description: 'Support for young people across Canada',
        available: '24/7',
        type: 'children',
      },
    ],
  },
  CN: {
    countryName: {
      fr: 'Chine',
      en: 'China',
      es: 'China',
      zh: '中国',
      ar: 'الصين',
    },
    emergencyNumber: '120',
    flag: '🇨🇳',
    hotlines: [
      {
        name: '北京心理危机研究与干预中心',
        phone: '010-82951332',
        description: '北京自杀研究与预防中心，提供心理危机干预',
        available: '24/7',
        type: 'suicide',
      },
      {
        name: 'Hope 24 Line',
        phone: '400-161-9995',
        description: '心理援助热线，提供情感支持和危机干预',
        available: '24/7',
        type: 'general',
      },
      {
        name: '北京心理危机热线',
        phone: '010-82951332',
        description: '专业心理健康支持热线',
        available: '24/7',
        type: 'general',
      },
    ],
  },
  ES: {
    countryName: {
      fr: 'Espagne',
      en: 'Spain',
      es: 'España',
      zh: '西班牙',
      ar: 'إسبانيا',
    },
    emergencyNumber: '112',
    flag: '🇪🇸',
    hotlines: [
      {
        name: 'Teléfono de la Esperanza',
        phone: '717 003 717',
        description: 'Apoyo emocional y prevención del suicidio, disponible las 24h',
        available: '24/7',
        type: 'suicide',
      },
      {
        name: 'Línea 024 — Conducta Suicida',
        phone: '024',
        description: 'Línea de atención a la conducta suicida del Ministerio de Sanidad',
        available: '24/7',
        type: 'suicide',
      },
    ],
  },
  MX: {
    countryName: {
      fr: 'Mexique',
      en: 'Mexico',
      es: 'México',
      zh: '墨西哥',
      ar: 'المكسيك',
    },
    emergencyNumber: '911',
    flag: '🇲🇽',
    hotlines: [
      {
        name: 'SAPTEL',
        phone: '55 5259-8121',
        description: 'Sistema de Atención Psicológica Telefónica — apoyo emocional 24/7',
        available: '24/7',
        type: 'general',
      },
      {
        name: 'Línea de la Vida',
        phone: '800 911 2000',
        description: 'Atención a adicciones y salud mental, gratuita y confidencial',
        available: '24/7',
        type: 'addiction',
      },
    ],
  },
  AR: {
    countryName: {
      fr: 'Argentine',
      en: 'Argentina',
      es: 'Argentina',
      zh: '阿根廷',
      ar: 'الأرجنتين',
    },
    emergencyNumber: '911',
    flag: '🇦🇷',
    hotlines: [
      {
        name: 'Centro de Asistencia al Suicida (CAS)',
        phone: '135',
        description: 'Ayuda gratuita y confidencial para personas con ideas suicidas',
        available: '24/7',
        type: 'suicide',
      },
    ],
  },
  CO: {
    countryName: {
      fr: 'Colombie',
      en: 'Colombia',
      es: 'Colombia',
      zh: '哥伦比亚',
      ar: 'كولومبيا',
    },
    emergencyNumber: '123',
    flag: '🇨🇴',
    hotlines: [
      {
        name: 'Línea 106',
        phone: '106',
        description: 'Apoyo psicosocial, orientación en crisis y salud mental',
        available: '24/7',
        type: 'general',
      },
    ],
  },
  BR: {
    countryName: {
      fr: 'Brésil',
      en: 'Brazil',
      es: 'Brasil',
      zh: '巴西',
      ar: 'البرازيل',
    },
    emergencyNumber: '192',
    flag: '🇧🇷',
    hotlines: [
      {
        name: 'CVV — Centro de Valorização da Vida',
        phone: '188',
        description: 'Apoio emocional e prevenção do suicídio, gratuito e sigiloso',
        available: '24/7',
        type: 'suicide',
      },
    ],
  },
  IN: {
    countryName: {
      fr: 'Inde',
      en: 'India',
      es: 'India',
      zh: '印度',
      ar: 'الهند',
    },
    emergencyNumber: '112',
    flag: '🇮🇳',
    hotlines: [
      {
        name: 'iCall',
        phone: '9152987821',
        description: 'Psychosocial support through counselling and referrals',
        available: 'Mon-Sat 8am-10pm',
        type: 'general',
      },
      {
        name: 'Vandrevala Foundation',
        phone: '1860 2662 345',
        description: '24/7 free mental health helpline and crisis support',
        available: '24/7',
        type: 'general',
      },
    ],
  },
  SA: {
    countryName: {
      fr: 'Arabie Saoudite',
      en: 'Saudi Arabia',
      es: 'Arabia Saudita',
      zh: '沙特阿拉伯',
      ar: 'المملكة العربية السعودية',
    },
    emergencyNumber: '911',
    flag: '🇸🇦',
    hotlines: [
      {
        name: 'خط مساعدة الصحة النفسية',
        phone: '920033360',
        description: 'خط دعم الصحة النفسية المتخصص',
        available: '24/7',
        type: 'general',
      },
    ],
  },
  EG: {
    countryName: {
      fr: 'Égypte',
      en: 'Egypt',
      es: 'Egipto',
      zh: '埃及',
      ar: 'مصر',
    },
    emergencyNumber: '123',
    flag: '🇪🇬',
    hotlines: [
      {
        name: 'Befrienders Cairo',
        phone: '762 2381',
        description: 'دعم عاطفي للأشخاص في أزمة أو يعانون من أفكار انتحارية',
        available: '24/7',
        type: 'suicide',
      },
    ],
  },
  MA: {
    countryName: {
      fr: 'Maroc',
      en: 'Morocco',
      es: 'Marruecos',
      zh: '摩洛哥',
      ar: 'المغرب',
    },
    emergencyNumber: '15',
    flag: '🇲🇦',
    hotlines: [
      {
        name: 'SOS Détresse',
        phone: '0801 004 774',
        description: 'Écoute et soutien psychologique, gratuit et confidentiel',
        available: '24/7',
        type: 'general',
      },
    ],
  },
  DZ: {
    countryName: {
      fr: 'Algérie',
      en: 'Algeria',
      es: 'Argelia',
      zh: '阿尔及利亚',
      ar: 'الجزائر',
    },
    emergencyNumber: '14',
    flag: '🇩🇿',
    hotlines: [
      {
        name: 'Numéro vert santé mentale',
        phone: '3377',
        description: 'Ligne d\'aide à la santé mentale (si disponible)',
        available: '9h-17h',
        type: 'general',
      },
      {
        name: 'Urgences médicales',
        phone: '14',
        description: 'SAMU — urgences médicales nationales',
        available: '24/7',
        type: 'general',
      },
    ],
  },
  DE: {
    countryName: {
      fr: 'Allemagne',
      en: 'Germany',
      es: 'Alemania',
      zh: '德国',
      ar: 'ألمانيا',
    },
    emergencyNumber: '112',
    flag: '🇩🇪',
    hotlines: [
      {
        name: 'Telefonseelsorge',
        phone: '0800 111 0 111',
        description: 'Kostenlose Krisenhotline — seelsorgerliche Begleitung',
        available: '24/7',
        type: 'general',
      },
      {
        name: 'Telefonseelsorge (alternative)',
        phone: '0800 111 0 222',
        description: 'Zweite Krisenhotline, kostenlos und anonym',
        available: '24/7',
        type: 'general',
      },
    ],
  },
};

export const internationalResources = [
  {
    name: 'Befrienders Worldwide',
    url: 'https://www.befrienders.org',
    description: 'International network of crisis support centers',
  },
  {
    name: 'IASP Crisis Centers',
    url: 'https://www.iasp.info/resources/Crisis_Centres/',
    description: 'International Association for Suicide Prevention — worldwide directory',
  },
];

export function getCountriesByLanguage(language: string): string[] {
  const languageToCountries: Record<string, string[]> = {
    fr: ['FR', 'BE', 'CH', 'CA', 'GF', 'RE', 'MQ', 'GP', 'MA', 'DZ'],
    en: ['US', 'GB', 'CA', 'IN', 'AU'],
    es: ['ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC'],
    zh: ['CN'],
    ar: ['SA', 'EG', 'MA', 'DZ'],
  };
  return languageToCountries[language] || [];
}
