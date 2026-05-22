# 🇷🇺 Русский — Apprentissage ludique du russe

Plateforme interactive pour apprendre le russe avec :
- 🎤 **Reconnaissance vocale** : Parlez et améliorez votre prononciation
- 🧠 **Jeu de mémoire** : Associez les mots russes à leur traduction
- 🔔 **Notifications push** : Rappels pour pratiquer régulièrement

## Fonctionnalités

| Fonctionnalité | Technologie |
|---|---|
| Reconnaissance vocale | Web Speech API (webkitSpeechRecognition) |
| Jeu Memory Match | JavaScript Vanilla + CSS Animations |
| Notifications push | Service Worker |
| Score persistant | localStorage |
| Design responsive | CSS Grid + Flexbox |
| Palette | Burgundy (#8B0000) & Rose Gold (#F4C2A1) |

## Structure du projet

```
/
├── index.html              # Page d'accueil
├── prononciation.html      # Exercice de prononciation
├── memory-match.html       # Jeu de mémoire
├── sw.js                   # Service Worker
├── favicon.svg             # Favicon
├── css/
│   └── style.css           # Styles
├── js/
│   ├── prononciation.js    # Logique reconnaissance vocale
│   └── memory-match.js     # Logique du jeu
├── tests/
│   ├── prononciation.test.js
│   └── memory-match.test.js
├── assets/
│   ├── audio/
│   │   ├── correct.mp3     # Son de réussite
│   │   └── incorrect.mp3   # Son d'échec
│   └── fonts/
│       ├── Montserrat-Regular.woff2
│       └── CormorantGaramond-Regular.woff2
├── .github/workflows/
│   └── deploy.yml          # Déploiement GitHub Pages
├── package.json            # Configuration npm/Jest
├── LICENSE                 # Licence MIT
└── README.md               # Ce fichier
```

## Installation

```bash
# Cloner le dépôt
git clone https://github.com/votre-utilisateur/russe.lamia.dev.git
cd russe.lamia.dev

# Installer les dépendances (pour les tests)
npm install

# Ouvrir dans le navigateur
open index.html
```

## Tests

```bash
# Installer les dépendances
npm install

# Exécuter les tests
npm test

# Mode watch
npm run test:watch
```

## Déploiement

Le projet est automatiquement déployé sur GitHub Pages via GitHub Actions à chaque push sur la branche `main`.

1. Poussez sur GitHub :
   ```bash
   git push origin main
   ```
2. Le workflow GitHub Actions déploie automatiquement
3. Votre site est accessible à : `https://votre-utilisateur.github.io/russe.lamia.dev`

## Compatibilité

- ✅ Google Chrome (recommandé)
- ✅ Microsoft Edge
- ❌ Safari (Web Speech API non supportée)
- ❌ Firefox (Web Speech API non supportée)

## Licence

[MIT](LICENSE)
