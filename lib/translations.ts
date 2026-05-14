import { SupportedLanguage } from './types';

type Translations = {
  [key: string]: Record<SupportedLanguage, string>;
};

export const t: Translations = {
  // Onboarding
  'onboarding.welcome': {
    fr: 'Tu n\'es pas seul(e).',
    en: 'You are not alone.',
    es: 'No estás solo/a.',
    zh: '你并不孤单。',
    ar: 'أنت لست وحدك.',
  },
  'onboarding.subtitle': {
    fr: 'Je suis là pour t\'écouter, sans jugement, à tout moment.',
    en: 'I\'m here to listen, without judgment, whenever you need.',
    es: 'Estoy aquí para escucharte, sin juicio, en todo momento.',
    zh: '我随时在这里倾听你，不加评判。',
    ar: 'أنا هنا للاستماع إليك، بدون حكم، في أي وقت.',
  },
  'onboarding.step1.title': {
    fr: 'Quelle langue préfères-tu ?',
    en: 'Which language do you prefer?',
    es: '¿Qué idioma prefieres?',
    zh: '你更喜欢哪种语言？',
    ar: 'أي لغة تفضل؟',
  },
  'onboarding.step2.title': {
    fr: 'Dans quel pays es-tu ?',
    en: 'Which country are you in?',
    es: '¿En qué país estás?',
    zh: '你在哪个国家？',
    ar: 'في أي دولة أنت؟',
  },
  'onboarding.step2.subtitle': {
    fr: 'Cela nous permettra de t\'afficher les ressources d\'aide locales.',
    en: 'This allows us to show you local support resources.',
    es: 'Esto nos permite mostrarte recursos de ayuda locales.',
    zh: '这将帮助我们为你显示当地支持资源。',
    ar: 'هذا يتيح لنا عرض موارد الدعم المحلية لك.',
  },
  'onboarding.step2.search': {
    fr: 'Rechercher un pays...',
    en: 'Search for a country...',
    es: 'Buscar un país...',
    zh: '搜索国家...',
    ar: 'ابحث عن دولة...',
  },
  'onboarding.step3.title': {
    fr: 'Comment te sens-tu en ce moment ?',
    en: 'How are you feeling right now?',
    es: '¿Cómo te sientes ahora mismo?',
    zh: '你现在感觉怎么样？',
    ar: 'كيف تشعر الآن؟',
  },
  'onboarding.step3.subtitle': {
    fr: 'Il n\'y a pas de bonne ou mauvaise réponse. Sois honnête(e) avec toi-même.',
    en: 'There\'s no right or wrong answer. Be honest with yourself.',
    es: 'No hay respuesta correcta o incorrecta. Sé honesto/a contigo mismo/a.',
    zh: '没有对错之分。对自己诚实。',
    ar: 'لا توجد إجابة صحيحة أو خاطئة. كن صادقاً مع نفسك.',
  },
  'onboarding.start': {
    fr: 'Commencer la conversation',
    en: 'Start the conversation',
    es: 'Iniciar la conversación',
    zh: '开始对话',
    ar: 'ابدأ المحادثة',
  },
  'onboarding.back': {
    fr: 'Retour',
    en: 'Back',
    es: 'Volver',
    zh: '返回',
    ar: 'رجوع',
  },
  // Mood levels
  'mood.1': {
    fr: 'Je vais bien / juste curieux(se)',
    en: 'I\'m doing well / just curious',
    es: 'Estoy bien / solo curioso/a',
    zh: '我很好 / 只是好奇',
    ar: 'أنا بخير / فضولي فقط',
  },
  'mood.2': {
    fr: 'Ça pourrait aller mieux',
    en: 'It could be better',
    es: 'Podría estar mejor',
    zh: '可以更好',
    ar: 'يمكن أن يكون أفضل',
  },
  'mood.3': {
    fr: 'Je traverse un moment difficile',
    en: 'I\'m going through a tough time',
    es: 'Estoy pasando un momento difícil',
    zh: '我正在经历困难时期',
    ar: 'أمر بوقت عصيب',
  },
  'mood.4': {
    fr: 'Je souffre beaucoup',
    en: 'I\'m suffering a lot',
    es: 'Estoy sufriendo mucho',
    zh: '我非常痛苦',
    ar: 'أعاني كثيراً',
  },
  'mood.5': {
    fr: "J'ai besoin d'aide urgente",
    en: 'I need urgent help',
    es: 'Necesito ayuda urgente',
    zh: '我需要紧急帮助',
    ar: 'أحتاج مساعدة عاجلة',
  },
  // Chat interface
  'chat.placeholder': {
    fr: 'Écris ce que tu ressens...',
    en: 'Write what you feel...',
    es: 'Escribe lo que sientes...',
    zh: '写下你的感受...',
    ar: 'اكتب ما تشعر به...',
  },
  'chat.send': {
    fr: 'Envoyer',
    en: 'Send',
    es: 'Enviar',
    zh: '发送',
    ar: 'إرسال',
  },
  'chat.emergency': {
    fr: 'Urgence',
    en: 'Emergency',
    es: 'Urgencia',
    zh: '紧急',
    ar: 'طوارئ',
  },
  'chat.typing': {
    fr: 'En train d\'écrire...',
    en: 'Typing...',
    es: 'Escribiendo...',
    zh: '正在输入...',
    ar: 'يكتب...',
  },
  // Welcome messages
  'welcome.mood1': {
    fr: 'Bonjour ! Je suis heureux(se) de te voir ici. Comment puis-je t\'accompagner aujourd\'hui ?',
    en: 'Hello! I\'m glad you\'re here. How can I support you today?',
    es: '¡Hola! Me alegra que estés aquí. ¿Cómo puedo ayudarte hoy?',
    zh: '你好！很高兴你在这里。今天我能怎么帮助你？',
    ar: 'مرحباً! يسعدني وجودك هنا. كيف يمكنني دعمك اليوم؟',
  },
  'welcome.mood2': {
    fr: 'Bonjour. Je suis là pour toi. Dis-moi, qu\'est-ce qui ne va pas comme tu le voudrais en ce moment ?',
    en: 'Hello. I\'m here for you. Tell me, what\'s not going the way you\'d like right now?',
    es: 'Hola. Estoy aquí para ti. Dime, ¿qué no va como te gustaría ahora mismo?',
    zh: '你好。我在这里陪伴你。告诉我，现在什么事情不如你所愿？',
    ar: 'مرحباً. أنا هنا من أجلك. أخبرني، ما الذي لا يسير كما تريد الآن؟',
  },
  'welcome.mood3': {
    fr: 'Je suis là, et je t\'entends. Tu traverses un moment difficile, et c\'est tout à fait normal d\'en avoir besoin. Qu\'est-ce qui se passe ?',
    en: 'I\'m here, and I hear you. You\'re going through a tough time, and it\'s completely okay to need support. What\'s going on?',
    es: 'Estoy aquí y te escucho. Estás pasando por un momento difícil, y está bien necesitar apoyo. ¿Qué está pasando?',
    zh: '我在这里，我听到你了。你正在经历困难时期，需要支持是完全正常的。发生了什么？',
    ar: 'أنا هنا، وأسمعك. أنت تمر بوقت عصيب، ومن الطبيعي تماماً أن تحتاج دعماً. ماذا يحدث؟',
  },
  'welcome.mood4': {
    fr: 'Je te vois, et ta douleur est réelle. Tu n\'es pas seul(e) dans cette souffrance. Prends le temps de me dire ce que tu vis...',
    en: 'I see you, and your pain is real. You\'re not alone in this suffering. Take your time to tell me what you\'re going through...',
    es: 'Te veo, y tu dolor es real. No estás solo/a en este sufrimiento. Tómate el tiempo para decirme lo que estás viviendo...',
    zh: '我看见你了，你的痛苦是真实的。在这种痛苦中你并不孤单。慢慢告诉我你正在经历什么...',
    ar: 'أراك، وألمك حقيقي. أنت لست وحدك في هذا الألم. خذ وقتك لتخبرني بما تمر به...',
  },
  'welcome.mood5': {
    fr: 'Je t\'entends, et je suis là. Tu as eu le courage de chercher de l\'aide, c\'est important. Avant tout, sache que des professionnels peuvent t\'aider maintenant. Veux-tu voir les numéros d\'urgence de ton pays ?',
    en: 'I hear you, and I\'m here. You had the courage to seek help, and that matters. First of all, know that professionals can help you right now. Would you like to see the emergency numbers for your country?',
    es: 'Te escucho y estoy aquí. Tuviste el valor de buscar ayuda, eso es importante. Antes que nada, sabe que hay profesionales que pueden ayudarte ahora. ¿Quieres ver los números de emergencia de tu país?',
    zh: '我听到你了，我在这里。你有勇气寻求帮助，这很重要。首先，要知道现在有专业人员可以帮助你。你想看看你所在国家的紧急电话吗？',
    ar: 'أسمعك، وأنا هنا. لقد كان لديك الشجاعة لطلب المساعدة، وهذا مهم. قبل كل شيء، اعلم أن متخصصين يمكنهم مساعدتك الآن. هل تريد رؤية أرقام الطوارئ لبلدك؟',
  },
  // Emergency page
  'emergency.title': {
    fr: 'Lignes d\'urgence',
    en: 'Emergency Lines',
    es: 'Líneas de Emergencia',
    zh: '紧急热线',
    ar: 'خطوط الطوارئ',
  },
  'emergency.subtitle': {
    fr: 'Appeler est un acte de courage. Ces personnes sont là pour toi, gratuitement et sans jugement.',
    en: 'Calling is an act of courage. These people are there for you, for free and without judgment.',
    es: 'Llamar es un acto de valentía. Estas personas están ahí para ti, gratis y sin juicio.',
    zh: '打电话是一种勇气的体现。这些人为你提供免费且不带评判的支持。',
    ar: 'الاتصال هو عمل شجاعة. هؤلاء الأشخاص هنا من أجلك، مجاناً وبدون حكم.',
  },
  'emergency.call': {
    fr: 'Appeler',
    en: 'Call',
    es: 'Llamar',
    zh: '拨打',
    ar: 'اتصل',
  },
  'emergency.available': {
    fr: 'Disponible',
    en: 'Available',
    es: 'Disponible',
    zh: '可用时间',
    ar: 'متاح',
  },
  'emergency.back': {
    fr: 'Retour au chat',
    en: 'Back to chat',
    es: 'Volver al chat',
    zh: '返回聊天',
    ar: 'العودة إلى المحادثة',
  },
  'emergency.international': {
    fr: 'Ressources internationales',
    en: 'International resources',
    es: 'Recursos internacionales',
    zh: '国际资源',
    ar: 'الموارد الدولية',
  },
  'emergency.no_country': {
    fr: 'Aucune ressource trouvée pour ce pays. Voici les ressources internationales :',
    en: 'No resources found for this country. Here are international resources:',
    es: 'No se encontraron recursos para este país. Aquí están los recursos internacionales:',
    zh: '未找到该国家的资源。以下是国际资源：',
    ar: 'لم يتم العثور على موارد لهذا البلد. إليك الموارد الدولية:',
  },
  // Crisis banner
  'crisis.banner.high': {
    fr: 'Si tu es en danger, appelle maintenant :',
    en: 'If you are in danger, call now:',
    es: 'Si estás en peligro, llama ahora:',
    zh: '如果你处于危险中，立即拨打：',
    ar: 'إذا كنت في خطر، اتصل الآن:',
  },
  'crisis.banner.critical': {
    fr: 'Tu n\'es pas seul(e). De l\'aide est disponible maintenant.',
    en: 'You are not alone. Help is available right now.',
    es: 'No estás solo/a. Hay ayuda disponible ahora mismo.',
    zh: '你并不孤单。现在就有帮助可用。',
    ar: 'أنت لست وحدك. المساعدة متاحة الآن.',
  },
  'crisis.see_hotlines': {
    fr: 'Voir les lignes d\'aide',
    en: 'See help lines',
    es: 'Ver líneas de ayuda',
    zh: '查看帮助热线',
    ar: 'انظر خطوط المساعدة',
  },
  // Disclaimer
  'disclaimer': {
    fr: 'Cet outil d\'aide ne remplace pas une consultation avec un professionnel de santé mentale qualifié. En cas d\'urgence vitale, appelez immédiatement les services d\'urgence de votre pays.',
    en: 'This support tool does not replace a consultation with a qualified mental health professional. In case of a life-threatening emergency, immediately call your country\'s emergency services.',
    es: 'Esta herramienta de ayuda no reemplaza una consulta con un profesional de salud mental cualificado. En caso de emergencia vital, llame inmediatamente a los servicios de emergencia de su país.',
    zh: '此支持工具不能替代与合格心理健康专业人员的咨询。如遇危及生命的紧急情况，请立即拨打您所在国家的紧急服务电话。',
    ar: 'هذه الأداة لا تحل محل استشارة مع متخصص مؤهل في الصحة النفسية. في حالة الطوارئ التي تهدد الحياة، اتصل فوراً بخدمات الطوارئ في بلدك.',
  },
  // Hotline types
  'type.suicide': {
    fr: 'Prévention suicide',
    en: 'Suicide prevention',
    es: 'Prevención del suicidio',
    zh: '自杀预防',
    ar: 'الوقاية من الانتحار',
  },
  'type.violence': {
    fr: 'Violence',
    en: 'Violence',
    es: 'Violencia',
    zh: '暴力',
    ar: 'العنف',
  },
  'type.addiction': {
    fr: 'Addictions',
    en: 'Addictions',
    es: 'Adicciones',
    zh: '成瘾',
    ar: 'الإدمان',
  },
  'type.general': {
    fr: 'Écoute générale',
    en: 'General support',
    es: 'Apoyo general',
    zh: '综合支持',
    ar: 'دعم عام',
  },
  'type.children': {
    fr: 'Enfants / Jeunes',
    en: 'Children / Youth',
    es: 'Niños / Jóvenes',
    zh: '儿童 / 青少年',
    ar: 'الأطفال / الشباب',
  },
};

export function translate(key: string, language: SupportedLanguage): string {
  return t[key]?.[language] ?? t[key]?.['en'] ?? key;
}

export function isRTL(language: SupportedLanguage): boolean {
  return language === 'ar';
}
