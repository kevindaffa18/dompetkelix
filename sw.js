{\rtf1\ansi\ansicpg1252\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const CACHE_NAME = "dompet-kelix-v1";\
const ASSETS = ["./", "./index.html", "./manifest.json"];\
\
self.addEventListener("install", (event) => \{\
  event.waitUntil(\
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))\
  );\
  self.skipWaiting();\
\});\
\
self.addEventListener("activate", (event) => \{\
  event.waitUntil(\
    caches.keys().then((keys) =>\
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))\
    )\
  );\
  self.clients.claim();\
\});\
\
self.addEventListener("fetch", (event) => \{\
  if (event.request.method !== "GET") return;\
  event.respondWith(\
    caches.match(event.request).then((cached) => cached || fetch(event.request))\
  );\
\});}