/**
 * Tests unitaires — Aventure Textuelle en Russe
 */
import { describe, test, expect, jest, beforeEach } from '@jest/globals';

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

global.Audio = jest.fn().mockImplementation(() => ({
  play: jest.fn().mockResolvedValue(undefined),
  volume: 0.5,
}));
global.confirm = jest.fn(() => true);

describe('Aventure Textuelle en Russe', () => {
  beforeEach(() => {
    localStorageMock.clear();
    document.body.innerHTML = `
      <div id="sceneTitle"></div>
      <div id="sceneImage"></div>
      <div id="sceneRegles" style="display:none;"></div>
      <div id="sceneDescription"></div>
      <table class="vocab-table"><tbody id="vocabList"></tbody></table>
      <div id="phraseUtile"></div>
      <div id="sceneChoices"></div>
      <div id="micResult"></div>
      <div id="score">0</div>
      <div id="motsAppris">0</div>
      <div id="sceneProgres">1/13</div>
    `;
  });

  test('SCENES contient la scène debut avec les 3 choix exacts', async () => {
    const mod = await import('../js/adventure.js');
    const scene = mod.SCENES.debut;
    expect(scene).toBeDefined();
    expect(scene.choices.length).toBe(3);
    expect(scene.choices[0].fr).toBe('Explorer les environs');
    expect(scene.choices[1].fr).toBe('Chercher un abri');
    expect(scene.choices[2].fr).toBe('Appeler à l\'aide');
  });

  test('SCENES contient scene1 avec les 3 choix exacts', async () => {
    const mod = await import('../js/adventure.js');
    const scene = mod.SCENES.scene1;
    expect(scene).toBeDefined();
    expect(scene.choices.length).toBe(3);
    expect(scene.choices[0].fr).toBe('Suivre le sentier');
    expect(scene.choices[1].fr).toBe('Examiner les arbres');
    expect(scene.choices[2].fr).toBe('Retourner sur vos pas');
  });

  test('Le vocabulaire contient лес, тропинка, дерево', async () => {
    const mod = await import('../js/adventure.js');
    const mots = mod.SCENES.scene1.vocabulary.map(v => v.ru);
    expect(mots).toContain('лес');
    expect(mots).toContain('тропинка');
    expect(mots).toContain('дерево');
  });

  test('Les phrases utiles contiennent Где я?, Я потерялся, Помогите!', async () => {
    const mod = await import('../js/adventure.js');
    const phrases = ['Где я?', 'Я потерялся', 'Помогите!'];
    
    const phrasesTrouvees = [];
    for (const scene of Object.values(mod.SCENES)) {
      if (scene.phrase && scene.phrase.ru) {
        phrasesTrouvees.push(scene.phrase.ru);
      }
    }
    
    for (const p of phrases) {
      expect(phrasesTrouvees).toContain(p);
    }
  });

  test('Toutes les scènes ont des propriétés valides', async () => {
    const mod = await import('../js/adventure.js');
    Object.values(mod.SCENES).forEach(scene => {
      expect(scene).toHaveProperty('id');
      expect(scene).toHaveProperty('title');
      expect(scene).toHaveProperty('description');
      expect(scene).toHaveProperty('choices');
      expect(Array.isArray(scene.choices)).toBe(true);
      expect(scene.choices.length).toBeGreaterThan(0);
    });
  });

  test('initAventure affiche la scène debut', async () => {
    const mod = await import('../js/adventure.js');
    mod.initAventure();
    const titleEl = document.getElementById('sceneTitle');
    expect(titleEl.textContent).toBe('🌲 Commencer l\'Aventure');
  });

  test('Les choix mènent à des scènes existantes', async () => {
    const mod = await import('../js/adventure.js');
    const sceneKeys = Object.keys(mod.SCENES);
    
    Object.values(mod.SCENES).forEach(scene => {
      scene.choices.forEach(choix => {
        if (choix.next && !choix.next.startsWith('__')) {
          expect(sceneKeys).toContain(choix.next);
        }
      });
    });
  });

  test('La scène finale existe et permet de recommencer', async () => {
    const mod = await import('../js/adventure.js');
    const finale = mod.SCENES.final_reussi;
    expect(finale).toBeDefined();
    expect(finale.isFinal).toBe(true);
    const replay = finale.choices.find(c => c.next === '__restart__');
    expect(replay).toBeDefined();
  });
});
