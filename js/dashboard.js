'use strict';

function initDashboard() {
  // Collecter les stats de tous les jeux
  const stats = {
    aventureScore: parseInt(localStorage.getItem('aventureRusse') ? JSON.parse(localStorage.getItem('aventureRusse')).score : 0),
    aventureMots: parseInt(localStorage.getItem('aventureRusse') ? JSON.parse(localStorage.getItem('aventureRusse')).motsAppris.length : 0),
    memoryScore: parseInt(localStorage.getItem('memoryScore')) || 0,
    quizScore: parseInt(localStorage.getItem('quizScore')) || 0,
    flashcardScore: parseInt(localStorage.getItem('flashcardScore')) || 0,
    penduScore: parseInt(localStorage.getItem('penduScore')) || 0,
    penduParties: parseInt(localStorage.getItem('penduParties')) || 0,
    penduGagnees: parseInt(localStorage.getItem('penduGagnees')) || 0,
    listenScore: parseInt(localStorage.getItem('listenScore')) || 0,
  };
  
  const totalScore = stats.aventureScore + stats.memoryScore + stats.quizScore + stats.flashcardScore + stats.penduScore + stats.listenScore;
  const totalMots = stats.aventureMots + 20; // 20 mots du quiz
  
  // Score total
  document.getElementById('totalScore').textContent = totalScore;
  document.getElementById('totalMots').textContent = totalMots;
  document.getElementById('totalJeux').textContent = '6';
  
  // Barres de progression
  const maxScore = Math.max(totalScore, 100);
  const jeux = [
    { name: 'Aventure', score: stats.aventureScore, max: maxScore, color: '#8B0000' },
    { name: 'Memory', score: stats.memoryScore, max: maxScore, color: '#F4C2A1' },
    { name: 'Quiz', score: stats.quizScore, max: maxScore, color: '#4CAF50' },
    { name: 'Flashcards', score: stats.flashcardScore, max: maxScore, color: '#2196F3' },
    { name: 'Pendu', score: stats.penduScore, max: maxScore, color: '#FF9800' },
    { name: 'Écoute', score: stats.listenScore, max: maxScore, color: '#9C27B0' },
  ];
  
  const container = document.getElementById('scoresDetails');
  if (container) {
    container.innerHTML = '';
    jeux.forEach(j => {
      const pct = maxScore > 0 ? Math.round((j.score / maxScore) * 100) : 0;
      const div = document.createElement('div');
      div.className = 'stat-bar-item';
      div.innerHTML = `
        <div style="display:flex;justify-content:space-between;margin-bottom:0.3rem;">
          <span>${j.name}</span>
          <span><strong>${j.score}</strong> pts</span>
        </div>
        <div class="stat-bar-bg">
          <div class="stat-bar-fill" style="width:${pct}%;background:${j.color};"></div>
        </div>
      `;
      container.appendChild(div);
    });
  }
  
  // Activité récente
  const recentEl = document.getElementById('activiteRecente');
  if (recentEl) {
    const activities = [
      { icon: '📖', text: 'Aventure textuelle', score: stats.aventureScore },
      { icon: '🧠', text: 'Memory Match', score: stats.memoryScore },
      { icon: '❓', text: 'Quiz vocabulaire', score: stats.quizScore },
      { icon: '📇', text: 'Flashcards', score: stats.flashcardScore },
      { icon: '🕵️', text: 'Pendu', score: stats.penduScore },
      { icon: '🔊', text: 'Compréhension orale', score: stats.listenScore },
    ];
    
    recentEl.innerHTML = activities.map(a =>
      `<div style="display:flex;justify-content:space-between;padding:0.5rem 0;border-bottom:1px solid #f0f0f0;">
        <span>${a.icon} ${a.text}</span>
        <span style="color:var(--burgundy);font-weight:600;">${a.score} pts</span>
      </div>`
    ).join('');
  }
  
  // Conseils personnalisés
  const conseilsEl = document.getElementById('conseils');
  if (conseilsEl) {
    const conseils = [];
    if (totalScore === 0) conseils.push('🌟 Commencez par l\'aventure textuelle !');
    if (stats.memoryScore === 0) conseils.push('🧠 Jouez au Memory Match pour enrichir votre vocabulaire.');
    if (stats.quizScore === 0) conseils.push('❓ Testez vos connaissances avec le Quiz !');
    if (stats.penduScore === 0) conseils.push('🕵️ Essayez le Pendu russe !');
    if (stats.listenScore === 0) conseils.push('🔊 Pratiquez la compréhension orale.');
    if (conseils.length === 0) conseils.push('🎉 Excellent travail ! Continuez à pratiquer chaque jour !');
    
    conseilsEl.innerHTML = conseils.map(c => `<p style="margin:0.3rem 0;">${c}</p>`).join('');
  }
}

window.initDashboard = initDashboard;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initDashboard };
}
