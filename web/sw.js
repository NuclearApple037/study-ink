// 오프라인 지원: 같은 출처 파일은 항상 최신을 먼저 받고(network-first), 안 되면 저장본을 쓴다.
const CACHE = 'study-ink-__BUILD__';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
const put = (req, res) => { if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); } return res; };
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(fetch(req, { cache: 'no-store' }).then(r => put(req, r)).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
  } else if (/(^|\.)fonts\.(googleapis|gstatic)\.com$|(^|\.)cdn\.jsdelivr\.net$|(^|\.)cdnjs\.cloudflare\.com$/.test(url.hostname)) {
    // 글꼴·라이브러리: 저장본이 있으면 바로 쓰고, 없으면 받아서 저장
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => put(req, res))));
  }
});
