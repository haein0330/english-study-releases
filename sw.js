// Opens the app without the internet. scripts/publish-web.mjs fills in the version and file list.
const VERSION = 'english-study-7167388ee008';
const FILES = ["./","./_expo/static/css/global-6cc8d0af8d25b0ff892f3f0c78b637dd.css","./_expo/static/js/web/__common-b5104bfd4ac42e6b1fd807caf7e74a72.js","./_expo/static/js/web/__expo-metro-runtime-a211b47187055e837b51d412a760fd93.js","./_expo/static/js/web/_layout-33030b6b9ecbcf4d84318398eda69bf0.js","./_expo/static/js/web/entry-705a29a05ca3e1e153eefe18d0bc6114.js","./_expo/static/js/web/grammar-71727f983d034fd0c8616f9bcd4b6536.js","./_expo/static/js/web/index-f59dd794b0f1b9fbfd301c1a43d2ffcb.js","./_expo/static/js/web/plan-6f476a4eff8129246758d19d73c9e71f.js","./_expo/static/js/web/words-a2044d840ecca59b6604b5678fffd852.js","./apple-touch-icon.png","./assets/node_modules/@expo-google-fonts/material-symbols/400Regular/MaterialSymbols_400Regular.e45456f641d122dacce5d620f0f8be96.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","./favicon.ico","./icon-192.png","./icon-512.png","./manifest.json"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== VERSION).map((name) => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  if (request.mode === 'navigate') {
    // The newest page when online, the saved one otherwise.
    event.respondWith(fetch(request).then((r) => (r.ok ? r : caches.match('./')) ?? r).catch(() => caches.match('./')));
    return;
  }
  // Other files have a hash in their name, so a saved copy is never out of date.
  event.respondWith(caches.match(request).then((saved) => saved ?? fetch(request)));
});
