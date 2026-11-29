/* sw.js – ရွှေဇာတ်ခုံ (hardened) */
const VERSION = "v46";                     /* ← deploy လုပ်တိုင်း တိုးပါ */
const CACHE = "shwezat-" + VERSION;
const CORE = ["./", "index.html", "manifest.json", "i18n.js", "app.js", "config.js", "icon-192.png"];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil((async () => {
    try {
      const c = await caches.open(CACHE);
      /* ဖိုင်တစ်ခု မရလည်း install မပျက်စေရန် တစ်ခုချင်း cache */
      await Promise.all(CORE.map((u) =>
        c.add(new Request(u, { cache: "reload" })).catch(() => {})));
    } catch (_) {}
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith("shwezat-") && k !== CACHE).map((k) => caches.delete(k)));
    } catch (_) {}
    try { await self.clients.claim(); } catch (_) {}
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  /* Supabase / Cloudinary / video / range request / cross-origin ကို SW မကိုင် */
  if (url.origin !== self.location.origin) return;
  if (req.headers.has("range")) return;
  if (url.pathname.endsWith("/sw.js")) return;   /* sw.js ကိုယ်တိုင်ကို SW က မကိုင် */

  event.respondWith((async () => {
    try {
      const net = await fetch(req);
      if (net && net.ok && net.type === "basic") {
        const copy = net.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return net;
    } catch (_) {
      const hit = await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === "navigate") {
        const idx = await caches.match("index.html") || await caches.match("./");
        if (idx) return idx;
      }
      return new Response("Offline", { status: 503, statusText: "Offline" });
    }
  })());
});
