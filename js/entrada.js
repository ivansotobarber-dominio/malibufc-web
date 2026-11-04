const showroom = document.querySelector('#showroom');
const entry = document.querySelector('.enter-club');
const toggle = document.querySelector('#motion-toggle');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const config = window.MALIBU_CONFIG?.entrance;
let controller;
let paused = reduced.matches;

if (config) {
  entry.href = config.destination;
  document.querySelector('.season').textContent = config.season;
}
entry.addEventListener('click', () => {
  // Local, non-persistent signal. No network analytics or personal information.
  window.dispatchEvent(new CustomEvent('malibu:enter', { detail: { destination: entry.pathname } }));
});
function updateMotion() {
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.textContent = paused ? 'Activar movimiento' : 'Pausar movimiento';
  controller?.setPaused(paused);
}
toggle.addEventListener('click', () => { paused = !paused; updateMotion(); });
reduced.addEventListener('change', () => { paused = reduced.matches; updateMotion(); });
async function start() {
  // Respect data-saving requests. The static HTML access remains fully functional.
  if (navigator.connection?.saveData || !config) return;
  try {
    const { mountScene } = await import('./entrada-scene.js?v=20261104-3');
    controller = await mountScene(document.querySelector('#scene'), config, paused, () => {
      showroom.classList.remove('ready');
      showroom.dataset.state = 'fallback';
      toggle.hidden = true;
    });
    showroom.classList.add('ready');
    showroom.dataset.state = 'ready';
    toggle.hidden = false;
    updateMotion();
  } catch {
    showroom.dataset.state = 'fallback';
  }
}
if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 800 });
else setTimeout(start, 0);
