function reproducirSonidoPedido() {
  const sonido = document.getElementById('sonidoPedido');
  sonido.volume = 1.0;
  sonido.play();
}

function pedidoRecibido() {
  alert("¡Nuevo pedido recibido!");
  reproducirSonidoPedido();
}
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("tienda-cache").then(cache => {
      return cache.addAll([
        "./",
        "./index.html",
        "./notificacion.mp3",
        "./manifest.json",
        "./icon-192.png",
        "./icon-512.png"
      ]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
function verHistorial() {
  let nombre = localStorage.getItem("nombreCliente");
  let historial = JSON.parse(localStorage.getItem("historial_" + nombre)) || [];
  let div = document.getElementById("historialPedidos");
  if (historial.length === 0) {
    div.innerHTML = "<p>No tienes pedidos anteriores.</p>";
  } else {
    div.innerHTML = historial.map(p => `<div><strong>${p.lote}</strong><br>${p.productos.join("<br>")}<br><small>${p.fecha}</small></div><hr>`).join("");
  }
  div.classList.remove("oculto");
}