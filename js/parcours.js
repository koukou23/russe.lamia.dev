'use strict';

// ===================== DATA =====================

const TIERS = [
  {
    id: 'decouverte',
    title: 'Découverte',
    subtitle: 'Alphabet et premiers mots',
    icon: '🌱',
    levelRequired: 0,
    lessons: [
      {
        id: 'voyelles',
        title: 'Voyelles russes',
        desc: 'А, О, У, Э, Ы, И',
        icon: '🔤',
        xp: 20,
        exercises: [
          {
            type: 'choice',
            question: 'Comment se prononce la lettre « А » ?',
            options: ['a (comme dans "papa")', 'o (comme dans "dos")', 'é (comme dans "été")', 'i (comme dans "lit")'],
            correct: 0,
            hint: 'А = a, comme dans "papa"'
          },
          {
            type: 'choice',
            question: 'Comment se prononce la lettre « О » ?',
            options: ['a', 'o', 'ou', 'é'],
            correct: 1,
            hint: 'О = o, comme dans "dos"'
          },
          {
            type: 'choice',
            question: 'Comment se prononce la lettre « У » ?',
            options: ['ou (comme dans "loup")', 'u (comme dans "tu")', 'a', 'o'],
            correct: 0,
            hint: 'У = ou, comme dans "loup"'
          },
          {
            type: 'choice',
            question: 'Comment se prononce la lettre « Э » ?',
            options: ['è (comme dans "mère")', 'é (comme dans "été")', 'a', 'o'],
            correct: 0,
            hint: 'Э = è, comme dans "mère"'
          },
          {
            type: 'choice',
            question: 'Comment se prononce la lettre « Ы » ?',
            options: ['y (son guttural)', 'i (comme dans "lit")', 'ou', 'a'],
            correct: 0,
            hint: 'Ы = un son y guttural, entre i et eu'
          },
        ]
      },
      {
        id: 'consonnes',
        title: 'Consonnes faciles',
        desc: 'К, М, Т, С, Р, Н',
        icon: '🔤',
        xp: 20,
        exercises: [
          {
            type: 'choice',
            question: 'Comment se prononce « К » ?',
            options: ['k', 'g', 'tch', 's'],
            correct: 0,
            hint: 'К = k'
          },
          {
            type: 'choice',
            question: 'Comment se prononce « М » ?',
            options: ['m', 'n', 'l', 'v'],
            correct: 0,
            hint: 'М = m'
          },
          {
            type: 'choice',
            question: 'Comment se prononce « Т » ?',
            options: ['t', 'd', 'p', 'k'],
            correct: 0,
            hint: 'Т = t'
          },
          {
            type: 'choice',
            question: 'Comment se prononce « Р » ?',
            options: ['r roulé', 'p', 'l', 'n'],
            correct: 0,
            hint: 'Р = r roulé'
          },
          {
            type: 'choice',
            question: 'Comment se prononce « С » ?',
            options: ['s', 'k', 'ts', 'ch'],
            correct: 0,
            hint: 'С = s'
          },
        ]
      },
      {
        id: 'premiers-mots',
        title: 'Premiers mots',
        desc: 'мама, папа, да, нет',
        icon: '💬',
        xp: 25,
        exercises: [
          {
            type: 'translate',
            question: 'Que signifie « мама » ?',
            options: ['maman', 'papa', 'frère', 'soeur'],
            correct: 0,
            hint: 'мама = maman'
          },
          {
            type: 'translate',
            question: 'Que signifie « папа » ?',
            options: ['papa', 'maman', 'grand-père', 'bébé'],
            correct: 0,
            hint: 'папа = papa'
          },
          {
            type: 'translate',
            question: 'Que signifie « да » ?',
            options: ['oui', 'non', 'bonjour', 'merci'],
            correct: 0,
            hint: 'да = oui'
          },
          {
            type: 'translate',
            question: 'Que signifie « нет » ?',
            options: ['non', 'oui', 'peut-être', 'merci'],
            correct: 0,
            hint: 'нет = non'
          },
          {
            type: 'listen',
            question: 'Quel mot entends-tu ?',
            word: 'мама',
            options: ['мама', 'папа', 'баба', 'дада'],
            correct: 0,
            hint: 'Écoute bien le mot'
          },
        ]
      }
    ]
  },
  {
    id: 'salutations',
    title: 'Salutations',
    subtitle: 'Dire bonjour et se présenter',
    icon: '👋',
    levelRequired: 50,
    lessons: [
      {
        id: 'bonjour',
        title: 'Dire bonjour',
        desc: 'Привет, Здравствуйте, Пока',
        icon: '👋',
        xp: 25,
        exercises: [
          {
            type: 'translate',
            question: 'Que signifie « привет » ?',
            options: ['salut (informel)', 'bonjour (formel)', 'au revoir', 'merci'],
            correct: 0,
            hint: 'привет = salut (pour les amis)'
          },
          {
            type: 'translate',
            question: 'Que signifie « здравствуйте » ?',
            options: ['bonjour (formel)', 'salut (informel)', 'bonsoir', 'au revoir'],
            correct: 0,
            hint: 'здравствуйте = bonjour (poli)'
          },
          {
            type: 'translate',
            question: 'Que signifie « пока » ?',
            options: ['salut / au revoir', 'bonjour', 'merci', 'oui'],
            correct: 0,
            hint: 'пока = bye / à plus tard'
          },
          {
            type: 'translate',
            question: 'Que signifie « спасибо » ?',
            options: ['merci', 's\'il vous plaît', 'bonjour', 'pardon'],
            correct: 0,
            hint: 'спасибо = merci'
          },
          {
            type: 'listen',
            question: 'Quel mot entends-tu ?',
            word: 'привет',
            options: ['привет', 'пока', 'спасибо', 'здравствуйте'],
            correct: 0,
            hint: 'Écoute attentivement'
          },
        ]
      },
      {
        id: 'nombres-1',
        title: 'Nombres 1-5',
        desc: 'один, два, три, четыре, пять',
        icon: '🔢',
        xp: 25,
        exercises: [
          {
            type: 'choice',
            question: 'Que signifie « один » ?',
            options: ['un', 'deux', 'trois', 'cinq'],
            correct: 0,
            hint: 'один = 1'
          },
          {
            type: 'choice',
            question: 'Que signifie « два » ?',
            options: ['deux', 'un', 'quatre', 'trois'],
            correct: 0,
            hint: 'два = 2'
          },
          {
            type: 'choice',
            question: 'Que signifie « три » ?',
            options: ['trois', 'cinq', 'deux', 'quatre'],
            correct: 0,
            hint: 'три = 3'
          },
          {
            type: 'choice',
            question: 'Que signifie « четыре » ?',
            options: ['quatre', 'cinq', 'trois', 'deux'],
            correct: 0,
            hint: 'четыре = 4'
          },
          {
            type: 'choice',
            question: 'Que signifie « пять » ?',
            options: ['cinq', 'quatre', 'six', 'dix'],
            correct: 0,
            hint: 'пять = 5'
          },
        ]
      },
      {
        id: 'couleurs',
        title: 'Couleurs',
        desc: 'красный, синий, зелёный',
        icon: '🎨',
        xp: 30,
        exercises: [
          {
            type: 'choice',
            question: 'Que signifie « красный » ?',
            options: ['rouge', 'bleu', 'vert', 'jaune'],
            correct: 0,
            hint: 'красный = rouge'
          },
          {
            type: 'choice',
            question: 'Que signifie « синий » ?',
            options: ['bleu', 'rouge', 'vert', 'noir'],
            correct: 0,
            hint: 'синий = bleu'
          },
          {
            type: 'choice',
            question: 'Que signifie « зелёный » ?',
            options: ['vert', 'rouge', 'bleu', 'jaune'],
            correct: 0,
            hint: 'зелёный = vert'
          },
          {
            type: 'choice',
            question: 'Que signifie « белый » ?',
            options: ['blanc', 'noir', 'rouge', 'bleu'],
            correct: 0,
            hint: 'белый = blanc'
          },
          {
            type: 'choice',
            question: 'Que signifie « чёрный » ?',
            options: ['noir', 'blanc', 'rouge', 'vert'],
            correct: 0,
            hint: 'чёрный = noir'
          },
        ]
      },
    ]
  },
  {
    id: 'conversation',
    title: 'Conversation',
    subtitle: 'Phrases utiles pour discuter',
    icon: '💬',
    levelRequired: 100,
    lessons: [
      {
        id: 'se-presenter',
        title: 'Se présenter',
        desc: 'Меня зовут, Я из...',
        icon: '🙋',
        xp: 30,
        exercises: [
          {
            type: 'choice',
            question: 'Que signifie « меня зовут... » ?',
            options: ['je m\'appelle...', 'j\'ai...', 'je viens de...', 'je parle...'],
            correct: 0,
            hint: 'меня зовут = je m\'appelle'
          },
          {
            type: 'choice',
            question: 'Que signifie « я из Франции » ?',
            options: ['je viens de France', 'je parle français', 'j\'aime la France', 'je vais en France'],
            correct: 0,
            hint: 'я из = je viens de'
          },
          {
            type: 'choice',
            question: 'Que signifie « как дела ? » ?',
            options: ['comment ça va ?', 'qui es-tu ?', 'où vas-tu ?', 'que fais-tu ?'],
            correct: 0,
            hint: 'как дела = comment ça va'
          },
          {
            type: 'choice',
            question: 'Que signifie « хорошо » ?',
            options: ['bien', 'mal', 'fatigué', 'content'],
            correct: 0,
            hint: 'хорошо = bien'
          },
          {
            type: 'listen',
            question: 'Quelle phrase entends-tu ?',
            word: 'привет',
            options: ['привет', 'пока', 'спасибо', 'как дела'],
            correct: 0,
            hint: 'Écoute bien'
          },
        ]
      },
      {
        id: 'nourriture',
        title: 'Nourriture',
        desc: 'Еда, вода, хлеб, молоко',
        icon: '🍽️',
        xp: 30,
        exercises: [
          {
            type: 'translate',
            question: 'Que signifie « еда » ?',
            options: ['nourriture', 'eau', 'pain', 'lait'],
            correct: 0,
            hint: 'еда = nourriture'
          },
          {
            type: 'translate',
            question: 'Que signifie « вода » ?',
            options: ['eau', 'vin', 'lait', 'jus'],
            correct: 0,
            hint: 'вода = eau'
          },
          {
            type: 'translate',
            question: 'Que signifie « хлеб » ?',
            options: ['pain', 'lait', 'viande', 'fromage'],
            correct: 0,
            hint: 'хлеб = pain'
          },
          {
            type: 'translate',
            question: 'Que signifie « молоко » ?',
            options: ['lait', 'eau', 'pain', 'miel'],
            correct: 0,
            hint: 'молоко = lait'
          },
          {
            type: 'choice',
            question: 'Comment dit-on « merci » en russe ?',
            options: ['спасибо', 'пожалуйста', 'здравствуйте', 'до свидания'],
            correct: 0,
            hint: 'спасибо = merci'
          },
        ]
      },
      {
        id: 'directions',
        title: 'Directions',
        desc: 'Где, здесь, там, прямо',
        icon: '🧭',
        xp: 35,
        exercises: [
          {
            type: 'choice',
            question: 'Que signifie « где » ?',
            options: ['où', 'ici', 'là-bas', 'tout droit'],
            correct: 0,
            hint: 'где = où'
          },
          {
            type: 'choice',
            question: 'Que signifie « здесь » ?',
            options: ['ici', 'là-bas', 'où', 'à droite'],
            correct: 0,
            hint: 'здесь = ici'
          },
          {
            type: 'choice',
            question: 'Que signifie « там » ?',
            options: ['là-bas', 'ici', 'où', 'tout droit'],
            correct: 0,
            hint: 'там = là-bas'
          },
          {
            type: 'choice',
            question: 'Que signifie « прямо » ?',
            options: ['tout droit', 'à gauche', 'à droite', 'ici'],
            correct: 0,
            hint: 'прямо = tout droit'
          },
        ]
      }
    ]
  },
  {
    id: 'grammaire',
    title: 'Grammaire',
    subtitle: 'Genre, adjectifs, verbes',
    icon: '📐',
    levelRequired: 180,
    lessons: [
      {
        id: 'genre',
        title: 'Genre des noms',
        desc: 'Masculin, féminin, neutre',
        icon: '♂️♀️',
        xp: 35,
        exercises: [
          {
            type: 'choice',
            question: 'Quel est le genre de « стол » (table) ?',
            options: ['masculin', 'féminin', 'neutre'],
            correct: 0,
            hint: 'стол = masculin'
          },
          {
            type: 'choice',
            question: 'Quel est le genre de « книга » (livre) ?',
            options: ['féminin', 'masculin', 'neutre'],
            correct: 0,
            hint: 'книга = féminin'
          },
          {
            type: 'choice',
            question: 'Quel est le genre de « окно » (fenêtre) ?',
            options: ['neutre', 'masculin', 'féminin'],
            correct: 0,
            hint: 'окно = neutre'
          },
          {
            type: 'choice',
            question: 'Comment dit-on « mon » (masculin) ?',
            options: ['мой', 'моя', 'моё'],
            correct: 0,
            hint: 'мой pour masculin'
          },
          {
            type: 'choice',
            question: 'Comment dit-on « ma » (féminin) ?',
            options: ['моя', 'мой', 'моё'],
            correct: 0,
            hint: 'моя pour féminin'
          },
        ]
      },
      {
        id: 'adjectifs',
        title: 'Adjectifs simples',
        desc: 'большой, маленький, хороший',
        icon: '✨',
        xp: 35,
        exercises: [
          {
            type: 'choice',
            question: 'Que signifie « большой » ?',
            options: ['grand', 'petit', 'bon', 'mauvais'],
            correct: 0,
            hint: 'большой = grand'
          },
          {
            type: 'choice',
            question: 'Que signifie « маленький » ?',
            options: ['petit', 'grand', 'nouveau', 'vieux'],
            correct: 0,
            hint: 'маленький = petit'
          },
          {
            type: 'choice',
            question: 'Que signifie « хороший » ?',
            options: ['bon', 'mauvais', 'grand', 'petit'],
            correct: 0,
            hint: 'хороший = bon'
          },
          {
            type: 'choice',
            question: 'Que signifie « новый » ?',
            options: ['nouveau', 'vieux', 'bon', 'grand'],
            correct: 0,
            hint: 'новый = nouveau'
          },
          {
            type: 'translate',
            question: 'Comment dit-on « vieux » en russe ?',
            options: ['старый', 'новый', 'хороший', 'большой'],
            correct: 0,
            hint: 'старый = vieux'
          },
        ]
      },
    ]
  },
  {
    id: 'maitrise',
    title: 'Maîtrise',
    subtitle: 'Révision et examen final',
    icon: '🏆',
    levelRequired: 300,
    lessons: [
      {
        id: 'revision',
        title: 'Révision générale',
        desc: 'Tout le vocabulaire',
        icon: '📚',
        xp: 40,
        exercises: [
          {
            type: 'choice',
            question: 'Que signifie « до свидания » ?',
            options: ['au revoir (formel)', 'bonjour', 'merci', 'à demain'],
            correct: 0,
            hint: 'до свидания = au revoir'
          },
          {
            type: 'choice',
            question: 'Que signifie « пожалуйста » ?',
            options: ['s\'il vous plaît / de rien', 'merci', 'bonjour', 'pardon'],
            correct: 0,
            hint: 'пожалуйста = s\'il vous plaît / de rien'
          },
          {
            type: 'choice',
            question: 'Que signifie « извините » ?',
            options: ['pardon / excusez-moi', 'merci', 'bonjour', 'au revoir'],
            correct: 0,
            hint: 'извините = pardon'
          },
          {
            type: 'choice',
            question: 'Que signifie « давай » ?',
            options: ['allez / d\'accord', 'oui', 'non', 'merci'],
            correct: 0,
            hint: 'давай = allez / d\'accord / let\'s go'
          },
          {
            type: 'choice',
            question: 'Comment dit-on « aujourd\'hui » en russe ?',
            options: ['сегодня', 'завтра', 'вчера', 'сейчас'],
            correct: 0,
            hint: 'сегодня = aujourd\'hui'
          },
        ]
      },
      {
        id: 'examen-blanc',
        title: 'Examen blanc',
        desc: 'Dernier défi avant l\'examen !',
        icon: '🎓',
        xp: 50,
        exercises: [
          {
            type: 'translate',
            question: 'Complète : « Я ... (aime) русский язык »',
            options: ['люблю', 'знаю', 'учу', 'говорю'],
            correct: 0,
            hint: 'люблю = j\'aime'
          },
          {
            type: 'choice',
            question: 'Que signifie « я тебя люблю » ?',
            options: ['je t\'aime', 'je te vois', 'je te connais', 'je te parle'],
            correct: 0,
            hint: 'я тебя люблю = je t\'aime'
          },
          {
            type: 'choice',
            question: 'Que signifie « сколько это стоит ? » ?',
            options: ['combien ça coûte ?', 'comment ça va ?', 'où est-ce ?', 'qu\'est-ce que c\'est ?'],
            correct: 0,
            hint: 'сколько = combien'
          },
          {
            type: 'listen',
            question: 'Quel mot entends-tu ?',
            word: 'Россия',
            options: ['Россия', 'русский', 'работа', 'ресторан'],
            correct: 0,
            hint: 'Écoute bien la fin du mot'
          },
        ]
      },
    ]
  }
];

// ===================== STATE =====================

const STORAGE_KEY = 'parcoursV2';
const AUDIO_CORRECT = new Audio('assets/audio/correct.mp3');
const AUDIO_INCORRECT = new Audio('assets/audio/incorrect.mp3');

let state = null;

function getDefaultState() {
  return {
    xp: 0,
    completedLessons: [],
    streak: 0,
    lastLogin: null,
    badges: []
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      state = JSON.parse(raw);
      if (!state.badges) state.badges = [];
      if (!state.lastLogin) state.lastLogin = null;
      if (!state.streak) state.streak = 0;
    } catch(e) {
      state = getDefaultState();
    }
  } else {
    state = getDefaultState();
  }
  updateStreak();
  saveState();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function updateStreak() {
  const today = new Date().toISOString().split('T')[0];
  if (!state.lastLogin) {
    state.streak = 1;
    state.lastLogin = today;
    return;
  }
  if (state.lastLogin === today) return;

  const last = new Date(state.lastLogin);
  const now = new Date(today);
  const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    state.streak += 1;
  } else if (diffDays > 1) {
    state.streak = 1;
  }
  state.lastLogin = today;
}

// ===================== UTILS =====================

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getLevel(xp) {
  const levels = [
    { min: 0, title: '🌱 Débutant' },
    { min: 100, title: '🌿 Apprenti' },
    { min: 250, title: '🌳 Intermédiaire' },
    { min: 500, title: '🔥 Avancé' },
    { min: 800, title: '⭐ Expert' },
    { min: 1200, title: '🏆 Maître' },
  ];
  for (let i = levels.length - 1; i >= 0; i--) {
    if (xp >= levels[i].min) return levels[i];
  }
  return levels[0];
}

function getNextLevel(xp) {
  const levels = [0, 100, 250, 500, 800, 1200];
  for (let i = 0; i < levels.length; i++) {
    if (xp < levels[i]) return levels[i];
  }
  return levels[levels.length - 1] + 500;
}

function isLessonUnlocked(tierIdx, lessonIdx) {
  const tier = TIERS[tierIdx];
  if (state.xp < tier.levelRequired) return false;

  if (tierIdx === 0 && lessonIdx === 0) return true;

  if (lessonIdx > 0) {
    const prevLesson = tier.lessons[lessonIdx - 1];
    if (!state.completedLessons.includes(prevLesson.id)) return false;
  }

  if (lessonIdx === 0 && tierIdx > 0) {
    const prevTier = TIERS[tierIdx - 1];
    const prevLastLesson = prevTier.lessons[prevTier.lessons.length - 1];
    if (!state.completedLessons.includes(prevLastLesson.id)) return false;
  }

  return true;
}

function playCorrect() {
  try {
    AUDIO_CORRECT.currentTime = 0;
    AUDIO_CORRECT.play().catch(() => {});
  } catch(e) {}
}

function playIncorrect() {
  try {
    AUDIO_INCORRECT.currentTime = 0;
    AUDIO_INCORRECT.play().catch(() => {});
  } catch(e) {}
}

// ===================== RENDER =====================

function initParcours() {
  loadState();
  renderStreakBar();
  renderSkillTree();
}

function renderStreakBar() {
  document.getElementById('streakCount').textContent = state.streak;
  document.getElementById('totalXp').textContent = state.xp;

  const level = getLevel(state.xp);
  document.getElementById('niveauTitre').textContent = level.title;

  const current = state.xp;
  const next = getNextLevel(state.xp);
  const prev = next <= 100 ? 0 : (next - 100);
  const progress = Math.min(100, ((current - prev) / (next - prev)) * 100);
  document.getElementById('xpBar').style.width = progress + '%';
  document.getElementById('xpText').textContent = `${current} / ${next} XP`;

  const streakEmoji = document.getElementById('streakEmoji');
  if (state.streak >= 30) streakEmoji.textContent = '🔥🔥🔥';
  else if (state.streak >= 7) streakEmoji.textContent = '🔥🔥';
  else if (state.streak >= 3) streakEmoji.textContent = '🔥';
  else streakEmoji.textContent = '💪';
}

function renderSkillTree() {
  const container = document.getElementById('skillTree');
  container.innerHTML = '';

  TIERS.forEach((tier, tIdx) => {
    const section = document.createElement('div');
    section.className = 'tier-section';

    if (tIdx > 0) {
      const line = document.createElement('div');
      line.className = 'tier-line';
      const prevTierComplete = TIERS[tIdx - 1].lessons.every(l => state.completedLessons.includes(l.id));
      const tierLocked = state.xp < tier.levelRequired;
      if (prevTierComplete) line.classList.add('completed');
      else if (tierLocked) line.classList.add('locked');
      section.appendChild(line);
    }

    const header = document.createElement('div');
    header.className = 'tier-header';
    const tierComplete = tier.lessons.every(l => state.completedLessons.includes(l.id));
    const tierLocked = state.xp < tier.levelRequired;
    if (tierComplete) header.classList.add('completed');
    if (tierLocked) header.classList.add('locked');

    header.innerHTML = `
      <div class="tier-icon">${tierComplete ? '✅' : tierLocked ? '🔒' : tier.icon}</div>
      <div class="tier-info">
        <h3>${tier.title}</h3>
        <p>${tier.subtitle} ${tierLocked ? `— Requiert ${tier.levelRequired} XP` : ''}</p>
      </div>
      <div class="tier-status">${tierComplete ? '✅' : tierLocked ? '🔒' : '▶️'}</div>
    `;
    section.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'lessons-grid';

    tier.lessons.forEach((lesson, lIdx) => {
      const node = document.createElement('div');
      node.className = 'lesson-node lesson-' + lesson.id;
      const completed = state.completedLessons.includes(lesson.id);
      const unlocked = isLessonUnlocked(tIdx, lIdx);

      if (completed) node.classList.add('completed');
      else if (!unlocked) node.classList.add('locked');

      node.innerHTML = `
        <div class="lesson-icon">${completed ? '✅' : unlocked ? lesson.icon : '🔒'}</div>
        <div class="lesson-title">${lesson.title}</div>
        <div class="lesson-xp">${completed ? '✅ Fini !' : `+${lesson.xp} XP`}</div>
      `;

      if (unlocked && !completed) {
        node.addEventListener('click', () => openLesson(tIdx, lIdx));
      }

      grid.appendChild(node);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });
}

// ===================== LESSON EXERCISES =====================

let currentLesson = null;
let currentExoIdx = 0;
let exoResults = [];

function openLesson(tierIdx, lessonIdx) {
  const tier = TIERS[tierIdx];
  const lesson = tier.lessons[lessonIdx];
  currentLesson = lesson;
  currentExoIdx = 0;
  exoResults = [];

  const panel = document.getElementById('lessonPanel');
  panel.classList.add('visible');

  renderExercise();
  panel.scrollIntoView({ behavior: 'smooth' });
}

function renderExercise() {
  const container = document.getElementById('lessonContent');
  const lesson = currentLesson;
  const total = lesson.exercises.length;
  const exo = lesson.exercises[currentExoIdx];

  let dots = '';
  for (let i = 0; i < total; i++) {
    const cls = i < currentExoIdx ? 'done' : (i === currentExoIdx ? 'current' : '');
    dots += `<div class="exo-dot ${cls}"></div>`;
  }

  let html = `
    <h2>${lesson.icon} ${lesson.title}</h2>
    <p class="lesson-subtitle">${lesson.desc} — ${currentExoIdx + 1}/${total}</p>
    <div class="exo-progress-dots">${dots}</div>
    <div class="exercise-area" id="exerciseArea">
  `;

  if (exo.type === 'choice' || exo.type === 'translate') {
    html += renderChoiceExercise(exo);
  } else if (exo.type === 'listen') {
    html += renderListenExercise(exo);
  } else if (exo.type === 'order') {
    html += renderOrderExercise(exo);
  } else if (exo.type === 'speak') {
    html += renderSpeakExercise(exo);
  }

  html += '\n    </div>\n  ';

  container.innerHTML = html;

  if (exo.type === 'listen') initListenExercise(exo);
  if (exo.type === 'speak') initSpeakExercise(exo);
  if (exo.type === 'order') initOrderExercise(exo);
}

function renderChoiceExercise(exo) {
  return `
    <div class="exercise-question">${exo.question}</div>
    <div class="exercise-options" id="exoOptions">
      ${exo.options.map((opt, i) => `
        <button class="exo-btn" data-idx="${i}" onclick="handleChoice(this, ${i})">${opt}</button>
      `).join('')}
    </div>
    <div class="exo-feedback" id="exoFeedback"></div>
  `;
}

function renderListenExercise(exo) {
  return `
    <div class="exercise-question">${exo.question}</div>
    <div style="text-align:center;">
      <button class="listen-btn-large" id="listenPlayBtn" onclick="playListenWord()">🔊</button>
      <p style="color:#888;font-size:0.85rem;">Appuie pour écouter</p>
    </div>
    <div class="exercise-options" id="exoOptions" style="margin-top:1rem;">
      ${exo.options.map((opt, i) => `
        <button class="exo-btn" data-idx="${i}" onclick="handleChoice(this, ${i})">${opt}</button>
      `).join('')}
    </div>
    <div class="exo-feedback" id="exoFeedback"></div>
  `;
}

function renderOrderExercise(exo) {
  const shuffled = shuffleArray([...exo.word.split('')]);
  return `
    <div class="exercise-question">${exo.question}</div>
    <div class="order-answer" id="orderAnswer"></div>
    <div class="letter-bank" id="letterBank">
      ${shuffled.map((letter, i) => `
        <span class="letter-chip" data-letter="${letter}" data-idx="${i}" onclick="clickOrderLetter(this)">${letter}</span>
      `).join('')}
    </div>
    <div style="text-align:center;margin-top:0.75rem;">
      <button class="btn btn-outline btn-small" onclick="resetOrder()">🔄 Réinitialiser</button>
    </div>
    <div class="exo-feedback" id="exoFeedback"></div>
  `;
}

function renderSpeakExercise(exo) {
  return `
    <div class="exercise-question">${exo.question}</div>
    <div class="speak-area">
      <div class="speak-word" id="speakWord">${exo.word}</div>
      <button class="mic-btn-large" id="speakBtn" onclick="startSpeak()">🎤</button>
      <p style="color:#888;font-size:0.85rem;">Appuie sur le micro et prononce le mot</p>
    </div>
    <div class="exo-feedback" id="exoFeedback"></div>
  `;
}

// ===================== CHOICE HANDLER =====================

function handleChoice(btn, idx) {
  const exo = currentLesson.exercises[currentExoIdx];
  const allBtns = document.querySelectorAll('.exo-btn');
  allBtns.forEach(b => b.disabled = true);

  if (idx === exo.correct) {
    btn.classList.add('correct');
    document.getElementById('exoFeedback').className = 'exo-feedback success';
    document.getElementById('exoFeedback').textContent = '✅ Correct ! ' + (exo.hint || '');
    playCorrect();
    exoResults.push(true);
  } else {
    btn.classList.add('wrong');
    allBtns[exo.correct].classList.add('correct');
    document.getElementById('exoFeedback').className = 'exo-feedback error';
    document.getElementById('exoFeedback').textContent = '❌ Pas tout juste. ' + (exo.hint || '');
    playIncorrect();
    exoResults.push(false);
  }

  const area = document.getElementById('exerciseArea');
  const nextBtn = document.createElement('div');
  nextBtn.className = 'next-btn-area';
  nextBtn.id = 'nextBtnArea';

  if (currentExoIdx < currentLesson.exercises.length - 1) {
    nextBtn.innerHTML = `<button class="btn btn-primary" onclick="nextExercise()">Question suivante →</button>`;
  } else {
    nextBtn.innerHTML = `<button class="btn btn-primary" onclick="finishLesson()">Voir le résultat 🎉</button>`;
  }
  area.appendChild(nextBtn);
}

// ===================== LISTEN HANDLER =====================

function playListenWord() {
  const exo = currentLesson.exercises[currentExoIdx];
  if (!exo.word) return;

  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(exo.word);
    utterance.lang = 'ru-RU';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  }
}

function initListenExercise(exo) {
  setTimeout(() => playListenWord(), 300);
}

// ===================== ORDER HANDLER =====================

let selectedOrderLetters = [];

function clickOrderLetter(el) {
  const letter = el.dataset.letter;
  if (el.classList.contains('used')) return;

  el.classList.add('used');
  selectedOrderLetters.push(letter);

  const answerEl = document.getElementById('orderAnswer');
  const chip = document.createElement('span');
  chip.className = 'letter-chip';
  chip.textContent = letter;
  chip.dataset.letter = letter;
  chip.onclick = function() { removeOrderLetter(this, letter); };
  answerEl.appendChild(chip);

  const exo = currentLesson.exercises[currentExoIdx];
  if (selectedOrderLetters.length === exo.word.length) {
    checkOrderAnswer(exo);
  }
}

function removeOrderLetter(el, letter) {
  el.remove();
  selectedOrderLetters = selectedOrderLetters.filter(l => l !== letter);
  const bank = document.getElementById('letterBank');
  const chips = bank.querySelectorAll('.letter-chip');
  for (let c of chips) {
    if (c.dataset.letter === letter && c.classList.contains('used')) {
      c.classList.remove('used');
      break;
    }
  }
}

function resetOrder() {
  selectedOrderLetters = [];
  document.getElementById('orderAnswer').innerHTML = '';
  document.querySelectorAll('#letterBank .letter-chip').forEach(c => c.classList.remove('used'));
  document.getElementById('exoFeedback').className = 'exo-feedback';
  document.getElementById('exoFeedback').textContent = '';
}

function checkOrderAnswer(exo) {
  const answer = selectedOrderLetters.join('');
  const allBtns = document.querySelectorAll('#letterBank .letter-chip');
  allBtns.forEach(b => b.style.cursor = 'default');

  if (answer === exo.word) {
    document.getElementById('exoFeedback').className = 'exo-feedback success';
    document.getElementById('exoFeedback').textContent = '✅ Parfait ! ' + (exo.hint || '');
    playCorrect();
    exoResults.push(true);
  } else {
    document.getElementById('exoFeedback').className = 'exo-feedback error';
    document.getElementById('exoFeedback').textContent = '❌ Ce n\'est pas ça. La réponse était : ' + exo.word + '. ' + (exo.hint || '');
    playIncorrect();
    exoResults.push(false);
  }

  const area = document.getElementById('exerciseArea');
  const existing = document.getElementById('nextBtnArea');
  if (existing) existing.remove();

  const nextBtn = document.createElement('div');
  nextBtn.className = 'next-btn-area';
  nextBtn.id = 'nextBtnArea';

  if (currentExoIdx < currentLesson.exercises.length - 1) {
    nextBtn.innerHTML = `<button class="btn btn-primary" onclick="nextExercise()">Question suivante →</button>`;
  } else {
    nextBtn.innerHTML = `<button class="btn btn-primary" onclick="finishLesson()">Voir le résultat 🎉</button>`;
  }
  area.appendChild(nextBtn);
}

// ===================== SPEAK HANDLER =====================

function startSpeak() {
  const btn = document.getElementById('speakBtn');
  const exo = currentLesson.exercises[currentExoIdx];

  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    document.getElementById('exoFeedback').className = 'exo-feedback error';
    document.getElementById('exoFeedback').textContent = '❌ La reconnaissance vocale n\'est pas supportée. Utilise Chrome.';
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.lang = 'ru-RU';
  recognition.continuous = false;
  recognition.interimResults = false;

  btn.classList.add('listening');
  btn.disabled = true;
  btn.textContent = '⏺️';
  document.getElementById('exoFeedback').className = 'exo-feedback';
  document.getElementById('exoFeedback').textContent = '🎤 Parle maintenant...';

  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript.toLowerCase().trim();
    btn.classList.remove('listening');
    btn.disabled = false;
    btn.textContent = '🎤';

    const expected = exo.word.toLowerCase().trim();
    const isCorrect = transcript.includes(expected) || levenshteinDistance(transcript, expected) <= 2;

    if (isCorrect) {
      document.getElementById('exoFeedback').className = 'exo-feedback success';
      document.getElementById('exoFeedback').textContent = `✅ Bien dit ! Tu as dit : "${transcript}"`;
      playCorrect();
      exoResults.push(true);
    } else {
      document.getElementById('exoFeedback').className = 'exo-feedback error';
      document.getElementById('exoFeedback').textContent = `❌ Essaye encore. Tu as dit : "${transcript}". Attendait : ${exo.word}`;
      playIncorrect();
      exoResults.push(false);
    }

    const area = document.getElementById('exerciseArea');
    const existing = document.getElementById('nextBtnArea');
    if (existing) existing.remove();

    const nextBtn = document.createElement('div');
    nextBtn.className = 'next-btn-area';
    nextBtn.id = 'nextBtnArea';

    if (currentExoIdx < currentLesson.exercises.length - 1) {
      nextBtn.innerHTML = `<button class="btn btn-primary" onclick="nextExercise()">Question suivante →</button>`;
    } else {
      nextBtn.innerHTML = `<button class="btn btn-primary" onclick="finishLesson()">Voir le résultat 🎉</button>`;
    }
    area.appendChild(nextBtn);
  };

  recognition.onerror = function() {
    btn.classList.remove('listening');
    btn.disabled = false;
    btn.textContent = '🎤';
    document.getElementById('exoFeedback').className = 'exo-feedback error';
    document.getElementById('exoFeedback').textContent = '❌ Je n\'ai pas entendu. Réessaie.';
  };

  recognition.start();
}

function levenshteinDistance(a, b) {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b[i-1] === a[j-1]) matrix[i][j] = matrix[i-1][j-1];
      else matrix[i][j] = Math.min(
        matrix[i-1][j-1] + 1,
        matrix[i][j-1] + 1,
        matrix[i-1][j] + 1
      );
    }
  }
  return matrix[b.length][a.length];
}

// ===================== NAVIGATION =====================

function nextExercise() {
  currentExoIdx++;
  renderExercise();
  document.getElementById('exoFeedback').textContent = '';
}

function finishLesson() {
  const lesson = currentLesson;
  const total = lesson.exercises.length;
  const correct = exoResults.filter(r => r).length;
  const percent = Math.round((correct / total) * 100);

  const xpEarned = Math.round(lesson.xp * (correct / total));

  if (!state.completedLessons.includes(lesson.id)) {
    state.completedLessons.push(lesson.id);
    state.xp += xpEarned;

    checkBadges();

    saveState();
  }

  const container = document.getElementById('lessonContent');
  container.innerHTML = `
    <div class="lesson-result">
      <div class="result-icon">${percent >= 80 ? '🎉' : percent >= 50 ? '👍' : '💪'}</div>
      <h3>${percent >= 80 ? 'Excellent !' : percent >= 50 ? 'Bien !' : 'Continue à pratiquer !'}</h3>
      <p>${correct}/${total} réponses correctes</p>
      <div style="font-size:2rem;color:var(--burgundy);font-weight:700;">+${xpEarned} XP</div>
      <div style="margin-top:1.5rem;">
        <button class="btn btn-primary" onclick="closeLesson()">Retour au parcours 🗺️</button>
      </div>
    </div>
  `;

  renderStreakBar();
}

function checkBadges() {
  const badges = [
    { id: 'first-lesson', name: 'Premier pas', icon: '🌱', condition: () => state.completedLessons.length >= 1 },
    { id: 'streak-3', name: '3 jours !', icon: '🔥', condition: () => state.streak >= 3 },
    { id: 'streak-7', name: 'Semaine complète !', icon: '🔥🔥', condition: () => state.streak >= 7 },
    { id: 'xp-100', name: '100 XP', icon: '⭐', condition: () => state.xp >= 100 },
    { id: 'xp-250', name: '250 XP', icon: '🌟', condition: () => state.xp >= 250 },
    { id: 'xp-500', name: '500 XP', icon: '💎', condition: () => state.xp >= 500 },
    { id: 'half-way', name: 'À mi-chemin', icon: '🏃', condition: () => state.completedLessons.length >= 6 },
    { id: 'all-lessons', name: 'Tout maîtriser !', icon: '🏆', condition: () => state.completedLessons.length >= 14 },
  ];

  badges.forEach(b => {
    if (!state.badges.includes(b.id) && b.condition()) {
      state.badges.push(b.id);
      setTimeout(() => {
        playCorrect();
        const badge = badges.find(bb => bb.id === b.id);
        if (badge) {
          showFoxyMessage(`🏆 Tu as débloqué le badge ${badge.icon} ${badge.name} !`);
        }
      }, 500);
    }
  });
}

function showFoxyMessage(msg) {
  const div = document.createElement('div');
  div.style.cssText = `
    position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
    background:linear-gradient(135deg, var(--pink-light), var(--lavender-light));
    border:3px solid var(--pink); border-radius:24px; padding:2rem 3rem;
    text-align:center; z-index:1000; box-shadow:0 20px 60px rgba(0,0,0,0.15);
    animation:slideIn 0.4s ease; max-width:400px;
  `;
  div.innerHTML = `
    <div style="font-size:4rem;margin-bottom:0.5rem;">🦊</div>
    <p style="font-size:1.2rem;font-weight:600;color:var(--pink-dark);margin-bottom:0.5rem;">${msg}</p>
    <button class="btn btn-primary" onclick="this.parentElement.remove()" style="margin-top:1rem;">Yay ! 🎉</button>
  `;
  document.body.appendChild(div);
}

function closeLesson() {
  document.getElementById('lessonPanel').classList.remove('visible');
  currentLesson = null;
  renderSkillTree();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================== EXPORTS =====================

window.initParcours = initParcours;
window.handleChoice = handleChoice;
window.nextExercise = nextExercise;
window.finishLesson = finishLesson;
window.closeLesson = closeLesson;
window.playListenWord = playListenWord;
window.clickOrderLetter = clickOrderLetter;
window.resetOrder = resetOrder;
window.startSpeak = startSpeak;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TIERS, initParcours, getLevel, isLessonUnlocked };
}
