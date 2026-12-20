const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}


// NEXO: asistente interactivo, sonido original y teletransporte accesible
(() => {
  const widget = document.querySelector('.nexo-widget');
  const launcher = document.querySelector('.nexo-launcher');
  const panel = document.querySelector('#nexo-panel');
  const close = document.querySelector('.nexo-close');
  if (!widget || !launcher || !panel) return;

  let audioContext = null;
  let soundEnabled = false;
  let teleportTimer = null;
  let side = 'right';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const beep = (kind = 'tap') => {
    if (!soundEnabled) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === 'suspended') audioContext.resume();
      const now = audioContext.currentTime;
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(kind === 'teleport' ? 620 : 760, now);
      osc.frequency.exponentialRampToValueAtTime(kind === 'teleport' ? 1080 : 520, now + 0.12);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(gain); gain.connect(audioContext.destination);
      osc.start(now); osc.stop(now + 0.17);
    } catch (_) { /* El asistente funciona aunque el navegador no permita audio. */ }
  };

  const setOpen = (open) => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    launcher.setAttribute('aria-label', open ? 'Cerrar asistente NEXO' : 'Abrir asistente NEXO');
    widget.classList.toggle('nexo-panel-open', open);
    if (open) beep('open');
    if (!open) beep('close');
  };

  const teleport = () => {
    if (panel.hidden === false || document.hidden || reducedMotion.matches) return;
    side = side === 'right' ? 'left' : 'right';
    widget.classList.remove('nexo-left', 'nexo-right', 'nexo-teleporting');
    widget.classList.add(side === 'left' ? 'nexo-left' : 'nexo-right');
    // Reinicia la animación breve de destello sin mover el panel abierto.
    void widget.offsetWidth;
    widget.classList.add('nexo-teleporting');
    beep('teleport');
    window.setTimeout(() => widget.classList.remove('nexo-teleporting'), 700);
  };

  // El audio se habilita solo después de una interacción real del visitante.
  launcher.addEventListener('pointerdown', () => { soundEnabled = true; }, { once: true });
  launcher.addEventListener('click', () => setOpen(panel.hidden));
  close?.addEventListener('click', () => setOpen(false));
  panel.addEventListener('click', (event) => event.stopPropagation());
  document.addEventListener('pointerdown', (event) => {
    if (!panel.hidden && !widget.contains(event.target)) setOpen(false);
  });
  panel.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });

  if (!reducedMotion.matches) teleportTimer = window.setInterval(teleport, 10000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) widget.classList.remove('nexo-teleporting');
  });
  reducedMotion.addEventListener?.('change', (event) => {
    if (event.matches) widget.classList.remove('nexo-teleporting');
  });
})();
