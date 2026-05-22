'use strict';

// Liste de mots russes à pratiquer
export const motsRusses = [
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

/**
 * Joue un feedback audio (correct ou incorrect)
 * @param {boolean} isCorrect - true si correct, false si incorrect
 */
export function playFeedback(isCorrect) {
  try {
    const audio = new Audio(isCorrect ? '/assets/audio/correct.mp3' : '/assets/audio/incorrect.mp3');
    audio.volume = 0.7;
    audio.play().catch(err => console.warn('Impossible de jouer le feedback audio:', err));
  } catch (err) {
    console.warn('Erreur audio:', err);
  }
}

/**
 * Change le mot affiché aléatoirement
 */
export function changerMot() {
  const idx = Math.floor(Math.random() * motsRusses.length);
  motActuel = motsRusses[idx];
  
  const display = document.getElementById('wordDisplay');
  if (display) display.textContent = motActuel.mot;
  
  const resultat = document.getElementById('resultat');
  const feedback = document.getElementById('feedback');
  if (resultat) resultat.textContent = '';
  if (feedback) {
    feedback.textContent = '';
    feedback.className = 'feedback-text';
  }
}

/**
 * Démarre la reconnaissance vocale
 */
export function demarrerReconnaissance() {
  const micBtn = document.getElementById('micBtn');
  const resultat = document.getElementById('resultat');
  const feedback = document.getElementById('feedback');
  
  if (!micBtn || !resultat || !feedback) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    resultat.textContent = '❌ La reconnaissance vocale n\'est pas supportée par votre navigateur. Utilisez Chrome ou Edge.';
    return;
  }

  if (ecouteEnCours && reconnaissance) {
    reconnaissance.stop();
    return;
  }

  reconnaissance = new SpeechRecognition();
  reconnaissance.lang = 'ru-RU';
  reconnaissance.continuous = false;
  reconnaissance.interimResults = false;
  reconnaissance.maxAlternatives = 3;

  ecouteEnCours = true;
  micBtn.classList.add('listening');
  micBtn.disabled = true;
  resultat.textContent = '🎤 Écoute...';
  feedback.textContent = '';
  feedback.className = 'feedback-text';

  reconnaissance.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    resultat.textContent = `Vous avez dit : "${transcript}"`;
    
    const motAttendu = motActuel.mot.toLowerCase();
    const motsPrononces = transcript.split(' ');
    const correspondance = motsPrononces.some(m => m.includes(motAttendu) || motAttendu.includes(m));
    
    if (correspondance) {
      feedback.textContent = '✅ Parfait ! 🎉';
      feedback.className = 'feedback-text success';
      playFeedback(true);
    } else {
      feedback.textContent = `❌ Pas tout à fait. Essayez : "${motActuel.mot}" (${motActuel.transcription})`;
      feedback.className = 'feedback-text error';
      playFeedback(false);
    }
    arreterEcoute();
  };

  reconnaissance.onerror = (event) => {
    console.error('Erreur reconnaissance:', event.error);
    
    const messages = {
      'no-speech': '⏰ Aucun discours détecté. Réessayez.',
      'audio-capture': '🎙️ Microphone non trouvé. Vérifiez vos permissions.',
      'not-allowed': '🚫 Permission microphone refusée.',
    };
    resultat.textContent = messages[event.error] || `❌ Erreur : ${event.error}`;
    feedback.textContent = `Le mot était : "${motActuel.mot}" (${motActuel.transcription})`;
    feedback.className = 'feedback-text error';
    playFeedback(false);
    arreterEcoute();
  };

  reconnaissance.onend = () => arreterEcoute();

  try {
    reconnaissance.start();
  } catch (err) {
    console.error('Erreur démarrage:', err);
    resultat.textContent = '❌ Impossible de démarrer la reconnaissance vocale.';
    arreterEcoute();
  }
}

function arreterEcoute() {
  ecouteEnCours = false;
  const micBtn = document.getElementById('micBtn');
  if (micBtn) {
    micBtn.classList.remove('listening');
    micBtn.disabled = false;
  }
  if (reconnaissance) {
    try { reconnaissance.stop(); } catch (e) { /* ignore */ }
    reconnaissance = null;
  }
}

// Attacher les fonctions à window pour une utilisation dans les attributs onclick HTML
window.playFeedback = playFeedback;
window.changerMot = changerMot;
window.demarrerReconnaissance = demarrerReconnaissance;
