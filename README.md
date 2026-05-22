# 🇷🇺 Русский — Apprentissage ludique du russe

Plateforme interactive pour apprendre le russe avec :
- 📖 **Aventure textuelle** : Explorez un monde mystérieux en faisant des choix en russe
- 🎤 **Reconnaissance vocale** : Parlez et améliorez votre prononciation
- 🧠 **Jeu de mémoire** : Associez les mots russes à leur traduction
- 🔔 **Notifications push** : Rappels pour pratiquer régulièrement

## Fonctionnalités

| Fonctionnalité | Description | Technologie |
|---|---|---|
| 📖 Aventure textuelle | 7 scènes interactives avec vocabulaire russe | JavaScript Vanilla |
| 🎤 Prononciation | Reconnaissance vocale avec feedback audio | Web Speech API |
| 🧠 Memory Match | Jeu d'association de mots | JavaScript + CSS Animations |
| 🔔 Notifications push | Rappels quotidiens | Service Worker |
| 💾 Score persistant | Sauvegarde automatique | localStorage |
| 🎨 Design responsive | Palette burgundy/rose gold | CSS Grid + Flexbox |

## Structure du projet

```
/
├── index.html              # Page d'accueil
├── adventure.html          # 📖 AVENTURE TEXTUELLE (7 scènes)
├── prononciation.html      # Exercice de prononciation
├── memory-match.html       # Jeu de mémoire
├── sw.js                   # Service Worker
├── favicon.svg             # Favicon
├── css/
│   └── style.css           # Styles burgundy/rose gold
├── js/
│   ├── adventure.js        # Moteur de l'aventure textuelle
│   ├── prononciation.js    # Logique reconnaissance vocale
│   └── memory-match.js     # Logique du jeu de mémoire
├── tests/
│   ├── adventure.test.js   # Tests de l'aventure
│   ├── prononciation.test.js
│   └── memory-match.test.js
├── assets/
│   ├── audio/
│   │   ├── correct.mp3     # Son de réussite (1.7K)
│   │   └── incorrect.mp3   # Son d'échec (2.8K)
│   └── fonts/
│       ├── Montserrat-Regular.woff2
│       └── CormorantGaramond-Regular.woff2
├── .github/workflows/
│   └── deploy.yml          # Déploiement GitHub Actions
├── package.json            # Jest config
├── LICENSE                 # MIT
└── README.md
```

## L'aventure textuelle

L'aventure vous emmène à travers une forêt mystérieuse où vous devez faire des choix qui influencent l'histoire. Chaque scène vous apprend de nouveaux mots russes :

1. 🌲 **Лес** — La forêt mystérieuse
2. 🏞️ **Река** — La rivière
3. 🔮 **Символы** — Les symboles mystérieux
4. 👤 **Незнакомец** — L'étranger
5. 🏘️ **Деревня** — Le village
6. 🏚️ **Избушка** — La cabane
7. 💎 **Клад** — Le trésor caché

🎤 Utilisez le micro pour prononcer les mots russes et gagner des points bonus !

## Installation

```bash
git clone https://github.com/votre-utilisateur/russe.lamia.dev.git
cd russe.lamia.dev
npm install
```

## Tests

```bash
npm test       # 17 tests (aventure + prononciation + memory)
npm run test:watch
```

## Déploiement

Automatique via GitHub Actions à chaque push sur `main` :
```bash
git push origin main
```
→ https://votre-utilisateur.github.io/russe.lamia.dev

## Compatibilité

- ✅ Google Chrome (recommandé)
- ✅ Microsoft Edge
- ❌ Safari / Firefox (Web Speech API non supportée)

## Licence

[MIT](LICENSE)
