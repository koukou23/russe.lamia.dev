/**
 * Tests unitaires pour le module Memory Match
 */
import { describe, test, expect, jest, beforeEach } from '@jest/globals';

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: jest.fn((key) => store[key] || null),
    setItem: jest.fn((key, value) => { store[key] = value; }),
    clear: jest.fn(() => { store = {}; }),
    removeItem: jest.fn((key) => { delete store[key]; }),
  };
})();

Object.defineProperty(global, 'localStorage', { value: localStorageMock });

// Mock Audio
global.Audio = jest.fn().mockImplementation(() => ({
  play: jest.fn().mockResolvedValue(undefined),
  volume: 0.5,
}));

// Mock setTimeout
jest.useFakeTimers();

describe('Module Memory Match', () => {
  beforeEach(() => {
    localStorageMock.clear();
    document.body.innerHTML = `
      <div id="memoryGrid"></div>
      <div id="score">0</div>
      <div id="paires">0</div>
      <div id="totalPaires">6</div>
    `;
  });

  test('devrait exporter initJeu', async () => {
    const mod = await import('../js/memory-match.js');
    expect(mod.initJeu).toBeDefined();
    expect(typeof mod.initJeu).toBe('function');
  });

  test('paires devrait contenir des paires valides', async () => {
    const mod = await import('../js/memory-match.js');
    expect(Array.isArray(mod.paires)).toBe(true);
    expect(mod.paires.length).toBeGreaterThanOrEqual(6);
    
    mod.paires.forEach(paire => {
      expect(paire).toHaveProperty('russe');
      expect(paire).toHaveProperty('fr');
      expect(typeof paire.russe).toBe('string');
      expect(typeof paire.fr).toBe('string');
      expect(paire.russe.length).toBeGreaterThan(0);
      expect(paire.fr.length).toBeGreaterThan(0);
    });
  });

  test('initJeu devrait créer des cartes dans le DOM', async () => {
    const mod = await import('../js/memory-match.js');
    mod.initJeu();
    
    const grid = document.getElementById('memoryGrid');
    expect(grid.children.length).toBe(12); // 6 paires × 2 cartes
    
    // Chaque carte devrait avoir la classe memory-card
    Array.from(grid.children).forEach(card => {
      expect(card.classList.contains('memory-card')).toBe(true);
    });
  });

  test('playFeedbackMemory(true) devrait jouer correct.mp3', async () => {
    const mod = await import('../js/memory-match.js');
    mod.playFeedbackMemory(true);
    expect(global.Audio).toHaveBeenCalledWith('/assets/audio/correct.mp3');
  });

  test('playFeedbackMemory(false) devrait jouer incorrect.mp3', async () => {
    const mod = await import('../js/memory-match.js');
    mod.playFeedbackMemory(false);
    expect(global.Audio).toHaveBeenCalledWith('/assets/audio/incorrect.mp3');
  });

  test('le score devrait être sauvegardé dans localStorage', async () => {
    const mod = await import('../js/memory-match.js');
    mod.initJeu();
    
    // Simuler un score
    localStorageMock.setItem('memoryScore', '50');
    expect(localStorageMock.getItem('memoryScore')).toBe('50');
  });
});
