const refresh = document.getElementById('refresh');
const message = document.getElementById('status');
refresh.addEventListener('click', async () => {
  refresh.disabled = true;
  message.textContent = 'Обновляем интерфейс…';
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.filter(name => /^(?:semen4ik-code|cloudcli-panel|claude-code)-v/.test(name)).map(name => caches.delete(name)));
    }
    if ('serviceWorker' in navigator) {
      const worker = await navigator.serviceWorker.getRegistration('/');
      if (worker) await worker.update();
    }
    window.location.replace('/');
  } catch {
    message.textContent = 'Не удалось обновить страницу. Проверьте подключение и повторите попытку.';
    refresh.disabled = false;
  }
});
