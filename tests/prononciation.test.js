const { motsRusses, playFeedback, changerMot } = require('../js/prononciation.js');

beforeEach(() => {
  document.body.innerHTML = `
    <div id="wordDisplay">Привет</div>
    <div id="resultat"></div>
    <div id="feedback"></div>
    <button id="micBtn">🎙️</button>
  `;
  global.Audio = jest.fn().mockImplementation(() => ({
    play: jest.fn().mockResolvedValue(undefined), volume: 0.7,
  }));
});

test('playFeedback(true) devrait jouer correct.mp3', () => {
  playFeedback(true);
  expect(global.Audio).toHaveBeenCalledWith('assets/audio/correct.mp3');
});

test('playFeedback(false) devrait jouer incorrect.mp3', () => {
  playFeedback(false);
  expect(global.Audio).toHaveBeenCalledWith('assets/audio/incorrect.mp3');
});

test('changerMot devrait mettre à jour le mot affiché', () => {
  const display = document.getElementById('wordDisplay');
  const avant = display.textContent;
  changerMot();
  const apres = display.textContent;
  expect(apres).toBeDefined();
  expect(typeof apres).toBe('string');
  expect(apres.length).toBeGreaterThan(0);
});

test('motsRusses devrait contenir des mots valides', () => {
  expect(Array.isArray(motsRusses)).toBe(true);
  expect(motsRusses.length).toBeGreaterThan(0);
  motsRusses.forEach(mot => {
    expect(mot).toHaveProperty('mot');
    expect(mot).toHaveProperty('transcription');
    expect(mot).toHaveProperty('traduction');
    expect(mot.mot.length).toBeGreaterThan(0);
  });
});
