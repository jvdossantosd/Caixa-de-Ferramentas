import { useEffect, useState } from 'react';

export function UpdateBanner() {
  const [worker, setWorker] = useState<ServiceWorker | null>(null);
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
    let cancelado = false;
    void navigator.serviceWorker.register('/sw.js').then((valor) => {
      if (cancelado) return;
      if (valor.waiting && navigator.serviceWorker.controller) setWorker(valor.waiting);
      valor.addEventListener('updatefound', () => {
        const novo = valor.installing;
        novo?.addEventListener('statechange', () => { if (novo.state === 'installed' && navigator.serviceWorker.controller) setWorker(novo); });
      });
    }).catch(() => { /* A aplicação segue funcionando sem service worker. */ });
    return () => { cancelado = true; };
  }, []);

  if (!worker) return null;
  return <aside className="update-banner" role="status">Nova versão disponível. <button type="button" onClick={() => { const recarregar = () => window.location.reload(); navigator.serviceWorker.addEventListener('controllerchange', recarregar, { once: true }); worker.postMessage({ type: 'SKIP_WAITING' }); }}>Recarregar</button></aside>;
}
