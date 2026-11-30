// Minimal service worker so the page installs as an app. It caches nothing:
// entries always go straight to the Google Sheet.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
