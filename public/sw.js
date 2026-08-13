// AQENIX AI HUB Service Worker - Offline Workspace Cache Engine
const CACHE_NAME = "aqenix-ai-hub-v1";
const DATA_CACHE_NAME = "aqenix-data-cache-v1";

// Static App Shell assets to pre-cache
const PRECACHE_ASSETS = [
  "/",
  "/index.html",
  "/src/main.tsx",
  "/src/index.css",
  "/src/App.tsx",
  "/favicon.ico"
];

// Install Event: Cache App Shell
self.addEventListener("install", (event) => {
  console.log("[ServiceWorker] Installing AQENIX AI Hub SW...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[ServiceWorker] Pre-caching App Shell");
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn("[ServiceWorker] Pre-cache warning:", err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: Clean up old caches & take control immediately
self.addEventListener("activate", (event) => {
  console.log("[ServiceWorker] Activating AQENIX AI Hub SW...");
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME && cache !== DATA_CACHE_NAME) {
            console.log("[ServiceWorker] Deleting old cache:", cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Cache-First / Network-First with Cache Fallback strategy
self.addEventListener("fetch", (event) => {
  // Skip non-GET requests and browser extensions
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  // Ignore chrome-extension or external dev server noise
  if (!url.protocol.startsWith("http")) return;

  // Strategy 1: Static assets & navigation requests -> Cache First, fallback to Network, then Cache Fallback
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Fetch fresh copy in background to update cache (Stale-While-Revalidate)
        fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, responseToCache);
              });
            }
          })
          .catch(() => {
            /* Offline - continue using cached response */
          });
        return cachedResponse;
      }

      // If not in cache, fetch from network and cache if successful
      return fetch(event.request)
        .then((networkResponse) => {
          if (
            !networkResponse ||
            networkResponse.status !== 200 ||
            networkResponse.type !== "basic"
          ) {
            return networkResponse;
          }

          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });

          return networkResponse;
        })
        .catch(() => {
          // If network fails (Offline) and navigating to a page, serve main page / root cache
          if (event.request.mode === "navigate") {
            return caches.match("/") || caches.match("/index.html");
          }
          return new Response("Offline Content Unavailable", {
            status: 503,
            statusText: "Service Unavailable (Offline Mode)",
            headers: new Headers({ "Content-Type": "text/plain" }),
          });
        });
    })
  );
});

// Message Listener: For manual cache invalidation or forced updates from UI
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
  if (event.data && event.data.type === "CACHE_WORKSPACE") {
    caches.open(DATA_CACHE_NAME).then((cache) => {
      const blob = new Blob([JSON.stringify(event.data.payload)], {
        type: "application/json",
      });
      const response = new Response(blob, {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
      cache.put("/api/offline-workspace-data", response);
      console.log("[ServiceWorker] Workspace data cached for offline view.");
    });
  }
});
