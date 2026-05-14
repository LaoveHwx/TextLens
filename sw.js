const CACHE_NAME = "aigc-paper-checker-v0";

const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./src/ui/styles.css",
  "./src/ui/app.js",
  "./src/core/text-utils.js",
  "./src/core/document-parser.js",
  "./src/core/preprocess.js",
  "./src/core/feature-extractor.js",
  "./src/core/detector.js",
  "./src/core/report.js",
  "./src/core/pipeline.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
