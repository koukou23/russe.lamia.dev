'use strict';

const motsRusses = [
  { mot: 'Привет', transcription: 'Priviet', traduction: 'Bonjour' },
  { mot: 'Спасибо', transcription: 'Spasiba', traduction: 'Merci' },
  { mot: 'Пожалуйста', transcription: 'Pajalusta', traduction: 'S\'il vous plaît' },
  { mot: 'До свидания', transcription: 'Da svidania', traduction: 'Au revoir' },
  { mot: 'Как дела', transcription: 'Kak dela', traduction: 'Comment ça va' },
  { mot: 'Хорошо', transcription: 'Kharacho', traduction: 'Bien' },
  { mot: 'Плохо', transcription: 'Plokha', traduction: 'Mal' },
  { mot: 'Да', transcription: 'Da', traduction: 'Oui' },
  { mot: 'Нет', transcription: 'Niet', traduction: 'Non' },
  { mot: 'Меня зовут', transcription: 'Menia zavout', traduction: 'Je m\'appelle' },
  { mot: 'Я люблю', transcription: 'Ya lioubliou', traduction: 'J\'aime' },
  { mot: 'Россия', transcription: 'Rossiya', traduction: 'Russie' },
];

let motActuel = null;
let reconnaissance = null;
let ecouteEnCours = false;

function playFeedback(isCorrect) {
  try {
    const a = new Audio(isCorrect ? 'assets/audio/correct.mp3' : 'assets/audio/incorrect.mp3');
    a.volume = 0.7;
    a.play().catch(() => {});
  } catch (e) {}
}

function changerMot() {
  const idx = Math.floor(Math.random() * motsRusses.length);
  motActuel = motsRusses[idx];
  const display = document.getElementById('wordDisplay');
  if (display) display.textContent = motActuel.mot;
  const resultat = document.getElementById('resultat');
  const feedback = document.getElementById('feedback');
  if (resultat) resultat.textContent = '';
  if (feedback) { feedback.textContent = ''; feedback.className = 'feedback-text'; }
}

function demarrerReconnaissance() {
  const micBtn = document.getElementById('micBtn');
  const resultat = document.getElementById('resultat');
  const feedback = document.getElementById('feedback');
  if (!micBtn || !resultat || !feedback) return;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { resultat.textContent = '❌ Utilisez Chrome ou Edge.'; return; }
  if (ecouteEnCours && reconnaissance) { reconnaissance.stop(); return; }
  reconnaissance = new SR();
  reconnaissance.lang = 'ru-RU';
  reconnaissance.continuous = false;
  reconnaissance.interimResults = false;
  reconnaissance.maxAlternatives = 3;
  ecouteEnCours = true;
  micBtn.classList.add('listening');
  micBtn.disabled = true;
  resultat.textContent = '🎤 Écoute...';
  feedback.textContent = ''; feedback.className = 'feedback-text';
  reconnaissance.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    resultat.textContent = `Vous avez dit : "${transcript}"`;
    const motAttendu = motActuel.mot.toLowerCase();
    const correspond = transcript.includes(motAttendu) || motAttendu.includes(transcript);
    if (correspond) {
      feedback.textContent = '✅ Parfait ! 🎉';
      feedback.className = 'feedback-text success';
      playFeedback(true);
    } else {
      feedback.textContent = `❌ Essayez : "${motActuel.mot}" (${motActuel.transcription})`;
      feedback.className = 'feedback-text error';
      playFeedback(false);
    }
    arreterEcoute();
  };
  reconnaissance.onerror = (event) => {
    const msgs = { 'no-speech': '⏰ Aucun discours.', 'audio-capture': '🎙️ Micro introuvable.', 'not-allowed': '🚫 Micro refusé.' };
    resultat.textContent = msgs[event.error] || `❌ Erreur : ${event.error}`;
    feedback.textContent = `Le mot : "${motActuel.mot}" (${motActuel.transcription})`;
    feedback.className = 'feedback-text error';
    playFeedback(false);
    arreterEcoute();
  };
  reconnaissance.onend = () => arreterEcoute();
  try { reconnaissance.start(); } catch (e) { resultat.textContent = '❌ Erreur démarrage.'; arreterEcoute(); }
}

function arreterEcoute() {
  ecouteEnCours = false;
  const micBtn = document.getElementById('micBtn');
  if (micBtn) { micBtn.classList.remove('listening'); micBtn.disabled = false; }
  if (reconnaissance) { try { reconnaissance.stop(); } catch (e) {} reconnaissance = null; }
}

window.motsRusses = motsRusses;
window.playFeedback = playFeedback;
window.changerMot = changerMot;
window.demarrerReconnaissance = demarrerReconnaissance;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { motsRusses, playFeedback, changerMot, demarrerReconnaissance };
}
