// ہمیشہ تازہ فائل؛ ایپ انسٹال کرنے کے لیے
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET') e.respondWith(fetch(e.request).catch(() => new Response('انٹرنیٹ آن کریں', {headers:{'Content-Type':'text/plain;charset=utf-8'}})));
});
