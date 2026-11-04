var CACHE = 'paguezero-v2';
var ARQUIVOS = ['/offline.html', '/img/logo-pague-zero-animado.svg'];

self.addEventListener('install', function (evento) {
    evento.waitUntil(
        caches.open(CACHE).then(function (cache) {
            return cache.addAll(ARQUIVOS);
        })
    );

    self.skipWaiting();
});

self.addEventListener('activate', function (evento) {
    evento.waitUntil(
        caches.keys().then(function (nomes) {
            return Promise.all(
                nomes.filter(function (nome) {
                    return nome !== CACHE;
                }).map(function (nome) {
                    return caches.delete(nome);
                })
            );
        }).then(function () {
            return self.clients.claim();
        })
    );
});

self.addEventListener('fetch', function (evento) {
    if (evento.request.mode !== 'navigate') {
        return;
    }

    evento.respondWith(
        fetch(evento.request).catch(function () {
            return caches.match('/offline.html');
        })
    );
});