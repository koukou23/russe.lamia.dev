'use strict';

// Alphabet russe complet avec prononciation
const alphabet = [
  { letter: 'А', lower: 'а', name: 'а', pron: 'a', example: 'Арбуз (pastèque)', sound: 'a' },
  { letter: 'Б', lower: 'б', name: 'бэ', pron: 'b', example: 'Банк (banque)', sound: 'b' },
  { letter: 'В', lower: 'в', name: 'вэ', pron: 'v', example: 'Вода (eau)', sound: 'v' },
  { letter: 'Г', lower: 'г', name: 'гэ', pron: 'g', example: 'Город (ville)', sound: 'g' },
  { letter: 'Д', lower: 'д', name: 'дэ', pron: 'd', example: 'Дом (maison)', sound: 'd' },
  { letter: 'Е', lower: 'е', name: 'е', pron: 'yé', example: 'Еда (nourriture)', sound: 'ye' },
  { letter: 'Ё', lower: 'ё', name: 'ё', pron: 'yo', example: 'Ёлка (sapin)', sound: 'yo' },
  { letter: 'Ж', lower: 'ж', name: 'жэ', pron: 'j', example: 'Жук (scarabée)', sound: 'zh' },
  { letter: 'З', lower: 'з', name: 'зэ', pron: 'z', example: 'Замок (château)', sound: 'z' },
  { letter: 'И', lower: 'и', name: 'и', pron: 'i', example: 'Игра (jeu)', sound: 'i' },
  { letter: 'Й', lower: 'й', name: 'й', pron: 'ï', example: 'Йогурт (yaourt)', sound: 'y' },
  { letter: 'К', lower: 'к', name: 'ка', pron: 'k', example: 'Кот (chat)', sound: 'k' },
  { letter: 'Л', lower: 'л', name: 'эль', pron: 'l', example: 'Лес (forêt)', sound: 'l' },
  { letter: 'М', lower: 'м', name: 'эм', pron: 'm', example: 'Молоко (lait)', sound: 'm' },
  { letter: 'Н', lower: 'н', name: 'эн', pron: 'n', example: 'Нос (nez)', sound: 'n' },
  { letter: 'О', lower: 'о', name: 'о', pron: 'o', example: 'Окно (fenêtre)', sound: 'o' },
  { letter: 'П', lower: 'п', name: 'пэ', pron: 'p', example: 'Парк (parc)', sound: 'p' },
  { letter: 'Р', lower: 'р', name: 'эр', pron: 'r', example: 'Рыба (poisson)', sound: 'r' },
  { letter: 'С', lower: 'с', name: 'эс', pron: 's', example: 'Солнце (soleil)', sound: 's' },
  { letter: 'Т', lower: 'т', name: 'тэ', pron: 't', example: 'Театр (théâtre)', sound: 't' },
  { letter: 'У', lower: 'у', name: 'у', pron: 'ou', example: 'Утка (canard)', sound: 'u' },
  { letter: 'Ф', lower: 'ф', name: 'эф', pron: 'f', example: 'Флаг (drapeau)', sound: 'f' },
  { letter: 'Х', lower: 'х', name: 'ха', pron: 'kh', example: 'Хлеб (pain)', sound: 'kh' },
  { letter: 'Ц', lower: 'ц', name: 'цэ', pron: 'ts', example: 'Цирк (cirque)', sound: 'ts' },
  { letter: 'Ч', lower: 'ч', name: 'че', pron: 'tch', example: 'Чай (thé)', sound: 'ch' },
  { letter: 'Ш', lower: 'ш', name: 'ша', pron: 'ch', example: 'Школа (école)', sound: 'sh' },
  { letter: 'Щ', lower: 'щ', name: 'ща', pron: 'chtch', example: 'Щука (brochet)', sound: 'sch' },
  { letter: 'Ъ', lower: 'ъ', name: 'твёрдый знак', pron: 'signe dur', example: 'Объявление (annonce)', sound: '' },
  { letter: 'Ы', lower: 'ы', name: 'ы', pron: 'y', example: 'Сыр (fromage)', sound: 'y' },
  { letter: 'Ь', lower: 'ь', name: 'мягкий знак', pron: 'signe mou', example: 'Письмо (lettre)', sound: '' },
  { letter: 'Э', lower: 'э', name: 'э', pron: 'è', example: 'Эта (celle-ci)', sound: 'e' },
  { letter: 'Ю', lower: 'ю', name: 'ю', pron: 'you', example: 'Юг (sud)', sound: 'yu' },
  { letter: 'Я', lower: 'я', name: 'я', pron: 'ya', example: 'Яблоко (pomme)', sound: 'ya' },
];

let indexCourant = 0;
let modePratique = false;

function initAlphabet() {
  indexCourant = 0;
  afficherLettre(0);
  mettreAJourProgression();
}

function afficherLettre(idx) {
  if (idx < 0 || idx >= alphabet.length) return;
  indexCourant = idx;
  const l = alphabet[idx];
  
  const titleEl = document.getElementById('lettreTitre');
  if (titleEl) titleEl.textContent = `${l.letter} ${l.lower}`;
  
  const pronEl = document.getElementById('lettrePrononciation');
  if (pronEl) pronEl.textContent = `[${l.pron}] — ${l.name}`;
  
  const exEl = document.getElementById('lettreExemple');
  if (exEl) exEl.textContent = l.example;
  
  const soundEl = document.getElementById('lettreSon');
  if (soundEl) soundEl.textContent = `Son : « ${l.sound} »`;
  
  const practiceEl = document.getElementById('lettrePratique');
  if (practiceEl) practiceEl.innerHTML = `
    <button class="btn btn-small btn-secondary" onclick="window.pratiquerLettre()">🎤 Prononcer ${l.letter}</button>
  `;
  
  // Highlight current in grid
  document.querySelectorAll('.letter-card').forEach((card, i) => {
    card.classList.toggle('active', i === idx);
  });
  
  mettreAJourProgression();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function lettreSuivante() {
  if (indexCourant < alphabet.length - 1) afficherLettre(indexCourant + 1);
}

function lettrePrecedente() {
  if (indexCourant > 0) afficherLettre(indexCourant - 1);
}

function mettreAJourProgression() {
  const progEl = document.getElementById('progression');
  if (progEl) progEl.textContent = `${indexCourant + 1} / ${alphabet.length}`;
}

function pratiquerLettre() {
  const l = alphabet[indexCourant];
  const resultEl = document.getElementById('micResult');
  if (!resultEl) return;
  
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    resultEl.textContent = '❌ Utilisez Chrome ou Edge.';
    resultEl.className = 'mic-result error';
    return;
  }
  
  resultEl.textContent = `🎤 Dites : "${l.letter}" ou "${l.lower}"`;
  resultEl.className = 'mic-result listening';
  
  const recognition = new SR();
  recognition.lang = 'ru-RU';
  recognition.continuous = false;
  recognition.interimResults = false;
  
  recognition.onresult = (event) => {
    const dit = event.results[0][0].transcript.toLowerCase();
    if (dit.includes(l.lower) || l.lower.includes(dit)) {
      resultEl.textContent = `✅ Parfait ! « ${l.letter} » ✓`;
      resultEl.className = 'mic-result success';
      jouerSon(true);
      // Auto-advance
      setTimeout(() => { if (indexCourant < alphabet.length - 1) lettreSuivante(); }, 1000);
    } else {
      resultEl.textContent = `❌ Essayez : « ${l.letter} » [${l.pron}]`;
      resultEl.className = 'mic-result error';
      jouerSon(false);
    }
  };
  
  recognition.onerror = () => {
    resultEl.textContent = '⏰ Réessayez.';
    resultEl.className = 'mic-result error';
  };
  
  try { recognition.start(); } catch (e) {
    resultEl.textContent = '❌ Erreur micro.';
    resultEl.className = 'mic-result error';
  }
}

function jouerSon(correct) {
  try {
    const a = new Audio(correct ? 'assets/audio/correct.mp3' : 'assets/audio/incorrect.mp3');
    a.volume = 0.3; a.play().catch(() => {});
  } catch (e) {}
}

function genererGrille() {
  const grid = document.getElementById('alphabetGrid');
  if (!grid) return;
  grid.innerHTML = '';
  alphabet.forEach((l, i) => {
    const div = document.createElement('div');
    div.className = 'letter-card';
    div.textContent = l.letter;
    div.dataset.index = i;
    div.addEventListener('click', () => afficherLettre(i));
    grid.appendChild(div);
  });
}

window.alphabet = alphabet;
window.initAlphabet = initAlphabet;
window.afficherLettre = afficherLettre;
window.lettreSuivante = lettreSuivante;
window.lettrePrecedente = lettrePrecedente;
window.pratiquerLettre = pratiquerLettre;
window.genererGrille = genererGrille;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { alphabet, initAlphabet, afficherLettre, lettreSuivante, lettrePrecedente, pratiquerLettre };
}
