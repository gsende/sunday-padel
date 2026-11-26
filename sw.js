// Service worker מינימלי: נדרש כדי שכרום יאפשר התקנה כאפליקציה (ולכן גם "שתף אל").
// לא שומר שום דבר במטמון, כל הבקשות עוברות ישירות לרשת.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.mode==="navigate")e.respondWith(fetch(e.request));
});
