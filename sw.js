'use strict';
const CACHE = 'suvy-shell-v2';
const SHELL = ['', 'index.html', 'app.js', 'finance.js', 'enhancements.js', 'pwa.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'].map(path => new URL(path, self.registration.scope).href);
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('suvy-shell-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => { const request = event.request; const url = new URL(request.url); if (request.method !== 'GET' || url.search || !SHELL.includes(url.href)) return; event.respondWith((async () => { const cache = await caches.open(CACHE); try { const response = await fetch(request); if (response.ok && response.type === 'basic') { try { await cache.put(request, response.clone()); } catch (_) {} } return response; } catch (_) { return (await cache.match(request)) || Response.error(); } })()); });
