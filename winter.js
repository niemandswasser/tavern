'use strict';
(() => {
  const toggle = document.querySelector('#winter-toggle');
  const greeting = document.querySelector('#winter-greeting');
  const timer = document.querySelector('#winter-timer');
  const key = 'tavern98-winter';
  let override, wakeup;
  try { override = localStorage.getItem(key); } catch {}

  // A manual choice lasts until the next seasonal switch, including across New Year's Eve.
  function season(date) {
    const december = date.getMonth() === 11;
    const january = date.getMonth() === 0 && date.getDate() <= 14;
    return {
      festive: december || january,
      period: (december || january ? 'winter-' : 'regular-') + (date.getFullYear() + Number(december))
    };
  }

  function refresh() {
    clearTimeout(wakeup);
    const now = new Date();
    const { festive, period } = season(now);
    const enabled = override === period ? !festive : festive;
    const celebrating = now.getMonth() === 0 && now.getDate() <= 14;
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    wakeup = setTimeout(refresh, enabled && !celebrating ? 1000 - now.getMilliseconds() : tomorrow - now);
    document.documentElement.classList.toggle('winter', enabled);
    if (toggle.getAttribute('aria-pressed') !== String(enabled)) toggle.setAttribute('aria-pressed', String(enabled));
    if (!enabled) return;
    const label = celebrating ? 'С Новым годом, Хуман! Мандаринку будешь?' : 'До Нового года';
    if (greeting.textContent !== label) greeting.textContent = label;
    timer.hidden = celebrating;
    if (celebrating) return;
    const midnight = new Date(now.getFullYear() + 1, 0, 1);
    const seconds = Math.ceil((midnight - now) / 1000);
    const clock = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
    const days = Math.floor(seconds / 86400);
    timer.textContent = (days ? `${days} дн. ` : '') + clock.map(n => String(n).padStart(2, '0')).join(':');
  }

  toggle.addEventListener('click', () => {
    const { period } = season(new Date());
    override = override === period ? null : period;
    try {
      if (override) localStorage.setItem(key, override);
      else localStorage.removeItem(key);
    } catch {}
    refresh();
    TavernDesktop.closeStart();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearTimeout(wakeup);
    else refresh();
  });
  refresh();
})();
