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


// PIXEL: compañero digital con personalidad, mensajes contextuales y teletransporte real
(() => {
  const widget = document.querySelector('.pixel-widget');
  const launcher = document.querySelector('.pixel-launcher');
  const panel = document.querySelector('#pixel-panel');
  const close = document.querySelector('.pixel-close');
  const bubble = document.querySelector('.pixel-bubble');
  const bubbleTitle = document.querySelector('.pixel-bubble-title');
  const bubbleText = document.querySelector('.pixel-bubble-text');
  const messageTitle = document.querySelector('.pixel-message strong');
  const messageText = document.querySelector('.pixel-message p');
  if (!widget || !launcher || !panel || !bubble) return;

  const greetings = [
    ['¡Ey! ¡Tenemos visita! Soy PIXEL 🤖', '¡Vamos a crear algo increíble! Te puedo ayudar a encontrar la web ideal para tu negocio.'],
    ['¡Hola de nuevo! ¡Qué gusto verte!', 'He guardado algunas ideas digitales. ¿Exploramos cómo hacer crecer tu negocio?'],
    ['¡Bip-bip! ¡Sistema de bienvenida activado!', 'Soy PIXEL, tu compañero digital. Pregunta sin miedo, ¡mi curiosidad no tiene batería baja!']
  ];
  const messages = {
    inicio: [
      ['¡Bienvenido a nuestra base digital!', 'Estoy listo para enseñarte cómo una página web puede impulsar tu negocio.'],
      ['¡Ponte cómodo!', 'Explora la web. Yo estaré por aquí con ideas y algún que otro bip.']
    ],
    servicios: [
      ['¡Zona de servicios detectada! 🔎', '¿Necesitas una página web, una tienda online o una presencia digital más profesional? ¡Vamos a descubrirlo!'],
      ['¡Aquí empieza la magia!', 'Cada negocio es distinto. Cuéntame qué haces y encontraremos una solución a tu medida.']
    ],
    planes: [
      ['¡Llegamos a los planes! 🚀', 'Una buena página web puede ser el comienzo de algo grande. Revisa las opciones y elige la que encaje contigo.'],
      ['¡Modo emprendedor activado!', 'Compara los paquetes con calma. Si tienes dudas, te ayudo a dar el siguiente paso.']
    ],
    proyectos: [
      ['¡Hora de inspirarse!', 'Mira los proyectos y piensa cómo podría lucir tu negocio en Internet. ¡El siguiente podría ser el tuyo!']
    ],
    nosotros: [
      ['¡Te cuento quién está detrás!', 'PIXEL NORTE ZM combina tecnología, diseño y pasión por ayudar a los negocios a crecer.']
    ],
    contacto: [
      ['¡Estamos a un mensaje de distancia!', 'Cuéntanos tu idea por WhatsApp. ¡Prometo no enviar mensajes en código binario!']
    ]
  };
  const idleMessages = [
    ['Pssst... sigo aquí 👀', '¿Te ayudo a elegir un plan? Tengo mis circuitos listos para nuevas ideas.'],
    ['Pequeña pausa digital...', 'Cuando quieras, podemos convertir esa idea en una página web. ¡Sin presión!'],
    ['¡Se me ocurrió algo!', 'Una web clara y rápida puede hacer que más clientes conozcan tu negocio. ¿Lo conversamos?']
  ];
  let currentSection = 'inicio';
  let hasOpened = false;
  let lastMessageKey = '';
  let idleTimer = null;
  let teleportTimer = null;
  let side = 'right';
  let audioReady = false;

  const pick = (arr, key) => {
    if (!arr || !arr.length) return ['¡Hola!', 'Estoy aquí para ayudarte.'];
    let options = arr.filter((_, i) => key !== lastMessageKey + ':' + i);
    if (!options.length) options = arr;
    const item = options[Math.floor(Math.random() * options.length)];
    lastMessageKey = key + ':' + arr.indexOf(item);
    return item;
  };
  const paintMessage = (title, text) => {
    bubbleTitle.textContent = title;
    bubbleText.textContent = text;
    if (messageTitle) messageTitle.textContent = title;
    if (messageText) messageText.textContent = text;
  };
  const playTone = (frequency = 660, duration = 0.09) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.025, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + duration);
      osc.onended = () => ctx.close();
      audioReady = true;
    } catch (_) {}
  };
  const sayForSection = (section, show = true) => {
    const item = pick(messages[section] || messages.inicio, section);
    paintMessage(item[0], item[1]);
    if (show && panel.hidden) bubble.hidden = false;
  };
  const resetIdle = () => {
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      if (panel.hidden) {
        const item = pick(idleMessages, 'idle');
        paintMessage(item[0], item[1]);
      }
    }, 26000);
  };
  const setOpen = (open) => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    launcher.setAttribute('aria-label', open ? 'Cerrar asistente PIXEL' : 'Abrir asistente PIXEL');
    bubble.hidden = open;
    if (open) {
      if (!hasOpened) {
        const first = returningVisit ? greetings[1] : greetings[0];
        paintMessage(first[0], first[1]);
        hasOpened = true;
      } else {
        sayForSection(currentSection, false);
      }
      playTone(740, .08);
      resetIdle();
    } else {
      sayForSection(currentSection, true);
      resetIdle();
    }
  };

  // Mensaje de bienvenida visible sin necesidad de abrir el asistente.
  let returningVisit = false;
  try {
    returningVisit = localStorage.getItem('pnzm-pixel-visited') === 'yes';
    localStorage.setItem('pnzm-pixel-visited', 'yes');
  } catch (_) {}
  const welcome = returningVisit ? greetings[1] : greetings[0];
  paintMessage(welcome[0], welcome[1]);
  bubble.hidden = false;
  window.setTimeout(() => { if (panel.hidden) bubble.hidden = false; }, 700);

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  bubble.addEventListener('click', () => setOpen(true));
  close?.addEventListener('click', () => setOpen(false));
  panel.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('href').slice(1);
      if (messages[target]) currentSection = target;
      setOpen(false);
    });
  });
  document.addEventListener('click', (event) => {
    if (!panel.hidden && !panel.contains(event.target) && !launcher.contains(event.target) && !bubble.contains(event.target)) setOpen(false);
    if (event.target.closest('a[href*="wa.me"]')) {
      paintMessage('¡Excelente decisión! 💙', '¡Vamos a convertir esa idea en un proyecto! Nuestro equipo te espera en WhatsApp.');
      if (panel.hidden) bubble.hidden = false;
    }
    if (event.target.closest('a,button')) resetIdle();
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });

  const sectionIds = ['inicio', 'servicios', 'planes', 'proyectos', 'nosotros', 'contacto'];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && currentSection !== entry.target.id) {
          currentSection = entry.target.id;
          if (panel.hidden) sayForSection(currentSection, true);
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px', threshold: 0 });
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  const teleport = () => {
    if (!panel.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    widget.classList.add('pixel-teleporting');
    paintMessage('¡Bzzzt! ¡Cambio de posición!', '¡No me pierdas de vista! Estoy vigilando que todo funcione de maravilla.');
    if (audioReady) playTone(520, .12);
    window.setTimeout(() => {
      side = side === 'right' ? 'left' : 'right';
      widget.classList.toggle('pixel-left', side === 'left');
      widget.classList.remove('pixel-teleporting');
    }, 360);
  };
  teleportTimer = window.setInterval(teleport, 10000);
  resetIdle();
  window.addEventListener('pagehide', () => {
    window.clearInterval(teleportTimer);
    window.clearTimeout(idleTimer);
  });
})();
