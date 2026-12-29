const V = "rxminder-v1.0.3",
    F = ["./", "./index.html", "./manifest.json", "./app-icons/app-icon-192.png", "./app-icons/app-icon-512.png"];
self.addEventListener("install", (e) => {
    e.waitUntil(caches.open(V).then((c) => c.addAll(F)));
    self.skipWaiting();
});
self.addEventListener("activate", (e) => {
    e.waitUntil(caches.keys().then((k) => Promise.all(k.filter(x => x.startsWith('rxminder-') && x !== V).map((x) => caches.delete(x)))));
    self.clients.claim();
});
self.addEventListener("fetch", (e) => {
    const u = new URL(e.request.url);
    if (e.request.method !== "GET" || u.origin !== location.origin) return;
    e.respondWith(
        caches.match(e.request).then((r) => {
            const n = fetch(e.request)
                .then((x) => {
                    caches.open(V).then((c) => c.put(e.request, x.clone()));
                    return x;
                })
                .catch(() => r);
            return r || n;
        })
    );
});
