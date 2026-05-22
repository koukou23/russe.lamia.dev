'use strict';

/**
 * 🎮 AVENTURE TEXTUELLE INTERACTIVE — Russe
 * Moteur de jeu avec scènes, choix, vocabulaire et reconnaissance vocale
 */

// ===== DÉFINITION DES SCÈNES =====
const SCENES = {
  // ========== SCÈNE 1 : FORÊT ==========
  foret: {
    id: 'foret',
    title: '🌲 Лес — La Forêt Mystérieuse',
    image: '🌲🌳🌲',
    description: `Vous vous réveillez dans une <strong>forêt</strong> sombre et mystérieuse.
Le soleil filtre à peine à travers les immenses <strong>arbres</strong>.
Vous voyez un <strong>sentier</strong> qui s'enfonce dans les bois.

Que faites-vous ?`,
    vocabulary: [
      { ru: 'лес', fr: 'forêt', pron: 'liès' },
      { ru: 'дерево', fr: 'arbre', pron: 'diériéva' },
      { ru: 'тропинка', fr: 'sentier', pron: 'trapinka' },
    ],
    phrase: { ru: 'Я потерялся', fr: 'Je suis perdu', pron: 'Ya patiéryalsia' },
    choices: [
      { id: 'suivre', text: '🚶 Идти по тропинке', fr: 'Suivre le sentier', next: 'riviere' },
      { id: 'examiner', text: '🔍 Осмотреть дерево', fr: 'Examiner l\'arbre', next: 'symboles' },
      { id: 'appeler', text: '📢 Позвать на помощь', fr: 'Appeler à l\'aide', next: 'etranger' },
    ],
  },

  // ========== SCÈNE 2A : RIVIÈRE ==========
  riviere: {
    id: 'riviere',
    title: '🏞️ Река — La Rivière',
    image: '🏞️🌊🌉',
    description: `Vous suivez le sentier et arrivez devant une large <strong>rivière</strong>.
L'<strong>eau</strong> scintille sous les rayons du soleil.
Vous voyez un vieux <strong>pont</strong> en bois qui semble fragile.

Comment traversez-vous ?`,
    vocabulary: [
      { ru: 'река', fr: 'rivière', pron: 'rieka' },
      { ru: 'вода', fr: 'eau', pron: 'vada' },
      { ru: 'мост', fr: 'pont', pron: 'most' },
    ],
    phrase: { ru: 'Где мост?', fr: 'Où est le pont ?', pron: 'Gdié most?' },
    choices: [
      { id: 'pont', text: '🌉 Перейти мост', fr: 'Traverser le pont', next: 'village' },
      { id: 'rives', text: '🚶 Идти вдоль реки', fr: 'Suivre la rivière', next: 'cabane' },
      { id: 'rafteau', text: '🪵 Построить плот', fr: 'Construire un radeau', next: 'naufrage' },
    ],
  },

  // ========== SCÈNE 2B : SYMBOLES ==========
  symboles: {
    id: 'symboles',
    title: '🔮 Символы — Les Symboles Mystérieux',
    image: '🔮🌳✨',
    description: `Vous examinez l'<strong>arbre</strong> et découvrez d'étranges <strong>symboles</strong> gravés dans l'écorce.
Ils semblent former un message ancien.
C'est un grand <strong>mystère</strong>...

Que faites-vous ?`,
    vocabulary: [
      { ru: 'символ', fr: 'symbole', pron: 'simval' },
      { ru: 'тайна', fr: 'mystère', pron: 'taïna' },
      { ru: 'дерево', fr: 'arbre', pron: 'diériéva' },
    ],
    phrase: { ru: 'Что это значит?', fr: 'Qu\'est-ce que ça signifie ?', pron: 'Chto éta znatchit?' },
    choices: [
      { id: 'etudier', text: '📖 Изучить символы', fr: 'Étudier les symboles', next: 'tresor' },
      { id: 'continuer', text: '🚶 Продолжить путь', fr: 'Continuer le chemin', next: 'riviere' },
      { id: 'dessiner', text: '✏️ Скопировать символы', fr: 'Copier les symboles', next: 'village' },
    ],
  },

  // ========== SCÈNE 2C : ÉTRANGER ==========
  etranger: {
    id: 'etranger',
    title: '👤 Незнакомец — L\'Étranger',
    image: '👤🌲🤝',
    description: `Vous appelez à l'<strong>aide</strong>.
Un <strong>homme</strong> apparaît entre les arbres.
Il a l'air amical et vous <strong>sourit</strong>.

— Здравствуйте ! Avez-vous besoin d'aide ? dit-il.`,
    vocabulary: [
      { ru: 'помощь', fr: 'aide', pron: 'pomach' },
      { ru: 'человек', fr: 'homme/personne', pron: 'tchélaviék' },
      { ru: 'друг', fr: 'ami', pron: 'droug' },
    ],
    phrase: { ru: 'Помогите, пожалуйста!', fr: 'Aidez-moi, s\'il vous plaît !', pron: 'Pamaguite, pajalousta!' },
    choices: [
      { id: 'saluer', text: '👋 Поздороваться', fr: 'Le saluer', next: 'village' },
      { id: 'demander', text: '🗺️ Спросить дорогу', fr: 'Demander le chemin', next: 'riviere' },
      { id: 'mercier', text: '🙏 Поблагодарить', fr: 'Le remercier', next: 'village' },
    ],
  },

  // ========== SCÈNE 3A : VILLAGE ==========
  village: {
    id: 'village',
    title: '🏘️ Деревня — Le Village',
    image: '🏘️🏠🍞',
    description: `Vous arrivez dans un charmant petit <strong>village</strong>.
Les <strong>maisons</strong> sont colorées et les <strong>gens</strong> sont accueillants.
Une délicieuse odeur de <strong>pain</strong> provient d'une boulangerie.

— Добро пожаловать ! Bienvenue ! vous lance une femme souriante.`,
    vocabulary: [
      { ru: 'деревня', fr: 'village', pron: 'dieriévnia' },
      { ru: 'дом', fr: 'maison', pron: 'dom' },
      { ru: 'хлеб', fr: 'pain', pron: 'khlièb' },
    ],
    phrase: { ru: 'Добро пожаловать', fr: 'Bienvenue', pron: 'Dabro pajalavat' },
    choices: [
      { id: 'marcher', text: '🏪 Пойти на рынок', fr: 'Aller au marché', next: 'marche' },
      { id: 'manger', text: '🍞 Попробовать хлеб', fr: 'Goûter le pain', next: 'final_reussi' },
      { id: 'parler', text: '💬 Поговорить с людьми', fr: 'Parler aux gens', next: 'final_reussi' },
    ],
  },

  // ========== SCÈNE 3B : CABANE ==========
  cabane: {
    id: 'cabane',
    title: '🏚️ Избушка — La Cabane',
    image: '🏚️🌲🔥',
    description: `Vous longez la rivière et découvrez une petite <strong>cabane</strong> isolée.
De la <strong>fumée</strong> s'élève de la cheminée.
Un vieux <strong>sage</strong> vit ici.

Il vous invite à entrer et à vous réchauffer près du feu.`,
    vocabulary: [
      { ru: 'избушка', fr: 'cabane', pron: 'izbouchka' },
      { ru: 'огонь', fr: 'feu', pron: 'agon' },
      { ru: 'мудрец', fr: 'sage', pron: 'moudrièts' },
    ],
    phrase: { ru: 'Как вас зовут?', fr: 'Comment vous appelez-vous ?', pron: 'Kak vas zavout?' },
    choices: [
      { id: 'entrer', text: '🚪 Войти в избушку', fr: 'Entrer dans la cabane', next: 'final_reussi' },
      { id: 'rester', text: '🪵 Сидеть у огня', fr: 'Rester près du feu', next: 'final_reussi' },
      { id: 'partir', text: '🗺️ Спросить дорогу', fr: 'Demander la route', next: 'village' },
    ],
  },

  // ========== SCÈNE 3C : TRÉSOR ==========
  tresor: {
    id: 'tresor',
    title: '💎 Клад — Le Trésor Caché',
    image: '💎🗺️🌟',
    description: `En étudiant les <strong>symboles</strong>, vous comprenez qu'ils indiquent un <strong>trésor</strong> caché !
Vous suivez les indications et découvrez un coffre ancien rempli de pièces d'or et de pierres précieuses.

Félicitations ! Vous avez trouvé un véritable trésor ! ⭐`,
    vocabulary: [
      { ru: 'клад', fr: 'trésor', pron: 'klat' },
      { ru: 'золото', fr: 'or', pron: 'zolata' },
      { ru: 'сокровище', fr: 'trésor/richesses', pron: 'sakrovitchié' },
    ],
    phrase: { ru: 'Я нашёл клад!', fr: 'J\'ai trouvé un trésor !', pron: 'Ya nachol klat!' },
    choices: [
      { id: 'prendre', text: '💰 Взять сокровище', fr: 'Prendre le trésor', next: 'final_reussi' },
      { id: 'village_tresor', text: '🏘️ Пойти в деревню', fr: 'Aller au village', next: 'village' },
    ],
  },

  // ========== SCÈNE NAUFRAGE ==========
  naufrage: {
    id: 'naufrage',
    title: '🌊 Кораблекрушение — Le Naufrage',
    image: '🌊😰🆘',
    description: `Votre radeau de fortune se brise au milieu de la rivière !
Vous êtes emporté par le courant...
Heureusement, vous êtes sauvé par un pêcheur qui vous ramène sur la rive.

Vous êtes trempé mais sain et sauf. Le pêcheur vous offre un abri.`,
    vocabulary: [
      { ru: 'река', fr: 'rivière', pron: 'rieka' },
      { ru: 'рыбак', fr: 'pêcheur', pron: 'rybak' },
      { ru: 'спасение', fr: 'sauvetage', pron: 'spassiénié' },
    ],
    phrase: { ru: 'Спасибо за помощь!', fr: 'Merci pour l\'aide !', pron: 'Spasiba za pomach!' },
    choices: [
      { id: 'remercier', text: '🙏 Поблагодарить рыбака', fr: 'Remercier le pêcheur', next: 'village' },
      { id: 'secher', text: '🔥 Обогреться у костра', fr: 'Se réchauffer au feu', next: 'cabane' },
    ],
  },

  // ========== SCÈNE FINALE : RÉUSSI ==========
  final_reussi: {
    id: 'final_reussi',
    title: '🎉 Конец — Fin de l\'Aventure',
    image: '🎉🌟🏆',
    description: `🌟 <strong>FÉLICITATIONS !</strong> 🌟

Vous avez réussi votre aventure en russe !
Vous avez découvert que la langue russe est pleine de beauté et de mystères.

<em>« Изучение языка — это путешествие длиною в жизнь. »
(Apprendre une langue est un voyage qui dure toute une vie.)</em>

Merci d'avoir joué ! Практикуйтесь каждый день !`,
    vocabulary: [],
    phrase: null,
    isFinal: true,
    choices: [
      { id: 'replay', text: '🔄 Recommencer l\'aventure', fr: 'Recommencer l\'aventure', next: '__restart__' },
      { id: 'home', text: '🏠 Retour à l\'accueil', fr: 'Retour à l\'accueil', next: '__home__' },
    ],
  },
};

// ===== ÉTAT DU JEU =====
let etat = {
  sceneCourante: 'foret',
  score: 0,
  historique: [],
  motsAppris: [],
  completed: false,
};

// ===== INITIALISATION =====
export function initAventure() {
  // Charger l'état depuis localStorage
  try {
    const saved = localStorage.getItem('aventureState');
    if (saved) {
      const parsed = JSON.parse(saved);
      etat = { ...etat, ...parsed };
    }
  } catch (e) {
    console.warn('Impossible de charger la sauvegarde:', e);
  }

  // Vérifier si la scène existe toujours
  if (!SCENES[etat.sceneCourante]) {
    etat.sceneCourante = 'foret';
  }

  afficherScene(etat.sceneCourante);
  mettreAJourScore();
}

// ===== AFFICHAGE D'UNE SCÈNE =====
export function afficherScene(sceneId) {
  const scene = SCENES[sceneId];
  if (!scene) {
    console.error('Scène introuvable:', sceneId);
    return;
  }

  etat.sceneCourante = sceneId;
  etat.historique.push(sceneId);
  sauvegarderEtat();

  // Mettre à jour le titre
  const titleEl = document.getElementById('sceneTitle');
  if (titleEl) titleEl.textContent = scene.title;

  // Mettre à jour l'emoji/image
  const imageEl = document.getElementById('sceneImage');
  if (imageEl) imageEl.textContent = scene.image;

  // Mettre à jour la description
  const descEl = document.getElementById('sceneDescription');
  if (descEl) descEl.innerHTML = scene.description;

  // Mettre à jour le vocabulaire
  const vocabEl = document.getElementById('vocabList');
  if (vocabEl) {
    vocabEl.innerHTML = '';
    if (scene.vocabulary && scene.vocabulary.length > 0) {
      scene.vocabulary.forEach(v => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><strong>${v.ru}</strong></td>
          <td>${v.fr}</td>
          <td><em>[${v.pron}]</em></td>
          <td><button class="btn btn-small btn-outline" onclick="window.pratiquerMot('${v.ru}')">🎤</button></td>
        `;
        vocabEl.appendChild(tr);

        // Ajouter aux mots appris
        if (!etat.motsAppris.find(m => m.ru === v.ru)) {
          etat.motsAppris.push(v);
          etat.score += 5;
        }
      });
    } else {
      vocabEl.innerHTML = '<tr><td colspan="4" style="text-align:center;">Tous les mots appris ! 🎉</td></tr>';
    }
    mettreAJourScore();
  }

  // Afficher la phrase utile
  const phraseEl = document.getElementById('phraseUtile');
  if (phraseEl) {
    if (scene.phrase) {
      phraseEl.innerHTML = `
        <strong>${scene.phrase.ru}</strong><br>
        <em>${scene.phrase.fr}</em><br>
        <small>[${scene.phrase.pron}]</small>
        <button class="btn btn-small btn-outline" onclick="window.pratiquerMot('${scene.phrase.ru}')" style="margin-left:8px;">🎤</button>
      `;
      phraseEl.style.display = 'block';
    } else {
      phraseEl.style.display = 'none';
    }
  }

  // Afficher les choix
  const choicesEl = document.getElementById('sceneChoices');
  if (choicesEl) {
    choicesEl.innerHTML = '';
    if (scene.choices && scene.choices.length > 0) {
      scene.choices.forEach(choix => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary choice-btn';
        btn.textContent = `${choix.text} — ${choix.fr}`;
        btn.addEventListener('click', () => faireChoix(choix));
        choicesEl.appendChild(btn);
      });
    }
  }

  // Animation : faire défiler vers le haut
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== GESTION DES CHOIX =====
export function faireChoix(choix) {
  if (!choix || !choix.next) return;

  // Ajouter des points pour chaque choix
  etat.score += 2;

  if (choix.next === '__restart__') {
    restartAventure();
    return;
  }
  if (choix.next === '__home__') {
    window.location.href = '/';
    return;
  }

  afficherScene(choix.next);
}

// ===== PRATIQUER UN MOT (reconnaissance vocale) =====
export function pratiquerMot(mot) {
  if (!mot) return;

  const resultatEl = document.getElementById('micResult');
  if (!resultatEl) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    resultatEl.textContent = '❌ Reconnaissance vocale non supportée. Utilisez Chrome.';
    resultatEl.className = 'mic-result error';
    return;
  }

  resultatEl.textContent = `🎤 Dites : "${mot}"`;
  resultatEl.className = 'mic-result listening';

  const recognition = new SpeechRecognition();
  recognition.lang = 'ru-RU';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const dit = event.results[0][0].transcript.toLowerCase();
    const attendu = mot.toLowerCase();

    // Vérification approximative
    const correspond = dit.includes(attendu) || attendu.includes(dit) ||
      distanceLevenshtein(dit, attendu) <= Math.floor(attendu.length / 3);

    if (correspond) {
      resultatEl.textContent = `✅ Parfait ! "${mot}" ✓ (+10 points)`;
      resultatEl.className = 'mic-result success';
      etat.score += 10;
      playCorrectSound();
    } else {
      resultatEl.textContent = `❌ Vous avez dit : "${dit}". Essayez : "${mot}"`;
      resultatEl.className = 'mic-result error';
      playIncorrectSound();
    }
    mettreAJourScore();
    sauvegarderEtat();
  };

  recognition.onerror = (event) => {
    if (event.error === 'no-speech') {
      resultatEl.textContent = '⏰ Aucun discours détecté. Réessayez.';
    } else if (event.error === 'not-allowed') {
      resultatEl.textContent = '🚫 Microphone non autorisé.';
    } else {
      resultatEl.textContent = `❌ Erreur : ${event.error}`;
    }
    resultatEl.className = 'mic-result error';
  };

  try {
    recognition.start();
  } catch (e) {
    resultatEl.textContent = '❌ Erreur de démarrage du micro.';
    resultatEl.className = 'mic-result error';
  }
}

// ===== RECOMMENCER L'AVENTURE =====
export function restartAventure() {
  if (!confirm('🔄 Recommencer l\'aventure ? Votre progression sera réinitialisée.')) return;

  etat = {
    sceneCourante: 'foret',
    score: 0,
    historique: [],
    motsAppris: [],
    completed: false,
  };
  sauvegarderEtat();
  afficherScene('foret');
}

// ===== SAUVEGARDE =====
function sauvegarderEtat() {
  try {
    localStorage.setItem('aventureState', JSON.stringify(etat));
  } catch (e) {
    console.warn('Impossible de sauvegarder:', e);
  }
}

// ===== SCORE =====
function mettreAJourScore() {
  const scoreEl = document.getElementById('score');
  const motsEl = document.getElementById('motsAppris');
  if (scoreEl) scoreEl.textContent = etat.score;
  if (motsEl) motsEl.textContent = etat.motsAppris.length;
}

// ===== SONS =====
function playCorrectSound() {
  try {
    const a = new Audio('/assets/audio/correct.mp3');
    a.volume = 0.3;
    a.play().catch(() => {});
  } catch (e) {}
}

function playIncorrectSound() {
  try {
    const a = new Audio('/assets/audio/incorrect.mp3');
    a.volume = 0.3;
    a.play().catch(() => {});
  } catch (e) {}
}

// ===== DISTANCE DE LEVENSHTEIN (approximation) =====
function distanceLevenshtein(a, b) {
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b[i-1] === a[j-1]) matrix[i][j] = matrix[i-1][j-1];
      else matrix[i][j] = Math.min(matrix[i-1][j-1] + 1, matrix[i][j-1] + 1, matrix[i-1][j] + 1);
    }
  }
  return matrix[b.length][a.length];
}

// ===== EXPORTER POUR LES TESTS =====
export { SCENES, etat, sauvegarderEtat };

// ===== ATTACHER À WINDOW =====
window.initAventure = initAventure;
window.afficherScene = afficherScene;
window.faireChoix = faireChoix;
window.pratiquerMot = pratiquerMot;
window.restartAventure = restartAventure;
