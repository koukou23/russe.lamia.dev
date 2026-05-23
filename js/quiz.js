'use strict';

const quizQuestions = [
  { ru: 'Привет', fr: 'Bonjour', options: ['Bonjour', 'Merci', 'Au revoir', 'S\'il vous plaît'] },
  { ru: 'Спасибо', fr: 'Merci', options: ['Bonjour', 'Merci', 'Oui', 'Non'] },
  { ru: 'Пожалуйста', fr: 'S\'il vous plaît', options: ['S\'il vous plaît', 'Merci', 'Bien', 'Mal'] },
  { ru: 'До свидания', fr: 'Au revoir', options: ['Au revoir', 'Bonjour', 'Bien', 'Merci'] },
  { ru: 'Хорошо', fr: 'Bien', options: ['Bien', 'Mal', 'Bonjour', 'Merci'] },
  { ru: 'Плохо', fr: 'Mal', options: ['Mal', 'Bien', 'Oui', 'Non'] },
  { ru: 'Да', fr: 'Oui', options: ['Oui', 'Non', 'Merci', 'Bonjour'] },
  { ru: 'Нет', fr: 'Non', options: ['Non', 'Oui', 'Bien', 'Mal'] },
  { ru: 'Молоко', fr: 'Lait', options: ['Lait', 'Pain', 'Eau', 'Thé'] },
  { ru: 'Хлеб', fr: 'Pain', options: ['Pain', 'Lait', 'Eau', 'Thé'] },
  { ru: 'Вода', fr: 'Eau', options: ['Eau', 'Lait', 'Pain', 'Thé'] },
  { ru: 'Кошка', fr: 'Chat', options: ['Chat', 'Chien', 'Maison', 'Forêt'] },
  { ru: 'Собака', fr: 'Chien', options: ['Chien', 'Chat', 'Maison', 'Forêt'] },
  { ru: 'Дом', fr: 'Maison', options: ['Maison', 'Chat', 'Chien', 'Forêt'] },
  { ru: 'Лес', fr: 'Forêt', options: ['Forêt', 'Maison', 'Rivière', 'Ami'] },
  { ru: 'Река', fr: 'Rivière', options: ['Rivière', 'Forêt', 'Maison', 'Ami'] },
  { ru: 'Друг', fr: 'Ami', options: ['Ami', 'Famille', 'École', 'Livre'] },
  { ru: 'Школа', fr: 'École', options: ['École', 'Livre', 'Ami', 'Famille'] },
  { ru: 'Книга', fr: 'Livre', options: ['Livre', 'École', 'Ami', 'Famille'] },
  { ru: 'Город', fr: 'Ville', options: ['Ville', 'Pays', 'Jour', 'Nuit'] },
];

let questionsActives = [];
let questionIndex = 0;
let scoreQuiz = 0;
let bonnesReponses = 0;
let mauvaisesReponses = 0;
let enReponse = false;

function initQuiz() {
  questionsActives = [...quizQuestions];
  for (let i = questionsActives.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questionsActives[i], questionsActives[j]] = [questionsActives[j], questionsActives[i]];
  }
  questionIndex = 0;
  scoreQuiz = parseInt(localStorage.getItem('quizScore')) || 0;
  bonnesReponses = 0;
  mauvaisesReponses = 0;
  enReponse = false;
  afficherQuestion();
  mettreAJourScore();
}

function afficherQuestion() {
  if (questionIndex >= questionsActives.length) {
    terminerQuiz();
    return;
  }
  
  enReponse = true;
  const q = questionsActives[questionIndex];
  
  document.getElementById('questionTexte').textContent = `« ${q.ru} »`;
  document.getElementById('questionProgres').textContent = `${questionIndex + 1} / ${questionsActives.length}`;
  
  const zoneReponses = document.getElementById('zoneReponses');
  zoneReponses.innerHTML = '';
  
  // Mélanger les options
  const opts = [...q.options].sort(() => Math.random() - 0.5);
  
  opts.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-outline reponse-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => verifierReponse(opt, q.fr));
    zoneReponses.appendChild(btn);
  });
  
  document.getElementById('feedbackQuiz').textContent = '';
  document.getElementById('feedbackQuiz').className = 'feedback-quiz';
}

function verifierReponse(choisie, correcte) {
  if (!enReponse) return;
  enReponse = false;
  
  const correct = choisie === correcte;
  const fb = document.getElementById('feedbackQuiz');
  
  if (correct) {
    fb.textContent = '✅ Correct ! +10 points';
    fb.className = 'feedback-quiz success';
    scoreQuiz += 10;
    bonnesReponses++;
    jouerSon(true);
  } else {
    fb.textContent = `❌ Non. La réponse était : ${correcte}`;
    fb.className = 'feedback-quiz error';
    mauvaisesReponses++;
    jouerSon(false);
  }
  
  localStorage.setItem('quizScore', scoreQuiz.toString());
  mettreAJourScore();
  
  // Désactiver tous les boutons
  document.querySelectorAll('.reponse-btn').forEach(b => b.disabled = true);
  
  setTimeout(() => {
    questionIndex++;
    afficherQuestion();
  }, 1500);
}

function mettreAJourScore() {
  document.getElementById('scoreQuiz').textContent = scoreQuiz;
  document.getElementById('statsQuiz').textContent = `✅ ${bonnesReponses}  ❌ ${mauvaisesReponses}`;
}

function terminerQuiz() {
  const pct = questionsActives.length > 0 ? Math.round((bonnesReponses / questionsActives.length) * 100) : 0;
  document.getElementById('questionTexte').textContent = '🎉 Quiz terminé !';
  document.getElementById('zoneReponses').innerHTML = `
    <div style="text-align:center;padding:2rem;">
      <p style="font-size:1.5rem;color:var(--burgundy);">✅ ${bonnesReponses} / ${questionsActives.length} bonnes réponses</p>
      <p style="font-size:2rem;font-weight:700;color:var(--burgundy);">${pct}%</p>
      <p>Score total : ${scoreQuiz} pts</p>
      <button class="btn btn-primary mt-2" onclick="initQuiz()">🔄 Recommencer</button>
    </div>`;
  document.getElementById('feedbackQuiz').textContent = '';
}

function jouerSon(correct) {
  try {
    const a = new Audio(correct ? 'assets/audio/correct.mp3' : 'assets/audio/incorrect.mp3');
    a.volume = 0.3; a.play().catch(() => {});
  } catch (e) {}
}

window.initQuiz = initQuiz;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { quizQuestions, initQuiz };
}
