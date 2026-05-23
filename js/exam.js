'use strict';

const examData = {
  questions: [
    { type: 'vocab', question: 'Que signifie « Привет » ?', options: ['Bonjour', 'Merci', 'Au revoir', 'S\'il vous plaît'], reponse: 0 },
    { type: 'vocab', question: 'Que signifie « Спасибо » ?', options: ['Bonjour', 'Merci', 'Oui', 'Non'], reponse: 1 },
    { type: 'vocab', question: 'Que signifie « Молоко » ?', options: ['Lait', 'Pain', 'Eau', 'Thé'], reponse: 0 },
    { type: 'vocab', question: 'Que signifie « Кошка » ?', options: ['Chien', 'Chat', 'Maison', 'Forêt'], reponse: 1 },
    { type: 'vocab', question: 'Que signifie « Хорошо » ?', options: ['Mal', 'Bien', 'Bonjour', 'Merci'], reponse: 1 },
    { type: 'vocab', question: 'Que signifie « Школа » ?', options: ['École', 'Livre', 'Ami', 'Famille'], reponse: 0 },
    { type: 'traduction', question: 'Comment dit-on « Merci » en russe ?', options: ['Привет', 'Спасибо', 'Пока', 'Да'], reponse: 1 },
    { type: 'traduction', question: 'Comment dit-on « Eau » en russe ?', options: ['Молоко', 'Хлеб', 'Вода', 'Чай'], reponse: 2 },
    { type: 'traduction', question: 'Comment dit-on « Maison » en russe ?', options: ['Кошка', 'Собака', 'Дом', 'Лес'], reponse: 2 },
    { type: 'traduction', question: 'Comment dit-on « Ami » en russe ?', options: ['Друг', 'Враг', 'Семья', 'Школа'], reponse: 0 },
    { type: 'alphabet', question: 'Quelle lettre est « Б » ?', options: ['A', 'B', 'V', 'G'], reponse: 1 },
    { type: 'alphabet', question: 'Quelle lettre est « Г » ?', options: ['D', 'G', 'H', 'K'], reponse: 1 },
    { type: 'alphabet', question: 'Combien de lettres dans l\'alphabet russe ?', options: ['26', '30', '33', '36'], reponse: 2 },
    { type: 'phrase', question: 'Que signifie « Я потерялся » ?', options: ['Je suis fatigué', 'Je suis perdu', 'Je suis content', 'J\'ai faim'], reponse: 1 },
    { type: 'phrase', question: 'Que signifie « Помогите » ?', options: ['Merci', 'S\'il vous plaît', 'Aidez-moi', 'Au revoir'], reponse: 2 },
  ],
};

let examQuestions = [];
let examIndex = 0;
let examScore = 0;
let examCorrect = 0;
let examAnswers = [];
let examEnCours = false;

function startExam() {
  examQuestions = [...examData.questions].sort(() => Math.random() - 0.5);
  examIndex = 0;
  examScore = 0;
  examCorrect = 0;
  examAnswers = [];
  examEnCours = true;
  
  document.getElementById('examIntro').style.display = 'none';
  document.getElementById('examArea').style.display = 'block';
  document.getElementById('examResult').style.display = 'none';
  
  showExamQuestion();
}

function showExamQuestion() {
  if (examIndex >= examQuestions.length) {
    finishExam();
    return;
  }
  
  const q = examQuestions[examIndex];
  document.getElementById('examQuestion').textContent = q.question;
  document.getElementById('examProgress').textContent = `Question ${examIndex + 1} / ${examQuestions.length}`;
  document.getElementById('examType').textContent = 
    q.type === 'vocab' ? '📖 Vocabulaire' : 
    q.type === 'traduction' ? '🌍 Traduction' :
    q.type === 'alphabet' ? '🔤 Alphabet' : '💬 Phrase';
  
  const zone = document.getElementById('examOptions');
  zone.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-outline exam-opt-btn';
    btn.textContent = opt;
    btn.dataset.index = i;
    btn.addEventListener('click', () => answerExam(i));
    zone.appendChild(btn);
  });
  
  document.getElementById('examFeedback').textContent = '';
  document.getElementById('examFeedback').className = 'exam-feedback';
  document.querySelectorAll('.exam-opt-btn').forEach(b => b.disabled = false);
}

function answerExam(chosen) {
  const q = examQuestions[examIndex];
  const correct = chosen === q.reponse;
  
  examAnswers.push({ question: q.question, chosen, correct: q.reponse, isCorrect: correct });
  
  const fb = document.getElementById('examFeedback');
  if (correct) {
    fb.textContent = '✅ Correct !';
    fb.className = 'exam-feedback success';
    examScore += 10;
    examCorrect++;
    playExamSound(true);
  } else {
    fb.textContent = `❌ Non. La bonne réponse était : ${q.options[q.reponse]}`;
    fb.className = 'exam-feedback error';
    playExamSound(false);
  }
  
  document.getElementById('examLiveScore').textContent = `${examScore} pts (${examCorrect}/${examIndex + 1})`;
  document.querySelectorAll('.exam-opt-btn').forEach(b => b.disabled = true);
  
  setTimeout(() => {
    examIndex++;
    showExamQuestion();
  }, 1200);
}

function finishExam() {
  examEnCours = false;
  document.getElementById('examArea').style.display = 'none';
  document.getElementById('examResult').style.display = 'block';
  
  const pct = Math.round((examCorrect / examQuestions.length) * 100);
  let grade = '❌';
  if (pct >= 90) grade = '🌟 Excellent !';
  else if (pct >= 70) grade = '✅ Bien !';
  else if (pct >= 50) grade = '📚 Peut mieux faire';
  else grade = '🔄 À revoir';
  
  document.getElementById('examGrade').textContent = grade;
  document.getElementById('examPct').textContent = `${pct}%`;
  document.getElementById('examCorrectCount').textContent = `${examCorrect} / ${examQuestions.length}`;
  document.getElementById('examFinalScore').textContent = `${examScore} points`;
  
  // Save exam score
  const saved = JSON.parse(localStorage.getItem('examHistory') || '[]');
  saved.push({ date: new Date().toISOString(), score: examScore, pct, correct: examCorrect, total: examQuestions.length });
  localStorage.setItem('examHistory', JSON.stringify(saved));
}

function playExamSound(correct) {
  try {
    const a = new Audio(correct ? 'assets/audio/correct.mp3' : 'assets/audio/incorrect.mp3');
    a.volume = 0.3; a.play().catch(() => {});
  } catch (e) {}
}

window.startExam = startExam;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { examData, startExam };
}
