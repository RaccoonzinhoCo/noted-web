// Only register the service worker if not running in a Capacitor native app.
// Capacitor already serves files locally, and SWs can cause severe caching issues on app updates.
if ('serviceWorker' in navigator && !window.Capacitor) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => console.log('Service Worker registered with scope:', reg.scope))
      .catch((err) => console.error('Service Worker registration failed:', err));
  });
}
