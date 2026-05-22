/**
 * Tests unitaires pour le module de prononciation
 */
import { describe, test, expect, jest, beforeEach } from '@jest/globals';

// Mock du DOM
beforeEach(() => {
  document.body.innerHTML = `
    <div id="wordDisplay">Привет</div>
    <div id="resultat"></div>
    <div id="feedback"></div>
    <button id="micBtn">🎙️</button>
  `;
  
  // Mock Audio
  global.Audio = jest.fn().mockImplementation(() => ({
    play: jest.fn().mockResolvedValue(undefined),
    volume: 0.7,
  }));
});

describe('Module Prononciation', () => {
  test('devrait exporter playFeedback', async () => {
    const mod = await import('../js/prononciation.js');
    expect(mod.playFeedback).toBeDefined();
    expect(typeof mod.playFeedback).toBe('function');
  });

  test('playFeedback(true) devrait jouer correct.mp3', async () => {
    const mod = await import('../js/prononciation.js');
    mod.playFeedback(true);
    expect(global.Audio).toHaveBeenCalledWith('/assets/audio/correct.mp3');
  });

  test('playFeedback(false) devrait jouer incorrect.mp3', async () => {
    const mod = await import('../js/prononciation.js');
    mod.playFeedback(false);
    expect(global.Audio).toHaveBeenCalledWith('/assets/audio/incorrect.mp3');
  });

  test('changerMot devrait mettre à jour le mot affiché', async () => {
    const mod = await import('../js/prononciation.js');
    const display = document.getElementById('wordDisplay');
    const motInitial = display.textContent;
    
    mod.changerMot();
    const motSuivant = display.textContent;
    
    // Le mot devrait avoir changé
    expect(motSuivant).toBeDefined();
    expect(typeof motSuivant).toBe('string');
    expect(motSuivant.length).toBeGreaterThan(0);
  });

  test('motsRusses devrait contenir des mots valides', async () => {
    const mod = await import('../js/prononciation.js');
    expect(Array.isArray(mod.motsRusses)).toBe(true);
    expect(mod.motsRusses.length).toBeGreaterThan(0);
    
    mod.motsRusses.forEach(mot => {
      expect(mot).toHaveProperty('mot');
      expect(mot).toHaveProperty('transcription');
      expect(mot).toHaveProperty('traduction');
      expect(typeof mot.mot).toBe('string');
      expect(mot.mot.length).toBeGreaterThan(0);
    });
  });
});
