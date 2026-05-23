'use strict';

const motsPendu = [
  { mot: 'ПРИВЕТ', indices: 'Salutation russe', difficulte: 1 },
  { mot: 'СПАСИБО', indices: 'Mot magique', difficulte: 1 },
  { mot: 'МОЛОКО', indices: 'Boisson blanche', difficulte: 1 },
  { mot: 'ХЛЕБ', indices: 'Nourriture de base', difficulte: 1 },
  { mot: 'ВОДА', indices: 'Liquide vital', difficulte: 1 },
  { mot: 'КОШКА', indices: 'Animal domestique', difficulte: 1 },
  { mot: 'СОБАКА', indices: 'Meilleur ami de l\'homme', difficulte: 1 },
  { mot: 'ДОМ', indices: 'Où l\'on vit', difficulte: 1 },
  { mot: 'ЛЕС', indices: 'Beaucoup d\'arbres', difficulte: 1 },
  { mot: 'РЕКА', indices: 'Elle coule', difficulte: 1 },
  { mot: 'РОССИЯ', indices: 'Grand pays', difficulte: 2 },
  { mot: 'ШКОЛА', indices: 'Où l\'on apprend', difficulte: 2 },
  { mot: 'УЧИТЕЛЬ', indices: 'Professeur en russe', difficulte: 2 },
  { mot: 'БИБЛИОТЕКА', indices: 'Beaucoup de livres', difficulte: 3 },
  { mot: 'ПРИКЛЮЧЕНИЕ', indices: 'Grande aventure', difficulte: 3 },
  { mot: 'ДОСТОПРИМЕЧАТЕЛЬНОСТЬ', indices: 'Lieu touristique', difficulte: 3 },
];

let motActuelPendu = '';
let indicesMot = '';
let lettresTrouvees = [];
let lettresRatees = [];
let erreursMax = 7;
let erreurs = 0;
let scorePendu = 0;
let partiesJouees = 0;
let partiesGagnees = 0;

const alphabetRusse = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');

function initPendu() {
  // Choisir un mot aléatoire selon difficulté
  const motsDispo = motsPendu.filter(m => !m.trouve);
  if (motsDispo.length === 0) {
    // Tous les mots ont été trouvés, réinitialiser
    motsPendu.forEach(m => m.trouve = false);
  }
  
  const idx = Math.floor(Math.random() * motsPendu.length);
  motActuelPendu = motsPendu[idx].mot;
  indicesMot = motsPendu[idx].indices;
  motsPendu[idx].trouve = true;
  
  lettresTrouvees = [];
  lettresRatees = [];
  erreurs = 0;
  
  scorePendu = parseInt(localStorage.getItem('penduScore')) || 0;
  partiesJouees = parseInt(localStorage.getItem('penduParties')) || 0;
  partiesGagnees = parseInt(localStorage.getItem('penduGagnees')) || 0;
  
  afficherPendu();
  genererClavier();
  mettreAJourStats();
}

function afficherPendu() {
  const motEl = document.getElementById('motCache');
  if (!motEl) return;
  
  motEl.innerHTML = motActuelPendu.split('').map(l =>
    lettresTrouvees.includes(l) ? l : '_'
  ).join(' ');
  
  const erreurEl = document.getElementById('dessinPendu');
  if (erreurEl) {
    const parties = ['🤷', '🙆', '🙅', '😰', '😨', '😱', '💀', '☠️'];
    erreurEl.textContent = parties[Math.min(erreurs, parties.length - 1)];
    erreurEl.style.fontSize = '3rem';
  }
  
  const indicesEl = document.getElementById('indicesMot');
  if (indicesEl) indicesEl.textContent = `💡 Indice : ${indicesMot}`;
  
  const lettresRateesEl = document.getElementById('lettresRatees');
  if (lettresRateesEl) lettresRateesEl.textContent = `Lettres ratées : ${lettresRatees.join(' ')}`;
  
  const erreursEl = document.getElementById('compteurErreurs');
  if (erreursEl) erreursEl.textContent = `Erreurs : ${erreurs} / ${erreursMax}`;
  
  // Vérifier victoire
  const gagne = motActuelPendu.split('').every(l => lettresTrouvees.includes(l));
  if (gagne) {
    scorePendu += 20;
    partiesGagnees++;
    localStorage.setItem('penduScore', scorePendu.toString());
    localStorage.setItem('penduGagnees', partiesGagnees.toString());
    mettreAJourStats();
    jouerSon(true);
    setTimeout(() => {
      motEl.innerHTML = `🎉 Gagné ! « ${motActuelPendu} » (+20 pts)`;
      document.querySelectorAll('.lettre-btn').forEach(b => b.disabled = true);
    }, 200);
  }
  
  // Vérifier défaite
  if (erreurs >= erreursMax) {
    jouerSon(false);
    partiesJouees++;
    localStorage.setItem('penduParties', partiesJouees.toString());
    setTimeout(() => {
      motEl.innerHTML = `💀 Perdu... Le mot était : « ${motActuelPendu} »`;
      document.querySelectorAll('.lettre-btn').forEach(b => b.disabled = true);
    }, 200);
  }
}

function proposerLettre(lettre) {
  if (erreurs >= erreursMax) return;
  if (lettresTrouvees.includes(lettre) || lettresRatees.includes(lettre)) return;
  
  if (motActuelPendu.includes(lettre)) {
    lettresTrouvees.push(lettre);
  } else {
    lettresRatees.push(lettre);
    erreurs++;
  }
  
  afficherPendu();
  mettreAJourStats();
  
  // Désactiver la lettre sur le clavier
  document.querySelectorAll('.lettre-btn').forEach(b => {
    if (b.textContent === lettre) b.disabled = true;
  });
}

function genererClavier() {
  const clavierEl = document.getElementById('clavier');
  if (!clavierEl) return;
  clavierEl.innerHTML = '';
  
  alphabetRusse.forEach(l => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-small btn-outline lettre-btn';
    btn.textContent = l;
    btn.addEventListener('click', () => proposerLettre(l));
    clavierEl.appendChild(btn);
  });
}

function mettreAJourStats() {
  const el = document.getElementById('statsPendu');
  if (el) el.textContent = `🎯 ${scorePendu} pts  🏆 ${partiesGagnees} gagnées  📊 ${partiesJouees} parties`;
}

function jouerSon(correct) {
  try {
    const a = new Audio(correct ? 'assets/audio/correct.mp3' : 'assets/audio/incorrect.mp3');
    a.volume = 0.3; a.play().catch(() => {});
  } catch (e) {}
}

window.initPendu = initPendu;
window.proposerLettre = proposerLettre;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { motsPendu, initPendu, proposerLettre };
}
