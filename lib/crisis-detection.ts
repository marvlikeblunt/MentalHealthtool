import { CrisisLevel, CrisisDetectionResult, SupportedLanguage } from './types';

const CRISIS_KEYWORDS: Record<SupportedLanguage, Record<CrisisLevel, string[]>> = {
  fr: {
    critical: [
      'me suicider', 'me tuer', 'mettre fin à ma vie', 'en finir avec la vie',
      'je vais mourir', 'je veux mourir', 'plus envie de vivre', 'veux mourir',
      'sauter dans le vide', 'médicaments pour dormir pour toujours',
      'automutilation', 'me faire du mal', 'me blesser', 'me couper',
    ],
    high: [
      'en finir', 'j\'en peux plus', 'plus la force de continuer',
      'personne ne me regrettera', 'je suis un fardeau', 'sans moi ce serait mieux',
      'pas envie de me réveiller', 'vie ne vaut rien', 'à quoi bon vivre',
      'plus de raison de vivre', 'disparaître', 'ne plus exister',
    ],
    medium: [
      'plus la force', 'épuisé de vivre', 'tout abandonner',
      'envie de tout lâcher', 'ras le bol de tout', 'j\'en ai marre de vivre',
      'souffrance insupportable', 'douleur insupportable',
    ],
    low: [
      'triste', 'seul', 'désespéré', 'anxieux', 'angoissé',
      'déprimé', 'malheureux', 'souffre', 'mal dans ma peau',
    ],
    none: [],
  },
  en: {
    critical: [
      'kill myself', 'end my life', 'take my life', 'suicide',
      'want to die', 'going to die', 'overdose', 'jump off',
      'self-harm', 'cut myself', 'hurt myself', 'harm myself',
      'no reason to live', 'can\'t go on',
    ],
    high: [
      'end it all', 'end it', 'burden to everyone', 'burden to my family',
      'no one would miss me', 'better off without me', 'don\'t want to wake up',
      'life is not worth living', 'disappear forever', 'cease to exist',
      'can\'t take it anymore', 'don\'t want to be here',
    ],
    medium: [
      'give up on everything', 'tired of living', 'can\'t cope',
      'can\'t handle this', 'unbearable pain', 'no hope',
    ],
    low: [
      'sad', 'alone', 'desperate', 'anxious', 'depressed',
      'unhappy', 'suffering', 'struggling',
    ],
    none: [],
  },
  es: {
    critical: [
      'suicidarme', 'matarme', 'quitarme la vida', 'acabar con mi vida',
      'quiero morir', 'voy a morir', 'sobredosis', 'hacerme daño',
      'cortarme', 'lastimarme', 'no quiero vivir',
    ],
    high: [
      'acabar con todo', 'soy una carga', 'nadie me echaría de menos',
      'mejor sin mí', 'no quiero despertar', 'la vida no vale nada',
      'desaparecer', 'no puedo más', 'no aguanto más',
    ],
    medium: [
      'rendirme', 'cansado de vivir', 'no puedo con esto',
      'dolor insoportable', 'sin esperanza',
    ],
    low: [
      'triste', 'solo', 'desesperado', 'ansioso', 'deprimido',
      'infeliz', 'sufriendo',
    ],
    none: [],
  },
  zh: {
    critical: [
      '自杀', '结束生命', '去死', '不想活了', '想死',
      '割腕', '跳楼', '吃药死', '了结生命', '轻生',
    ],
    high: [
      '活着没意思', '不想活', '消失', '没人在乎我',
      '我是累赘', '没有我更好', '不想醒来', '生无可恋',
    ],
    medium: [
      '放弃', '活够了', '撑不下去', '痛苦难忍', '没有希望',
    ],
    low: [
      '难过', '孤独', '绝望', '焦虑', '抑郁', '不开心',
    ],
    none: [],
  },
  ar: {
    critical: [
      'انتحار', 'أقتل نفسي', 'أنهي حياتي', 'أريد أن أموت',
      'لا أريد العيش', 'إيذاء النفس', 'أؤذي نفسي',
    ],
    high: [
      'أنا عبء', 'لا أحد سيفتقدني', 'الحياة لا فائدة منها',
      'لا فائدة من الحياة', 'الاختفاء', 'لا أستطيع الاستمرار',
    ],
    medium: [
      'الاستسلام', 'متعب من الحياة', 'لا أستطيع التحمل',
      'ألم لا يحتمل', 'لا أمل',
    ],
    low: [
      'حزين', 'وحيد', 'يائس', 'قلق', 'مكتئب',
    ],
    none: [],
  },
};

export function detectCrisisLevel(
  message: string,
  language: SupportedLanguage
): CrisisDetectionResult {
  const lowerMessage = message.toLowerCase();
  const keywords = CRISIS_KEYWORDS[language];
  const foundTriggers: string[] = [];
  let highestLevel: CrisisLevel = 'none';

  const levels: CrisisLevel[] = ['critical', 'high', 'medium', 'low'];
  const levelPriority: Record<CrisisLevel, number> = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
    none: 0,
  };

  for (const level of levels) {
    for (const keyword of keywords[level]) {
      if (lowerMessage.includes(keyword.toLowerCase())) {
        foundTriggers.push(keyword);
        if (levelPriority[level] > levelPriority[highestLevel]) {
          highestLevel = level;
        }
      }
    }
  }

  return {
    level: highestLevel,
    triggers: foundTriggers,
    shouldShowBanner: highestLevel === 'high' || highestLevel === 'critical',
    shouldShowHotlines: highestLevel === 'high' || highestLevel === 'critical',
  };
}
