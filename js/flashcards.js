'use strict';

const cartesVocab = [
  { ru: 'Привет', fr: 'Bonjour', cat: 'salutations' },
  { ru: 'Спасибо', fr: 'Merci', cat: 'salutations' },
  { ru: 'Пожалуйста', fr: 'S\'il vous plaît', cat: 'salutations' },
  { ru: 'До свидания', fr: 'Au revoir', cat: 'salutations' },
  { ru: 'Да', fr: 'Oui', cat: 'basique' },
  { ru: 'Нет', fr: 'Non', cat: 'basique' },
  { ru: 'Хорошо', fr: 'Bien', cat: 'basique' },
  { ru: 'Плохо', fr: 'Mal', cat: 'basique' },
  { ru: 'Меня зовут', fr: 'Je m\'appelle', cat: 'presentation' },
  { ru: 'Как дела', fr: 'Comment ça va', cat: 'presentation' },
  { ru: 'Я люблю', fr: 'J\'aime', cat: 'presentation' },
  { ru: 'Россия', fr: 'Russie', cat: 'voyage' },
  { ru: 'Молоко', fr: 'Lait', cat: 'nourriture' },
  { ru: 'Хлеб', fr: 'Pain', cat: 'nourriture' },
  { ru: 'Вода', fr: 'Eau', cat: 'nourriture' },
  { ru: 'Чай', fr: 'Thé', cat: 'nourriture' },
  { ru: 'Кошка', fr: 'Chat', cat: 'animaux' },
  { ru: 'Собака', fr: 'Chien', cat: 'animaux' },
  { ru: 'Дом', fr: 'Maison', cat: 'maison' },
  { ru: 'Лес', fr: 'Forêt', cat: 'nature' },
  { ru: 'Река', fr: 'Rivière', cat: 'nature' },
  { ru: 'Друг', fr: 'Ami', cat: 'personnes' },
  { ru: 'Семья', fr: 'Famille', cat: 'personnes' },
  { ru: 'Школа', fr: 'École', cat: 'education' },
  { ru: 'Книга', fr: 'Livre', cat: 'education' },
  { ru: 'Город', fr: 'Ville', cat: 'voyage' },
  { ru: 'Страна', fr: 'Pays', cat: 'voyage' },
  { ru: 'Человек', fr: 'Personne', cat: 'personnes' },
  { ru: 'Время', fr: 'Temps', cat: 'basique' },
  { ru: 'День', fr: 'Jour', cat: 'temps' },
  { ru: 'Ночь', fr: 'Nuit', cat: 'temps' },
  { ru: 'Солнце', fr: 'Soleil', cat: 'nature' },
];

let cartesActives = [];
let indexCarte = 0;
let retournee = false;
let scoreFlash = 0;
let su = 0;
let pasSu = 0;

function initFlashcards(categorie) {
  cartesActives = categorie && categorie !== 'toutes'
    ? cartesVocab.filter(c => c.cat === categorie)
    : [...cartesVocab];
  
  // Mélanger
  for (let i = cartesActives.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartesActives[i], cartesActives[j]] = [cartesActives[j], cartesActives[i]];
  }
  
  indexCarte = 0;
  retournee = false;
  scoreFlash = parseInt(localStorage.getItem('flashcardScore')) || 0;
  
  afficherCarte();
  mettreAJourStats();
  genererFiltres();
}

function afficherCarte() {
  if (cartesActives.length === 0) {
    const el = document.getElementById('flashcard');
    if (el) el.innerHTML = '<div class="no-cards">Aucune carte dans cette catégorie</div>';
    return;
  }
  
  const carte = cartesActives[indexCarte];
  const el = document.getElementById('flashcard');
  if (!el) return;
  
  el.className = 'flashcard' + (retournee ? ' flipped' : '');
  el.innerHTML = retournee
    ? `<div class="flashcard-face back"><strong>${carte.fr}</strong></div>`
    : `<div class="flashcard-face front"><strong>${carte.ru}</strong></div>`;
  
  document.getElementById('cardCount').textContent = `${indexCarte + 1} / ${cartesActives.length}`;
  document.getElementById('categorieLabel').textContent = carte.cat || 'général';
}

function retournerCarte() {
  if (cartesActives.length === 0) return;
  retournee = !retournee;
  afficherCarte();
}

function carteSuivante(repondu) {
  if (cartesActives.length === 0) return;
  
  if (repondu === true) { su++; scoreFlash += 5; }
  else if (repondu === false) { pasSu++; }
  
  localStorage.setItem('flashcardScore', scoreFlash.toString());
  mettreAJourStats();
  
  if (indexCarte < cartesActives.length - 1) {
    indexCarte++;
    retournee = false;
    afficherCarte();
  } else {
    document.getElementById('flashcard').innerHTML = `
      <div class="flashcard-face back" style="font-size:1.2rem;">
        🎉 Fini ! <br>
        ✅ ${su} su · ❌ ${pasSu} pas su<br>
        Score : ${scoreFlash} pts
      </div>`;
  }
}

function mettreAJourStats() {
  const el = document.getElementById('statsFlash');
  if (el) el.textContent = `✅ ${su}   ❌ ${pasSu}   Score: ${scoreFlash}`;
}

function genererFiltres() {
  const el = document.getElementById('filtresCategorie');
  if (!el) return;
  const cats = [...new Set(cartesVocab.map(c => c.cat))];
  el.innerHTML = '<button class="btn btn-small btn-outline" onclick="initFlashcards(\'toutes\')">Toutes</button>';
  cats.forEach(c => {
    el.innerHTML += `<button class="btn btn-small btn-outline" onclick="initFlashcards('${c}')">${c}</button>`;
  });
}

window.cartesVocab = cartesVocab;
window.initFlashcards = initFlashcards;
window.retournerCarte = retournerCarte;
window.carteSuivante = carteSuivante;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { cartesVocab, initFlashcards, retournerCarte, carteSuivante };
}
