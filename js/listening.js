'use strict';

const listeningWords = [
  { ru: 'Привет', fr: 'Bonjour' },
  { ru: 'Спасибо', fr: 'Merci' },
  { ru: 'Пожалуйста', fr: 'S\'il vous plaît' },
  { ru: 'До свидания', fr: 'Au revoir' },
  { ru: 'Хорошо', fr: 'Bien' },
  { ru: 'Плохо', fr: 'Mal' },
  { ru: 'Да', fr: 'Oui' },
  { ru: 'Нет', fr: 'Non' },
  { ru: 'Молоко', fr: 'Lait' },
  { ru: 'Хлеб', fr: 'Pain' },
  { ru: 'Вода', fr: 'Eau' },
  { ru: 'Кошка', fr: 'Chat' },
  { ru: 'Собака', fr: 'Chien' },
  { ru: 'Дом', fr: 'Maison' },
  { ru: 'Лес', fr: 'Forêt' },
  { ru: 'Река', fr: 'Rivière' },
  { ru: 'Друг', fr: 'Ami' },
  { ru: 'Школа', fr: 'École' },
  { ru: 'Книга', fr: 'Livre' },
  { ru: 'Город', fr: 'Ville' },
];

let currentWord = null;
let currentOptions = [];
let listenScore = 0;
let listenCorrect = 0;
let listenTotal = 0;
let isListening = false;

function initListening() {
  listenScore = parseInt(localStorage.getItem('listenScore')) || 0;
  listenCorrect = 0;
  listenTotal = 0;
  updateListenStats();
  nextListenQuestion();
}

function nextListenQuestion() {
  const word = listeningWords[Math.floor(Math.random() * listeningWords.length)];
  currentWord = word;
  
  // Get 3 wrong options
  const others = listeningWords.filter(w => w.ru !== word.ru);
  const shuffled = others.sort(() => Math.random() - 0.5).slice(0, 3);
  currentOptions = [word.fr, ...shuffled.map(w => w.fr)].sort(() => Math.random() - 0.5);
  
  document.getElementById('listenWord').textContent = `🎧 « ${word.ru} »`;
  document.getElementById('listenCount').textContent = `${listenTotal + 1} / 20`;
  document.getElementById('listenFeedback').textContent = '';
  document.getElementById('listenFeedback').className = 'listen-feedback';
  
  const zone = document.getElementById('listenOptions');
  zone.innerHTML = '';
  currentOptions.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-outline listen-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => checkListenAnswer(opt, word.fr));
    zone.appendChild(btn);
  });
  
  document.querySelectorAll('.listen-btn').forEach(b => b.disabled = false);
  isListening = true;
}

function checkListenAnswer(chosen, correct) {
  if (!isListening) return;
  isListening = false;
  listenTotal++;
  
  const fb = document.getElementById('listenFeedback');
  if (chosen === correct) {
    fb.textContent = '✅ Correct ! +15 points';
    fb.className = 'listen-feedback success';
    listenScore += 15;
    listenCorrect++;
    playListenSound(true);
  } else {
    fb.textContent = `❌ La réponse était : ${correct}`;
    fb.className = 'listen-feedback error';
    playListenSound(false);
  }
  
  localStorage.setItem('listenScore', listenScore.toString());
  updateListenStats();
  
  document.querySelectorAll('.listen-btn').forEach(b => b.disabled = true);
  
  setTimeout(() => {
    if (listenTotal < 20) nextListenQuestion();
    else finishListening();
  }, 1500);
}

function finishListening() {
  const pct = Math.round((listenCorrect / listenTotal) * 100);
  document.getElementById('listenWord').textContent = '🎉 Exercice terminé !';
  document.getElementById('listenOptions').innerHTML = `
    <div style="text-align:center;padding:1.5rem;">
      <p style="font-size:1.5rem;color:var(--burgundy);">✅ ${listenCorrect} / ${listenTotal}</p>
      <p style="font-size:2rem;font-weight:700;">${pct}%</p>
      <button class="btn btn-primary mt-2" onclick="initListening()">🔄 Recommencer</button>
    </div>`;
}

function playListenSound(correct) {
  try {
    const a = new Audio(correct ? 'assets/audio/correct.mp3' : 'assets/audio/incorrect.mp3');
    a.volume = 0.3; a.play().catch(() => {});
  } catch (e) {}
}

function updateListenStats() {
  const el = document.getElementById('listenStats');
  if (el) el.textContent = `Score: ${listenScore}  ✅ ${listenCorrect}/${listenTotal}`;
}

function speakWord() {
  if (!currentWord) return;
  const utterance = new SpeechSynthesisUtterance(currentWord.ru);
  utterance.lang = 'ru-RU';
  utterance.rate = 0.8;
  speechSynthesis.speak(utterance);
}

window.initListening = initListening;
window.speakWord = speakWord;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { listeningWords, initListening };
}
