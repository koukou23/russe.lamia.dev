'use strict';

const CACHE_NAME = 'russe-cache-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/prononciation.html',
  '/memory-match.html',
  '/css/style.css',
  '/js/prononciation.js',
  '/js/memory-match.js',
  '/favicon.svg',
  '/assets/audio/correct.mp3',
  '/assets/audio/incorrect.mp3',
  '/assets/fonts/Montserrat-Regular.woff2',
  '/assets/fonts/CormorantGaramond-Regular.woff2',
];

// Installation : mise en cache des assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('✅ SW: Mise en cache des assets');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
      .catch((err) => {
        console.error('❌ SW: Erreur de cache', err);
        // Continuer même si le cache échoue
        return self.skipWaiting();
      })
  );
});

// Activation : nettoyage des anciens caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log('🗑️ SW: Suppression de l\'ancien cache:', name);
            return caches.delete(name);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// Interception des requêtes (stratégie : Network First, puis Cache)
self.addEventListener('fetch', (event) => {
  // Ne pas intercepter les requêtes non-GET
  if (event.request.method !== 'GET') return;
  
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Mettre en cache la réponse si valide
        if (response && response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      })
      .catch(() => {
        // Fallback sur le cache si hors-ligne
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          
          // Pour les pages HTML, retourner la page d'accueil en fallback
          if (event.request.mode === 'navigate') {
            return caches.match('/index.html');
          }
          
          return new Response('Ressource non disponible hors-ligne.', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({ 'Content-Type': 'text/plain' }),
          });
        });
      })
  );
});

// Gestion des notifications push
self.addEventListener('push', (event) => {
  let data = {};
  
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'Русский', body: 'Il est temps de pratiquer le russe !' };
  }
  
  const title = data.title || '🇷🇺 Русский';
  const options = {
    body: data.body || 'Pratiquez votre russe quotidiennement !',
    icon: '/favicon.svg',
    badge: '/favicon.svg',
    vibrate: [200, 100, 200],
    tag: 'russe-reminder',
    requireInteraction: true,
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Clic sur une notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  // Ouvrir ou focaliser la page principale
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        // Si une fenêtre est déjà ouverte, la focaliser
        for (const client of clientList) {
          if (client.url.includes(self.location.origin) && 'focus' in client) {
            return client.focus();
          }
        }
        // Sinon, ouvrir une nouvelle fenêtre
        if (clients.openWindow) {
          return clients.openWindow('/');
        }
      })
  );
});

// Gestion des messages depuis la page (pour les tests de notification)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    self.registration.showNotification(
      event.data.title || 'Русский',
      {
        body: event.data.body || 'Test de notification',
        icon: '/favicon.svg',
      }
    );
  }
});
