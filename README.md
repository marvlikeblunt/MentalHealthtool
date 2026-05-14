# MindCare — Agent conversationnel d'aide à la santé mentale

Un agent conversationnel bienveillant et professionnel pour accompagner les personnes en difficulté, disponible en 5 langues avec des ressources d'urgence localisées.

## Fonctionnalités

- **5 langues** : Français, English, Español, 中文, العربية (avec support RTL)
- **Onboarding en 3 étapes** : Langue → Pays → Évaluation d'humeur
- **IA empathique** : Powered by Claude (Anthropic), avec un prompt système de psychologue bienveillant
- **Détection de crise** : Analyse en temps réel des messages avec affichage de bannières d'alerte
- **Annuaire d'urgence** : Numéros d'aide par pays, cliquables directement (tel:)
- **Streaming** : Réponses fluides en temps réel via SSE
- **Dark mode** : Interface apaisante par défaut
- **Mobile-first** : Optimisé pour les smartphones

## Installation

```bash
git clone <repo>
cd mental-health-chatbot
npm install
```

Configurer la clé API :
```bash
cp .env.example .env.local
# Editer .env.local et ajouter votre clé Anthropic
ANTHROPIC_API_KEY=sk-ant-...
```

Lancer le serveur de développement :
```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## Déploiement sur Vercel

1. Pusher le code sur GitHub
2. Importer le projet sur [vercel.com](https://vercel.com)
3. Ajouter la variable d'environnement `ANTHROPIC_API_KEY` dans les settings Vercel
4. Déployer

## Ajouter un pays et ses numéros d'urgence

Éditer `/lib/hotlines.ts` et ajouter une entrée dans l'objet `hotlines` :

```typescript
NL: {
  countryName: {
    fr: 'Pays-Bas',
    en: 'Netherlands',
    es: 'Países Bajos',
    zh: '荷兰',
    ar: 'هولندا',
  },
  emergencyNumber: '112',
  flag: '🇳🇱',
  hotlines: [
    {
      name: '113 Zelfmoordpreventie',
      phone: '0800-0113',
      description: 'Hulp bij suïcidale gedachten, gratis en anoniem',
      available: '24/7',
      type: 'suicide',
    },
  ],
},
```

Puis ajouter le pays dans `/lib/countries.ts` :

```typescript
{ 
  code: 'NL', 
  name: { fr: 'Pays-Bas', en: 'Netherlands', es: 'Países Bajos', zh: '荷兰', ar: 'هولندا' }, 
  flag: '🇳🇱', 
  languages: [] 
},
```

## Ajouter une langue

1. Ajouter le code dans le type `SupportedLanguage` dans `/lib/types.ts`
2. Ajouter les traductions dans `/lib/translations.ts` pour chaque clé
3. Ajouter les mots-clés de crise dans `/lib/crisis-detection.ts`
4. Ajouter la langue dans le composant `LanguageSelect`
5. Adapter `getSystemPrompt()` si nécessaire

## Architecture

```
/app
  /api/chat/route.ts    → Streaming API (Anthropic SDK)
  /page.tsx             → Onboarding (3 étapes)
  /chat/page.tsx        → Interface de conversation
  /urgence/page.tsx     → Annuaire des lignes d'urgence
  /layout.tsx           → Layout global avec UserProvider

/components
  /Chat/                → ChatWindow, MessageBubble, InputBar, TypingIndicator
  /Onboarding/          → LanguageSelect, CountrySelect
  /Urgence/             → HotlineCard, HotlineDirectory
  /UI/                  → Header, SafetyBanner, MoodSelector, Disclaimer

/lib
  /types.ts             → Types TypeScript partagés
  /system-prompt.ts     → Prompt système du psychologue IA
  /hotlines.ts          → Base de données des numéros d'urgence
  /translations.ts      → Traductions i18n (5 langues)
  /countries.ts         → Liste des pays
  /crisis-detection.ts  → Détection de mots-clés de crise

/contexts
  /UserContext.tsx       → Contexte session (langue, pays, historique)
```

## Confidentialité

- Aucun cookie de tracking
- Aucune base de données — l'historique est stocké en session (sessionStorage)
- Les messages ne sont pas conservés après la fermeture de l'onglet
- L'API Anthropic reçoit les messages pour générer les réponses (voir leur politique de confidentialité)

## Disclaimer légal

**Cet outil ne remplace pas un professionnel de santé mentale qualifié.** Il s'agit d'un outil d'aide et d'écoute. En cas d'urgence vitale, appelez immédiatement les services d'urgence de votre pays (112, 911, 15, etc.).

Si vous traversez une crise, contactez directement une ligne d'aide : [Page urgence](/urgence).
