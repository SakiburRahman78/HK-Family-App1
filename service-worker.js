const CACHE_NAME = "daily-spend-v1";

const urlsToCache = [
  "./",
  "./index.html"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});

if(
window.matchMedia(
'(display-mode: standalone)'
).matches
){

document.body.classList.add(
'app-installed'
);

}
let deferredPrompt;

window.addEventListener(
"beforeinstallprompt",
(e)=>{

e.preventDefault();

deferredPrompt=e;

installBtn.style.display="block";

});

installBtn.onclick=async()=>{

deferredPrompt.prompt();

};

document.getElementById("year").textContent =
new Date().getFullYear();