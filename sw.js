// Keeps the app and word lists available offline. Recordings and definitions need a connection (the app falls back to the computer voice).
var VERSION = "sbee-v2";   // bumped so phones drop the old cached 5th grade list
var SHELL = ["./", "index.html", "lists.json", "pronunciations.txt", "audio.json",             "list-one-bee.txt", "list-two-bee.txt", "list-three-bee.txt", "manifest.webmanifest", "icon.svg"];

self.addEventListener("install", function (e) {
  // addAll fails as a whole if one file is missing, so add them one by one.
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== location.origin) return;   // dictionary lookups, fonts and recordings go straight to the network
  // Our own files: network first so edits show up, saved copy when offline.
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () { return caches.match(req).then(function (hit) { return hit || caches.match("index.html"); }); })
  );
});
