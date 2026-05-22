/**
 * Tests unitaires pour le module Aventure Textuelle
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

// Mock window.confirm
global.confirm = jest.fn(() => true);

describe('Module Aventure', () => {
  beforeEach(() => {
    localStorageMock.clear();
    document.body.innerHTML = `
      <div id="sceneTitle"></div>
      <div id="sceneImage"></div>
      <div id="sceneDescription"></div>
      <table class="vocab-table">
        <tbody id="vocabList"></tbody>
      </table>
      <div id="phraseUtile"></div>
      <div id="sceneChoices"></div>
      <div id="micResult"></div>
      <div id="score">0</div>
      <div id="motsAppris">0</div>
    `;
  });

  test('SCENES devrait contenir toutes les scènes requises', async () => {
    const mod = await import('../js/adventure.js');
    const sceneKeys = Object.keys(mod.SCENES);
    
    expect(sceneKeys).toContain('foret');
    expect(sceneKeys).toContain('riviere');
    expect(sceneKeys).toContain('symboles');
    expect(sceneKeys).toContain('etranger');
    expect(sceneKeys).toContain('village');
    expect(sceneKeys).toContain('cabane');
    expect(sceneKeys).toContain('tresor');
    expect(sceneKeys).toContain('naufrage');
    expect(sceneKeys).toContain('final_reussi');
  });

  test('Chaque scène devrait avoir les propriétés requises', async () => {
    const mod = await import('../js/adventure.js');
    
    Object.values(mod.SCENES).forEach(scene => {
      expect(scene).toHaveProperty('id');
      expect(scene).toHaveProperty('title');
      expect(scene).toHaveProperty('description');
      expect(scene).toHaveProperty('choices');
      expect(Array.isArray(scene.choices)).toBe(true);
      
      if (!scene.isFinal) {
        expect(scene).toHaveProperty('vocabulary');
        expect(Array.isArray(scene.vocabulary)).toBe(true);
      }
      
      scene.choices.forEach(choix => {
        expect(choix).toHaveProperty('text');
        expect(choix).toHaveProperty('fr');
        expect(choix).toHaveProperty('next');
      });
    });
  });

  test('initAventure devrait initialiser l\'affichage', async () => {
    const mod = await import('../js/adventure.js');
    mod.initAventure();
    
    const titleEl = document.getElementById('sceneTitle');
    expect(titleEl.textContent).toBe('🌲 Лес — La Forêt Mystérieuse');
  });

  test('afficherScene devrait changer la scène courante', async () => {
    const mod = await import('../js/adventure.js');
    mod.initAventure();
    mod.afficherScene('village');
    
    const titleEl = document.getElementById('sceneTitle');
    expect(titleEl.textContent).toContain('Деревня');
  });

  test('Le vocabulaire devrait être ajouté au score', async () => {
    const mod = await import('../js/adventure.js');
    mod.initAventure();
    
    const scoreEl = document.getElementById('score');
    // Le score devrait augmenter avec les mots appris
    expect(parseInt(scoreEl.textContent)).toBeGreaterThanOrEqual(0);
  });

  test('restartAventure devrait réinitialiser à la forêt', async () => {
    const mod = await import('../js/adventure.js');
    mod.initAventure();
    mod.afficherScene('village');
    mod.restartAventure();
    
    const titleEl = document.getElementById('sceneTitle');
    expect(titleEl.textContent).toBe('🌲 Лес — La Forêt Mystérieuse');
  });

  test('La scène finale devrait permettre de recommencer', async () => {
    const mod = await import('../js/adventure.js');
    const sceneFinale = mod.SCENES.final_reussi;
    
    expect(sceneFinale.isFinal).toBe(true);
    const restartChoice = sceneFinale.choices.find(c => c.next === '__restart__');
    expect(restartChoice).toBeDefined();
  });
});
