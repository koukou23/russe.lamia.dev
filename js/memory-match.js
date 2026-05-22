'use strict';

// Paires de mots (russe → français)
export const paires = [
  { russe: 'Привет', fr: 'Bonjour' },
  { russe: 'Спасибо', fr: 'Merci' },
  { russe: 'Пожалуйста', fr: 'S\'il vous plaît' },
  { russe: 'До свидания', fr: 'Au revoir' },
  { russe: 'Хорошо', fr: 'Bien' },
  { russe: 'Россия', fr: 'Russie' },
  { russe: 'Молоко', fr: 'Lait' },
  { russe: 'Хлеб', fr: 'Pain' },
  { russe: 'Вода', fr: 'Eau' },
  { russe: 'Кошка', fr: 'Chat' },
  { russe: 'Собака', fr: 'Chien' },
  { russe: 'Дом', fr: 'Maison' },
];

let cartes = [];
let cartesRetournees = [];
let pairesTrouvees = 0;
let score = 0;
let verrouille = false;
let temporisateur = null;

/**
 * Joue un feedback audio pour le memory
 * @param {boolean} isCorrect
 */
export function playFeedbackMemory(isCorrect) {
  try {
    const audio = new Audio(isCorrect ? '/assets/audio/correct.mp3' : '/assets/audio/incorrect.mp3');
    audio.volume = 0.5;
    audio.play().catch(() => {});
  } catch (e) { /* ignore */ }
}

/**
 * Met à jour l'affichage du score
 */
function mettreAJourScore() {
  const scoreEl = document.getElementById('score');
  const pairesEl = document.getElementById('paires');
  const totalEl = document.getElementById('totalPaires');
  if (scoreEl) scoreEl.textContent = score;
  if (pairesEl) pairesEl.textContent = pairesTrouvees;
  if (totalEl) totalEl.textContent = 6;
}

/**
 * Retourne une carte
 * @param {number} index
 */
export function retournerCarte(index) {
  if (verrouille) return;

  const elements = document.querySelectorAll('.memory-card');
  const element = elements[index];
  
  if (!element || element.classList.contains('flipped') || element.classList.contains('matched')) return;
  if (cartesRetournees.length >= 2) return;

  element.classList.add('flipped');
  element.textContent = cartes[index].texte;
  cartesRetournees.push(index);

  if (cartesRetournees.length === 2) {
    verrouille = true;
    temporisateur = setTimeout(verifierCorrespondance, 800);
  }
}

function verifierCorrespondance() {
  if (cartesRetournees.length !== 2) return;

  const idx1 = cartesRetournees[0];
  const idx2 = cartesRetournees[1];
  const carte1 = cartes[idx1];
  const carte2 = cartes[idx2];
  const elements = document.querySelectorAll('.memory-card');

  const estPaire = (carte1.paireId === carte2.paireId) && (carte1.type !== carte2.type);

  if (estPaire) {
    elements[idx1].classList.add('matched');
    elements[idx2].classList.add('matched');
    pairesTrouvees++;
    score += 10;
    playFeedbackMemory(true);
    localStorage.setItem('memoryScore', score.toString());

    if (pairesTrouvees === 6) {
      setTimeout(() => {
        alert(`🎉 Félicitations ! Vous avez trouvé toutes les paires !\nScore final : ${score} points`);
      }, 500);
    }
  } else {
    elements[idx1].classList.remove('flipped');
    elements[idx2].classList.remove('flipped');
    elements[idx1].textContent = '?';
    elements[idx2].textContent = '?';
    if (score >= 2) score -= 2;
    playFeedbackMemory(false);
    localStorage.setItem('memoryScore', score.toString());
  }

  cartesRetournees = [];
  verrouille = false;
  temporisateur = null;
  mettreAJourScore();
}

/**
 * Initialise ou réinitialise le jeu
 */
export function initJeu() {
  if (temporisateur) {
    clearTimeout(temporisateur);
    temporisateur = null;
  }

  cartesRetournees = [];
  pairesTrouvees = 0;
  verrouille = false;
  score = parseInt(localStorage.getItem('memoryScore')) || 0;

  const pairesSelectionnees = paires.slice(0, 6);
  cartes = [];

  pairesSelectionnees.forEach((paire, index) => {
    cartes.push({ id: index, texte: paire.russe, type: 'russe', paireId: index });
    cartes.push({ id: index + 100, texte: paire.fr, type: 'fr', paireId: index });
  });

  // Mélanger Fisher-Yates
  for (let i = cartes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartes[i], cartes[j]] = [cartes[j], cartes[i]];
  }

  const grid = document.getElementById('memoryGrid');
  if (!grid) return;
  grid.innerHTML = '';

  cartes.forEach((carte, index) => {
    const div = document.createElement('div');
    div.className = 'memory-card';
    div.dataset.index = index;
    div.textContent = '?';
    div.addEventListener('click', () => retournerCarte(index));
    grid.appendChild(div);
  });

  mettreAJourScore();
}

// Attacher à window pour les attributs onclick HTML
window.initJeu = initJeu;
window.playFeedbackMemory = playFeedbackMemory;
window.retournerCarte = retournerCarte;
