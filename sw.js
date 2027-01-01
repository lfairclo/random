/* Invader Radar service worker: lets the app open without a connection.
   - The app's own files always come from the internet when it answers in time, and the saved copy is only the
     backup, so updates still arrive by themselves. Every good answer replaces the saved copy.
   - The map library, fonts and map symbols never change at the same address, so the saved copy is used first.
   - Map tiles aren't handled here: index.html keeps them itself (see "offline maps" there).
   It also shows notifications during a route. */
const CACHE = "radar-app-1";
const WAIT = 3500;   // ms to wait for a slow connection before using the saved copy
const HOME = new URL("./", self.location).href;
const FILES = ["./", "invaders.json", "photos.json", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(async f => {
    try { const r = await fetch(f, {cache: "no-cache"}); if (r.ok && !r.redirected) await c.put(new URL(f, HOME).href, r); } catch {}
  }))));
});
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith("radar-app-") && n !== CACHE) await caches.delete(n);
  await self.clients.claim();
})()));

/* the saved copy, marked so the page can tell that it isn't fresh */
async function saved(key, why) {
  const r = await (await caches.open(CACHE)).match(key);
  if (!r) return null;
  const h = new Headers(r.headers); h.set("x-radar-saved", why);
  return new Response(r.body, {status: r.status, statusText: r.statusText, headers: h});
}
async function networkFirst(e, key, request) {
  const live = fetch(request, {cache: "no-cache"}).then(async r => {
    if (r.ok && !r.redirected) { const copy = r.clone(); await caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
    return r;
  });
  e.waitUntil(live.catch(() => {}));   // a late answer is still kept for next time
  let why = "slow";   // or "1": no connection at all
  const first = await Promise.race([live.catch(() => { why = "1"; return null; }), new Promise(res => setTimeout(res, WAIT, null))]);
  if (first && first.status < 500) return first;
  return await saved(key, why) || live;
}
async function savedFirst(request) {
  const c = await caches.open(CACHE), hit = await c.match(request.url);
  if (hit) return hit;
  const r = await fetch(request);
  if (r.ok) c.put(request.url, r.clone()).catch(() => {});
  return r;
}

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.href.startsWith(HOME)) {
    const path = u.origin + u.pathname;
    const key = path === HOME + "index.html" ? HOME : path;
    e.respondWith(networkFirst(e, key, u.href.split("#")[0]));
  } else if (/^(cdn\.jsdelivr\.net|unpkg\.com)$/.test(u.host) && u.pathname.includes("/maplibre-gl@") || /^fonts\.(googleapis|gstatic)\.com$/.test(u.host)) {
    e.respondWith(savedFirst(e.request));
  } else if (u.host === "tiles.openfreemap.org") {
    if (u.pathname === "/planet" || u.pathname.startsWith("/styles/")) e.respondWith(networkFirst(e, u.href, u.href));
    // letters that were never saved: an empty set, so the streets still show without those labels
    else if (u.pathname.startsWith("/fonts/")) e.respondWith(savedFirst(e.request).catch(() => new Response(new ArrayBuffer(0))));
    else if (u.pathname.startsWith("/sprites/") || u.pathname.startsWith("/natural_earth/")) e.respondWith(savedFirst(e.request));
  }
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(list => {
    for (const c of list) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./");
  }));
});
