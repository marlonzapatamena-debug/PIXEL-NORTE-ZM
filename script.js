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


// PIXEL: compañero digital con mensajes contextuales y personalidad propia
(() => {
  const launcher = document.querySelector('.pixel-launcher');
  const panel = document.querySelector('#pixel-panel');
  const close = document.querySelector('.pixel-close');
  const messageTitle = document.querySelector('.pixel-message strong');
  const messageText = document.querySelector('.pixel-message p');
  if (!launcher || !panel) return;

  const greetings = [
    ['¡Ey! ¡Tenemos visita! Soy PIXEL. 🤖', '¡Vamos a explorar algo interesante! Estoy aquí para ayudarte a llevar tu negocio al mundo digital.'],
    ['¡Qué bueno verte por aquí otra vez!', 'Tengo nuevas ideas digitales. ¿Listo para darle más fuerza a tu negocio?'],
    ['¡Hola! Soy PIXEL, tu compañero digital.', '¡Vamos a crear algo increíble! Dime qué necesitas y te guío.']
  ];
  let section = 'inicio';
  let greeted = false;
  const sectionMessages = {
    inicio: ['¡Bienvenido a PIXEL NORTE ZM!', 'Estoy listo para mostrarte cómo podemos impulsar tu presencia digital.'],
    servicios: ['¡Veo que estás explorando los servicios!', 'Una buena web debe adaptarse a tu negocio. Echa un vistazo y encuentra lo que necesitas.'],
    planes: ['¡Buena elección! 🚀', 'Una página web puede ser el comienzo de algo grande. Compara los planes y elige el ideal para ti.'],
    nosotros: ['¡Me gusta la curiosidad!', 'Detrás de PIXEL NORTE ZM hay pasión por la tecnología y las soluciones digitales.'],
    contacto: ['¡Estamos a un mensaje de distancia!', 'Cuéntanos tu idea. Te ayudaremos a convertirla en un proyecto digital.']
  };
  const playTone = (frequency = 660, duration = 0.09) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.035, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + duration);
      osc.onended = () => ctx.close();
    } catch (_) {}
  };
  const showMessage = (title, text) => { if (messageTitle) messageTitle.textContent = title; if (messageText) messageText.textContent = text; };
  const setOpen = (open) => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    launcher.setAttribute('aria-label', open ? 'Cerrar asistente PIXEL' : 'Abrir asistente PIXEL');
    if (open) {
      if (!greeted) {
        let returning = false;
        try { returning = localStorage.getItem('pnzm-pixel-visited') === 'yes'; localStorage.setItem('pnzm-pixel-visited', 'yes'); } catch (_) {}
        const choices = greetings.slice(returning ? 1 : 0);
        const greeting = choices[Math.floor(Math.random() * choices.length)];
        showMessage(greeting[0], greeting[1]); greeted = true;
      } else {
        const m = sectionMessages[section] || sectionMessages.inicio; showMessage(m[0], m[1]);
      }
      playTone(740, .08);
    }
  };
  launcher.addEventListener('click', () => { setOpen(panel.hidden); launcher.classList.remove('pixel-teleport'); });
  close?.addEventListener('click', () => setOpen(false));
  panel.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', (event) => { if (!panel.hidden && !panel.contains(event.target) && !launcher.contains(event.target)) setOpen(false); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });

  const sectionIds = ['inicio', 'servicios', 'planes', 'nosotros', 'contacto'];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) section = entry.target.id; });
    }, { rootMargin: '-35% 0px -45% 0px', threshold: 0 });
    sectionIds.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
  }
  // Pequeño teletransporte decorativo; no altera la posición ni la experiencia móvil.
  const teleport = () => {
    if (panel.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      launcher.classList.add('pixel-teleport'); playTone(520, .07);
      window.setTimeout(() => launcher.classList.remove('pixel-teleport'), 650);
    }
  };
  window.setInterval(teleport, 12000);
})();
