// Guarda la web en el móvil para que las recetas abran sin conexión.
const CACHE = "recetario-c1613228d7";
const PRECACHE = [
  "./",
  "compra/",
  "manifest.webmanifest",
  "assets/style.css",
  "assets/receta.js",
  "assets/compra.js",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "muslos-de-pollo/",
  "costillas/",
  "patatas-importancia/",
  "albondigas/",
  "macarrones/",
  "cocido/",
  "conejo/",
  "lengua/",
  "croquetas/",
  "huevos-rellenos/",
  "calamares/",
  "arroz-con-leche/",
  "img/albondigas/15.jpg",
  "img/arroz-con-leche/02.jpg",
  "img/calamares/07.jpg",
  "img/cocido/01.jpg",
  "img/conejo/09.jpg",
  "img/costillas/01.jpg",
  "img/croquetas/10.jpg",
  "img/huevos-rellenos/01.jpg",
  "img/lengua/12.jpg",
  "img/macarrones/07.jpg",
  "img/muslos-de-pollo/03.jpg",
  "img/patatas-importancia/12.jpg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("recetario-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Páginas: primero la red (para ver cambios) y, sin conexión, la copia guardada.
// Imágenes, estilos y fuentes: primero la copia guardada.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const isPage = req.mode === "navigate";
  if (isPage) {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("./")))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});