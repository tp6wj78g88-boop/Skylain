const CACHE='neon-rain-v1';
const CORE=['./','index.html','css/style.css','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png',
'js/01-core.js',
'js/02-textures.js',
'js/03-city.js',
'js/04-road-rain.js',
'js/05-car.js',
'js/06-physics.js',
'js/07-traffic.js',
'js/08-audio.js',
'js/09-music.js',
'js/10-post-hud-loop.js',
'js/11-garage.js',
'js/12-environment.js',
'js/13-race-police.js',
'js/14-menus-input.js',
'js/15-extras.js',
'js/16-touch.js',
'js/features/daily.js',
'js/features/effects.js',
'js/features/ramps.js',
'js/features/pedestrians.js',
'js/features/helicopter.js',
'js/features/jobs.js',
'js/features/ghost.js',
'js/features/radio.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
    return r}).catch(()=>caches.match(e.request)));
});
