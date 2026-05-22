'use strict';

/**
 * 📖 AVENTURE TEXTUELLE EN RUSSE
 * Scènes originales du concept : forêt mystérieuse, choix, vocabulaire
 */

// ===== SCÈNES =====
const SCENES = {
  // ========== DÉBUT : FORÊT MYSTÉRIEUSE ==========
  debut: {
    id: 'debut',
    title: '🌲 Commencer l\'Aventure',
    image: '🌲🌳🌲',
    description: `Bienvenue dans cette <strong>aventure textuelle interactive en russe</strong> !<br><br>
Vous allez explorer un monde fascinant tout en apprenant la langue russe.<br><br>
<em>« Vous vous réveillez dans une <strong>forêt</strong> mystérieuse. »</em><br><br>
Que faites-vous ?`,
    regles: [
      '📖 Lisez attentivement chaque scène.',
      '🎯 Choisissez une option parmi celles proposées.',
      '📚 Apprenez de nouveaux mots et phrases en russe.',
      '🎤 Utilisez le micro pour pratiquer votre prononciation.',
      '🎉 Amusez-vous bien !',
    ],
    vocabulary: [
      { ru: 'лес', fr: 'forêt', pron: 'liès' },
      { ru: 'приключение', fr: 'aventure', pron: 'priklioutchenié' },
    ],
    phrase: { ru: 'Я потерялся', fr: 'Je suis perdu', pron: 'Ya patiéryalsia' },
    choices: [
      { id: 'explorer', text: '🔍 Explorer les environs', fr: 'Explorer les environs', next: 'scene1' },
      { id: 'abri', text: '🏠 Chercher un abri', fr: 'Chercher un abri', next: 'grotte' },
      { id: 'aide', text: '📢 Appeler à l\'aide', fr: 'Appeler à l\'aide', next: 'etranger' },
    ],
  },

  // ========== SCÈNE 1 : FORÊT MYSTÉRIEUSE ==========
  scene1: {
    id: 'scene1',
    title: '🌲 Scène 1 : La Forêt Mystérieuse',
    image: '🌲🌳🍃',
    description: `Vous êtes entouré d'<strong>arbres</strong> immenses.<br>
Le soleil se couche, et une brise fraîche souffle.<br><br>
Un <strong>sentier</strong> s'enfonce dans les bois sombres.<br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'лес', fr: 'forêt', pron: 'liès' },
      { ru: 'тропинка', fr: 'sentier', pron: 'trapinka' },
      { ru: 'дерево', fr: 'arbre', pron: 'diériéva' },
    ],
    phrase: { ru: 'Где я?', fr: 'Où suis-je ?', pron: 'Gdié ya?' },
    choices: [
      { id: 'sentier', text: '🚶 Suivre le sentier', fr: 'Suivre le sentier', next: 'clairiere' },
      { id: 'arbres', text: '🔍 Examiner les arbres', fr: 'Examiner les arbres', next: 'symboles' },
      { id: 'retour', text: '🔙 Retourner sur vos pas', fr: 'Retourner sur vos pas', next: 'debut' },
    ],
  },

  // ========== CLAIRIÈRE ==========
  clairiere: {
    id: 'clairiere',
    title: '🌿 La Clairière',
    image: '🌿🌸🌞',
    description: `Vous suivez le <strong>sentier</strong> et débouchez sur une magnifique <strong>clairière</strong>.<br>
Des fleurs sauvages bordent un petit <strong>ruisseau</strong>.<br>
Au loin, vous voyez une cabane.<br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'поляна', fr: 'clairière', pron: 'palyana' },
      { ru: 'ручей', fr: 'ruisseau', pron: 'routcheï' },
      { ru: 'цветы', fr: 'fleurs', pron: 'tsviéty' },
    ],
    phrase: { ru: 'Как красиво!', fr: 'Comme c\'est beau !', pron: 'Kak krasiva!' },
    choices: [
      { id: 'cabane', text: '🏚️ Aller à la cabane', fr: 'Aller à la cabane', next: 'cabane' },
      { id: 'eau', text: '💧 Boire de l\'eau', fr: 'Boire de l\'eau', next: 'riviere' },
      { id: 'fleurs', text: '🌸 Cueillir des fleurs', fr: 'Cueillir des fleurs', next: 'village' },
    ],
  },

  // ========== GROTTE (abri) ==========
  grotte: {
    id: 'grotte',
    title: '🕳️ La Grotte',
    image: '🕳️🔥🪨',
    description: `Vous cherchez un <strong>abri</strong> et trouvez une petite <strong>grotte</strong>.<br>
Elle est sombre mais semble sûre.<br>
Vous entendez un bruit étrange au fond...<br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'пещера', fr: 'grotte', pron: 'pichchéra' },
      { ru: 'огонь', fr: 'feu', pron: 'agon' },
      { ru: 'темнота', fr: 'obscurité', pron: 'timnata' },
    ],
    phrase: { ru: 'Помогите!', fr: 'Aidez-moi !', pron: 'Pamaguite!' },
    choices: [
      { id: 'entrer', text: '🚪 Entrer dans la grotte', fr: 'Entrer dans la grotte', next: 'tresor' },
      { id: 'feu', text: '🔥 Allumer un feu', fr: 'Allumer un feu', next: 'cabane' },
      { id: 'partir', text: '🚶 Chercher ailleurs', fr: 'Chercher ailleurs', next: 'scene1' },
    ],
  },

  // ========== ÉTRANGER (appel à l'aide) ==========
  etranger: {
    id: 'etranger',
    title: '👤 L\'Étranger',
    image: '👤🤝🌲',
    description: `Vous <strong>appelez à l'aide</strong>.<br>
Un <strong>étranger</strong> apparaît entre les arbres.<br>
Il vous sourit et vous dit :<br>
<em>— Здравствуйте! Вам нужна помощь?</em><br>
(Bonjour ! Avez-vous besoin d'aide ?)<br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'помощь', fr: 'aide', pron: 'pomach' },
      { ru: 'друг', fr: 'ami', pron: 'droug' },
      { ru: 'спасибо', fr: 'merci', pron: 'spasiba' },
    ],
    phrase: { ru: 'Помогите, пожалуйста!', fr: 'Aidez-moi, s\'il vous plaît !', pron: 'Pamaguite, pajalousta!' },
    choices: [
      { id: 'saluer', text: '👋 Le saluer', fr: 'Le saluer', next: 'village' },
      { id: 'chemin', text: '🗺️ Demander le chemin', fr: 'Demander le chemin', next: 'clairiere' },
      { id: 'merci', text: '🙏 Le remercier', fr: 'Le remercier', next: 'village' },
    ],
  },

  // ========== RIVIÈRE ==========
  riviere: {
    id: 'riviere',
    title: '🏞️ La Rivière',
    image: '🏞️🌊🌉',
    description: `Vous arrivez au bord d'une large <strong>rivière</strong>.<br>
L'<strong>eau</strong> est claire et fraîche.<br>
Un vieux <strong>pont</strong> en bois traverse la rivière.<br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'река', fr: 'rivière', pron: 'rieka' },
      { ru: 'вода', fr: 'eau', pron: 'vada' },
      { ru: 'мост', fr: 'pont', pron: 'most' },
    ],
    phrase: { ru: 'Можно перейти?', fr: 'Puis-je traverser ?', pron: 'Mojna périïti?' },
    choices: [
      { id: 'pont', text: '🌉 Traverser le pont', fr: 'Traverser le pont', next: 'village' },
      { id: 'nager', text: '🏊 Se baigner', fr: 'Se baigner', next: 'naufrage' },
      { id: 'rives', text: '🚶 Longer la rivière', fr: 'Longer la rivière', next: 'cabane' },
    ],
  },

  // ========== SYMBOLES ==========
  symboles: {
    id: 'symboles',
    title: '🔮 Les Symboles Mystérieux',
    image: '🔮🌳✨',
    description: `Vous examinez les <strong>arbres</strong> et découvrez d'étranges <strong>symboles</strong> gravés dans l'écorce.<br>
Ils semblent former un message ancien.<br>
C'est un grand <strong>mystère</strong>...<br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'символ', fr: 'symbole', pron: 'simval' },
      { ru: 'тайна', fr: 'mystère', pron: 'taïna' },
      { ru: 'древний', fr: 'ancien', pron: 'driévniy' },
    ],
    phrase: { ru: 'Что это значит?', fr: 'Qu\'est-ce que ça signifie ?', pron: 'Chto éta znatchit?' },
    choices: [
      { id: 'etudier', text: '📖 Étudier les symboles', fr: 'Étudier les symboles', next: 'tresor' },
      { id: 'copier', text: '✏️ Copier les symboles', fr: 'Copier les symboles', next: 'village' },
      { id: 'ignorer', text: '🚶 Ignorer et continuer', fr: 'Ignorer et continuer', next: 'clairiere' },
    ],
  },

  // ========== CABANE ==========
  cabane: {
    id: 'cabane',
    title: '🏚️ La Cabane',
    image: '🏚️🔥🍵',
    description: `Vous découvrez une charmante petite <strong>cabane</strong> en bois.<br>
De la lumière filtre à travers la fenêtre.<br>
Un vieux <strong>sage</strong> vous invite à entrer.<br>
<em>— Заходи, отдохни! (Entre, repose-toi !)</em><br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'избушка', fr: 'cabane', pron: 'izbouchka' },
      { ru: 'мудрец', fr: 'sage', pron: 'moudrièts' },
      { ru: 'чай', fr: 'thé', pron: 'tchaï' },
    ],
    phrase: { ru: 'Спасибо за чай!', fr: 'Merci pour le thé !', pron: 'Spasiba za tchaï!' },
    choices: [
      { id: 'entrer', text: '🚪 Entrer dans la cabane', fr: 'Entrer dans la cabane', next: 'final_reussi' },
      { id: 'rester', text: '🪵 Se reposer au coin du feu', fr: 'Se reposer au coin du feu', next: 'final_reussi' },
      { id: 'demander', text: '🗺️ Demander la route', fr: 'Demander la route', next: 'village' },
    ],
  },

  // ========== TRÉSOR ==========
  tresor: {
    id: 'tresor',
    title: '💎 Le Trésor Caché',
    image: '💎🌟💰',
    description: `En étudiant attentivement les <strong>symboles</strong>, vous comprenez leur signification.<br>
Ils indiquent l'emplacement d'un <strong>trésor</strong> caché !<br>
Vous creusez sous le grand chêne et trouvez un coffre rempli d'<strong>or</strong> !<br><br>
Félicitations ! ⭐<br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'клад', fr: 'trésor', pron: 'klat' },
      { ru: 'золото', fr: 'or', pron: 'zolata' },
      { ru: 'богатство', fr: 'richesse', pron: 'bagatstvo' },
    ],
    phrase: { ru: 'Я нашёл клад!', fr: 'J\'ai trouvé un trésor !', pron: 'Ya nachol klat!' },
    choices: [
      { id: 'prendre', text: '💰 Prendre le trésor', fr: 'Prendre le trésor', next: 'final_reussi' },
      { id: 'village_t', text: '🏘️ Aller au village', fr: 'Aller au village', next: 'village' },
      { id: 'cacher', text: '🕵️ Le cacher et explorer', fr: 'Le cacher et explorer', next: 'cabane' },
    ],
  },

  // ========== NAUFRAGE ==========
  naufrage: {
    id: 'naufrage',
    title: '🌊 Le Naufrage',
    image: '🌊😰🆘',
    description: `Vous tentez de traverser la <strong>rivière</strong> à la nage.<br>
Le courant est trop fort et vous êtes emporté !<br>
Heureusement, un <strong>pêcheur</strong> vous repêche et vous sauve.<br>
<em>— Всё в порядке? (Tout va bien ?)</em><br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'рыбак', fr: 'pêcheur', pron: 'rybak' },
      { ru: 'спасение', fr: 'sauvetage', pron: 'spassiénié' },
      { ru: 'река', fr: 'rivière', pron: 'rieka' },
    ],
    phrase: { ru: 'Спасибо за помощь!', fr: 'Merci pour l\'aide !', pron: 'Spasiba za pomach!' },
    choices: [
      { id: 'remercier', text: '🙏 Remercier le pêcheur', fr: 'Remercier le pêcheur', next: 'village' },
      { id: 'secher', text: '🔥 Se sécher près du feu', fr: 'Se sécher près du feu', next: 'cabane' },
    ],
  },

  // ========== VILLAGE ==========
  village: {
    id: 'village',
    title: '🏘️ Le Village',
    image: '🏘️🏠🍞',
    description: `Vous arrivez dans un charmant <strong>village</strong> russe.<br>
Les <strong>maisons</strong> en bois sont colorées et décorées.<br>
Les <strong>gens</strong> sont accueillants et souriants.<br>
Une délicieuse odeur de <strong>pain</strong> chaud emplit l'air.<br>
<em>— Добро пожаловать! (Bienvenue !)</em><br><br>
Que faites-vous ?`,
    vocabulary: [
      { ru: 'деревня', fr: 'village', pron: 'dieriévnia' },
      { ru: 'дом', fr: 'maison', pron: 'dom' },
      { ru: 'хлеб', fr: 'pain', pron: 'khlièb' },
    ],
    phrase: { ru: 'Добро пожаловать!', fr: 'Bienvenue !', pron: 'Dabro pajalavat!' },
    choices: [
      { id: 'manger', text: '🍞 Goûter le pain russe', fr: 'Goûter le pain russe', next: 'final_reussi' },
      { id: 'parler', text: '💬 Parler avec les habitants', fr: 'Parler avec les habitants', next: 'final_reussi' },
      { id: 'explorer', text: '🏪 Explorer le marché', fr: 'Explorer le marché', next: 'final_reussi' },
    ],
  },

  // ========== FINALE : RÉUSSI ==========
  final_reussi: {
    id: 'final_reussi',
    title: '🎉 Félicitations !',
    image: '🎉🌟🏆🇷🇺',
    description: `🌟 <strong>FÉLICITATIONS !</strong> 🌟<br><br>
Vous avez réussi votre <strong>aventure en russe</strong> !<br><br>
Vous avez appris du vocabulaire et des phrases en russe :<br>
<ul>
  <li>🌲 лес (forêt)</li>
  <li>🚶 тропинка (sentier)</li>
  <li>🌳 дерево (arbre)</li>
  <li>💧 вода (eau)</li>
  <li>🏠 дом (maison)</li>
  <li>🍞 хлеб (pain)</li>
</ul>
<br>
<em>« Изучение языка — это путешествие длиною в жизнь. »</em><br>
(Apprendre une langue est un voyage qui dure toute une vie.)<br><br>
📚 <strong>Phrases à retenir :</strong><br>
• Где я? — Où suis-je ?<br>
• Я потерялся — Je suis perdu<br>
• Помогите! — Aidez-moi !<br>
• Спасибо — Merci<br><br>
Практикуйтесь каждый день ! 🎯`,
    vocabulary: [],
    phrase: null,
    isFinal: true,
    choices: [
      { id: 'replay', text: '🔄 Recommencer l\'aventure', fr: 'Recommencer l\'aventure', next: '__restart__' },
      { id: 'prononciation', text: '🎤 Pratiquer la prononciation', fr: 'Pratiquer la prononciation', next: '__prononciation__' },
      { id: 'memory', text: '🧠 Jouer au Memory', fr: 'Jouer au Memory', next: '__memory__' },
      { id: 'home', text: '🏠 Retour à l\'accueil', fr: 'Retour à l\'accueil', next: '__home__' },
    ],
  },
};

// ===== ÉTAT DU JEU =====
let etat = {
  sceneCourante: 'debut',
  score: 0,
  historique: [],
  motsAppris: [],
};

// ===== INITIALISATION =====
export function initAventure() {
  try {
    const saved = localStorage.getItem('aventureRusse');
    if (saved) {
      const parsed = JSON.parse(saved);
      etat = { ...etat, ...parsed };
    }
  } catch (e) { /* ignore */ }

  if (!SCENES[etat.sceneCourante]) etat.sceneCourante = 'debut';
  afficherScene(etat.sceneCourante);
}

// ===== AFFICHAGE =====
export function afficherScene(sceneId) {
  const scene = SCENES[sceneId];
  if (!scene) return;

  etat.sceneCourante = sceneId;
  etat.historique.push(sceneId);
  sauvegarder();

  // Titre
  const titleEl = document.getElementById('sceneTitle');
  if (titleEl) titleEl.textContent = scene.title;

  // Image
  const imageEl = document.getElementById('sceneImage');
  if (imageEl) imageEl.textContent = scene.image;

  // Description
  const descEl = document.getElementById('sceneDescription');
  if (descEl) descEl.innerHTML = scene.description;

  // Règles (première scène uniquement)
  const reglesEl = document.getElementById('sceneRegles');
  if (reglesEl) {
    if (scene.regles) {
      reglesEl.innerHTML = '<h3>📋 Règles du Jeu</h3><ul>' +
        scene.regles.map(r => `<li>${r}</li>`).join('') + '</ul>';
      reglesEl.style.display = 'block';
    } else {
      reglesEl.style.display = 'none';
    }
  }

  // Vocabulaire
  const vocabEl = document.getElementById('vocabList');
  if (vocabEl) {
    vocabEl.innerHTML = '';
    if (scene.vocabulary && scene.vocabulary.length > 0) {
      scene.vocabulary.forEach(v => {
        if (!etat.motsAppris.find(m => m.ru === v.ru)) {
          etat.motsAppris.push(v);
          etat.score += 5;
        }
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><strong>${v.ru}</strong></td>
          <td>${v.fr}</td>
          <td><em>[${v.pron}]</em></td>
          <td><button class="btn btn-small btn-outline" onclick="window.pratiquerMot('${v.ru}')">🎤</button></td>
        `;
        vocabEl.appendChild(tr);
      });
    } else {
      vocabEl.innerHTML = '<tr><td colspan="4" class="text-center">📚 Tous les mots appris !</td></tr>';
    }
    mettreAJourScore();
  }

  // Phrase utile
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

  // Choix
  const choicesEl = document.getElementById('sceneChoices');
  if (choicesEl) {
    choicesEl.innerHTML = '';
    scene.choices.forEach(choix => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-primary choice-btn';
      btn.textContent = `${choix.text} — ${choix.fr}`;
      btn.addEventListener('click', () => faireChoix(choix));
      choicesEl.appendChild(btn);
    });
  }

  // Progression
  const progEl = document.getElementById('sceneProgres');
  if (progEl) {
    const total = Object.keys(SCENES).length;
    const current = etat.historique.filter(s => s === sceneId).length;
    progEl.textContent = `${Object.keys(SCENES).indexOf(sceneId) + 1}/${total}`;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== CHOIX =====
export function faireChoix(choix) {
  if (!choix || !choix.next) return;
  etat.score += 2;
  sauvegarder();

  switch (choix.next) {
    case '__restart__':
      restartAventure();
      return;
    case '__prononciation__':
      window.location.href = '/prononciation.html';
      return;
    case '__memory__':
      window.location.href = '/memory-match.html';
      return;
    case '__home__':
      window.location.href = '/';
      return;
    default:
      afficherScene(choix.next);
  }
}

// ===== PRATIQUER UN MOT =====
export function pratiquerMot(mot) {
  if (!mot) return;
  const resultatEl = document.getElementById('micResult');
  if (!resultatEl) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    resultatEl.textContent = '❌ Utilisez Chrome ou Edge pour la reconnaissance vocale.';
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
    const correspond = dit.includes(attendu) || attendu.includes(dit) ||
      levenshtein(dit, attendu) <= Math.floor(attendu.length / 3);

    if (correspond) {
      resultatEl.textContent = `✅ Parfait ! « ${mot} » ✓ (+10 points)`;
      resultatEl.className = 'mic-result success';
      etat.score += 10;
      jouerSon(true);
    } else {
      resultatEl.textContent = `❌ Vous avez dit : « ${dit} ». Essayez : « ${mot} » [${trouverPrononciation(mot)}]`;
      resultatEl.className = 'mic-result error';
      jouerSon(false);
    }
    mettreAJourScore();
    sauvegarder();
  };

  recognition.onerror = (event) => {
    const msgs = {
      'no-speech': '⏰ Aucun discours détecté. Réessayez.',
      'not-allowed': '🚫 Microphone non autorisé.',
      'audio-capture': '🎙️ Microphone introuvable.',
    };
    resultatEl.textContent = msgs[event.error] || `❌ Erreur : ${event.error}`;
    resultatEl.className = 'mic-result error';
  };

  try { recognition.start(); } catch (e) {
    resultatEl.textContent = '❌ Erreur de démarrage.';
    resultatEl.className = 'mic-result error';
  }
}

function trouverPrononciation(mot) {
  for (const scene of Object.values(SCENES)) {
    for (const v of (scene.vocabulary || [])) {
      if (v.ru === mot) return v.pron;
    }
    if (scene.phrase && scene.phrase.ru === mot) return scene.phrase.pron;
  }
  return '';
}

// ===== RECOMMENCER =====
export function restartAventure() {
  if (!confirm('🔄 Recommencer l\'aventure ? Votre progression sera réinitialisée.')) return;
  etat = { sceneCourante: 'debut', score: 0, historique: [], motsAppris: [] };
  sauvegarder();
  afficherScene('debut');
}

// ===== SAUVEGARDE =====
function sauvegarder() {
  try { localStorage.setItem('aventureRusse', JSON.stringify(etat)); } catch (e) {}
}

// ===== SCORE =====
function mettreAJourScore() {
  const scoreEl = document.getElementById('score');
  const motsEl = document.getElementById('motsAppris');
  if (scoreEl) scoreEl.textContent = etat.score;
  if (motsEl) motsEl.textContent = etat.motsAppris.length;
}

// ===== SONS =====
function jouerSon(correct) {
  try {
    const a = new Audio(correct ? '/assets/audio/correct.mp3' : '/assets/audio/incorrect.mp3');
    a.volume = 0.3;
    a.play().catch(() => {});
  } catch (e) {}
}

// ===== DISTANCE LEVENSHTEIN =====
function levenshtein(a, b) {
  const m = [];
  for (let i = 0; i <= b.length; i++) m[i] = [i];
  for (let j = 0; j <= a.length; j++) m[0][j] = j;
  for (let i = 1; i <= b.length; i++)
    for (let j = 1; j <= a.length; j++)
      m[i][j] = b[i-1] === a[j-1] ? m[i-1][j-1] : Math.min(m[i-1][j-1] + 1, m[i][j-1] + 1, m[i-1][j] + 1);
  return m[b.length][a.length];
}

// ===== EXPORTS =====
export { SCENES, etat, jouerSon };

// ===== WINDOW =====
window.initAventure = initAventure;
window.afficherScene = afficherScene;
window.faireChoix = faireChoix;
window.pratiquerMot = pratiquerMot;
window.restartAventure = restartAventure;
