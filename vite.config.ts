import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createHash } from 'node:crypto';
import type { Plugin } from 'vite';

function serviceWorker(): Plugin {
  return {
    name: 'service-worker-local',
    generateBundle(_options, bundle) {
      const arquivos = Object.keys(bundle).map((nome) => `/${nome}`);
      const fixos = ['/manifest.webmanifest', '/favicon.svg', '/icon-192.png', '/icon-512.png', '/icon-maskable-512.png'];
      const precache = [...new Set([...arquivos, ...fixos])];
      const versao = createHash('sha256').update(precache.join('|')).digest('hex').slice(0, 10);
      const codigo = `const NOME_CACHE='mecanico-${versao}';\nconst ARQUIVOS=${JSON.stringify(precache)};\nself.addEventListener('install',e=>e.waitUntil(caches.open(NOME_CACHE).then(c=>c.addAll(ARQUIVOS))));\nself.addEventListener('activate',e=>e.waitUntil(caches.keys().then(chaves=>Promise.all(chaves.filter(chave=>chave.startsWith('mecanico-')&&chave!==NOME_CACHE).map(chave=>caches.delete(chave)))).then(()=>self.clients.claim())));\nself.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});\nself.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>res.ok?res:caches.match('/index.html')).catch(()=>caches.match('/index.html')));return}e.respondWith(caches.match(r).then(cached=>cached||fetch(r).then(res=>{if(res.ok){const copia=res.clone();caches.open(NOME_CACHE).then(c=>c.put(r,copia))}return res})))})`;
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: codigo });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serviceWorker()],
  test: { environment: 'jsdom', globals: true },
});
