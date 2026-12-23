async function activerPush(cle) {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    throw new Error('Ouvre l’application depuis l’icône de l’écran d’accueil.');
  }
  const accord = await Notification.requestPermission();
  if (accord !== 'granted') throw new Error('Notifications refusées.');

  const sw = await navigator.serviceWorker.register('push-sw.js', { scope: 'push/' });
  while (!sw.active) await new Promise((r) => setTimeout(r, 100));

  const texte = atob(cle.replace(/-/g, '+').replace(/_/g, '/'));
  const octets = Uint8Array.from(texte, (c) => c.charCodeAt(0));
  const abonnement = await sw.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: octets,
  });
  return JSON.stringify(abonnement);
}