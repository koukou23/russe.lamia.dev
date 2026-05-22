const { paires, initJeu, playFeedbackMemory } = require('../js/memory-match.js');

beforeEach(() => {
  document.body.innerHTML = `
    <div id="memoryGrid"></div>
    <div id="score">0</div>
    <div id="paires">0</div>
    <div id="totalPaires">6</div>
  `;
  global.Audio = jest.fn().mockImplementation(() => ({
    play: jest.fn().mockResolvedValue(undefined), volume: 0.5,
  }));
  const store = {};
  global.localStorage = {
    getItem: jest.fn((key) => store[key] || null),
    setItem: jest.fn((key, value) => { store[key] = value; }),
    clear: jest.fn(() => { Object.keys(store).forEach(k => delete store[k]); }),
  };
  jest.useFakeTimers();
});

test('paires contient des paires valides', () => {
  expect(Array.isArray(paires)).toBe(true);
  expect(paires.length).toBeGreaterThanOrEqual(6);
  paires.forEach(p => {
    expect(p).toHaveProperty('russe');
    expect(p).toHaveProperty('fr');
    expect(p.russe.length).toBeGreaterThan(0);
    expect(p.fr.length).toBeGreaterThan(0);
  });
});

test('initJeu crée 12 cartes dans le DOM', () => {
  initJeu();
  const grid = document.getElementById('memoryGrid');
  expect(grid.children.length).toBe(12);
  Array.from(grid.children).forEach(card => {
    expect(card.classList.contains('memory-card')).toBe(true);
  });
});

test('playFeedbackMemory(true) joue correct.mp3', () => {
  playFeedbackMemory(true);
  expect(global.Audio).toHaveBeenCalledWith('assets/audio/correct.mp3');
});

test('playFeedbackMemory(false) joue incorrect.mp3', () => {
  playFeedbackMemory(false);
  expect(global.Audio).toHaveBeenCalledWith('assets/audio/incorrect.mp3');
});
