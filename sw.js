// Xcoira service worker: pages open again without internet after the first visit.
const V = 'xc-2026-12-15';
const CORE = ["/","/guides/","/about.html","/contact.html","/privacy.html","/terms.html","/disclaimer.html","/guides/using-ai-to-earn.html","/guides/freelancing.html","/guides/making-videos-and-content.html","/guides/social-media-management.html","/guides/selling-what-you-know.html","/guides/food-and-snacks.html","/guides/pos-business.html","/guides/buying-and-reselling.html","/guides/laundry-and-cleaning.html","/guides/tailoring-hair-and-barbing.html","/guides/home-lessons.html","/guides/small-poultry.html","/guides/selling-on-classified-sites.html","/guides/selling-on-online-stores.html","/guides/importing-to-resell.html","/guides/to-learn-a-skill.html","/guides/to-find-a-job.html","/guides/to-collect-payments.html","/guides/how-to-know-if-news-is-true.html","/guides/what-is-an-airdrop.html","/guides/how-giveaways-work.html","/guides/invest-and-get-double.html","/guides/pay-a-fee-to-start-earning.html","/guides/fake-alerts-and-otp-theft.html"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;   // never touches the database or ads
  e.respondWith(fetch(r).then(res => { if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(r, copy)); } return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('/'))));
});
