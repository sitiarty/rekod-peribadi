/* Service worker Rekod Peribadi.
   Tugas utama: terima resit yang di-"Share" dari app lain (cth. MAE) melalui Web Share Target,
   simpan sementara dalam Cache, kemudian buka app dengan ?shared=1.
   Tiada data peribadi dihantar ke mana-mana: fail kekal dalam telefon sehingga anda simpan ke Google Drive. */
const SHARE_CACHE = "shared-files";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method === "POST" && url.pathname.endsWith("/share-target")) {
    e.respondWith(handleShare(e.request));
  }
  // Permintaan lain: terus ke rangkaian seperti biasa.
});

async function handleShare(request) {
  const scope = self.registration.scope;
  try {
    const form = await request.formData();
    const files = form.getAll("files").filter(f => f && typeof f === "object" && f.size > 0);
    const cache = await caches.open(SHARE_CACHE);
    for (const k of await cache.keys()) await cache.delete(k);
    let i = 0;
    for (const f of files) {
      await cache.put(new URL(`shared/${i}`, scope).href, new Response(f, {
        headers: {"Content-Type": f.type || "application/octet-stream", "X-File-Name": encodeURIComponent(f.name || `resit-${i + 1}`)}
      }));
      i++;
    }
    const text = ["title", "text", "url"].map(k => form.get(k)).filter(v => typeof v === "string" && v.trim()).join("\n");
    if (text) await cache.put(new URL("shared/text", scope).href, new Response(text));
  } catch (err) {
    // teruskan ke app walaupun gagal; app akan beritahu tiada fail diterima
  }
  return Response.redirect(new URL("./?shared=1", scope).href, 303);
}
