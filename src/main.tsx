import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

const VIDEO_URL = '/assets/wedding_bg.mp4';

let refreshing = false;
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
}

registerSW({
  immediate: true,
  onRegisteredSW(_swUrl, registration) {
    if (registration && navigator.onLine) {
      registration.update().catch(() => {});
    }
  },
  onOfflineReady() {
    if ('caches' in window && navigator.onLine) {
      caches
        .open('wedding-video-cache')
        .then(async (cache) => {
          const existing = await cache.match(VIDEO_URL);
          if (!existing) {
            const response = await fetch(VIDEO_URL);
            if (response.ok && response.status === 200) {
              await cache.put(VIDEO_URL, response);
            }
          }
        })
        .catch(() => {});
    }
  },
});

if ('caches' in window && navigator.onLine) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      caches
        .open('wedding-video-cache')
        .then(async (cache) => {
          const existing = await cache.match(VIDEO_URL);
          if (!existing) {
            const response = await fetch(VIDEO_URL);
            if (response.ok && response.status === 200) {
              await cache.put(VIDEO_URL, response);
            }
          }
        })
        .catch(() => {});
    }, 1500);
  });
}

createRoot(document.getElementById('root')!).render(<App />);
