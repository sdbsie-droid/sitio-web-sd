// Menú transparente sobre el video: se vuelve blanco al bajar o al abrir el menú móvil
const header = document.querySelector('.header--transparente');
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
function actualizarHeader() {
  if (!header) return;
  const abierto = nav && nav.classList.contains('abierto');
  header.classList.toggle('solido', window.scrollY > 40 || abierto);
}
window.addEventListener('scroll', actualizarHeader, { passive: true });
actualizarHeader();

// Menú móvil
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const abierto = nav.classList.toggle('abierto');
    toggle.setAttribute('aria-expanded', abierto);
    actualizarHeader();
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('abierto');
    toggle.setAttribute('aria-expanded', 'false');
    actualizarHeader();
  }));
}

// Animación al aparecer en pantalla
const elementos = document.querySelectorAll('.revelar');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  elementos.forEach(el => obs.observe(el));
} else {
  elementos.forEach(el => el.classList.add('visible'));
}

// Copiar el prompt para la IA
const btnCopiar = document.querySelector('[data-copiar]');
if (btnCopiar) {
  btnCopiar.addEventListener('click', async () => {
    const texto = document.querySelector(btnCopiar.dataset.copiar).innerText;
    try {
      await navigator.clipboard.writeText(texto);
      btnCopiar.textContent = '¡Copiado!';
    } catch {
      btnCopiar.textContent = 'Seleccioná y copiá el texto';
    }
    setTimeout(() => (btnCopiar.textContent = 'Copiar texto'), 2500);
  });
}

// Botones "Pedile a tu IA": arman el link con el prompt ya cargado
const promptEl = document.getElementById('prompt-ia');
if (promptEl) {
  const q = encodeURIComponent(promptEl.innerText.trim());
  const urls = {
    chatgpt: `https://chatgpt.com/?q=${q}`,
    claude: `https://claude.ai/new?q=${q}`,
  };
  document.querySelectorAll('[data-ia]').forEach(a => {
    if (urls[a.dataset.ia]) a.href = urls[a.dataset.ia];
  });
}

// Carrusel de reseñas de Google (datos en js/resenas.js)
(function () {
  const caja = document.getElementById('resenas');
  if (!caja) return;
  const pista = caja.querySelector('.resenas__pista');
  const cfg = window.RESENAS_CONFIG || {};
  let lista = (window.RESENAS || []).filter(r => r && r.texto);
  const deEjemplo = lista.length === 0;
  if (deEjemplo) {
    lista = ['A', 'B', 'C', 'D', 'E'].map(l => ({
      nombre: '[Nombre]', texto: '[Acá va el texto de una reseña real de Google.]', fecha: '', estrellas: 5, inicial: l,
    }));
  }

  // Línea de puntaje: lleva al total de reseñas
  const rating = document.getElementById('rating-google');
  if (cfg.puntaje && cfg.total) {
    document.getElementById('rating-texto').textContent = `${cfg.puntaje} de 5 · ${cfg.total} opiniones en Google`;
  }
  if (cfg.linkTodas) rating.href = cfg.linkTodas; else rating.removeAttribute('href');

  const iconoG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4"/></svg>';

  function tarjeta(r, copia) {
    const destino = r.link || cfg.linkTodas || '';
    const el = document.createElement(destino ? 'a' : 'div');
    el.className = 'resena' + (deEjemplo ? ' pendiente' : '');
    if (destino) { el.href = destino; el.target = '_blank'; el.rel = 'noopener'; }
    if (copia) { el.setAttribute('aria-hidden', 'true'); el.tabIndex = -1; }
    const n = Math.max(1, Math.min(5, r.estrellas || 5));
    el.innerHTML = `
      <div class="resena__cabeza"><span class="estrellas"></span>${iconoG}</div>
      <p class="resena__texto"></p>
      <div class="resena__autor"><span class="avatar"></span><div><strong></strong><small></small></div></div>`;
    el.querySelector('.estrellas').textContent = '★'.repeat(n);
    el.querySelector('.resena__texto').textContent = r.texto;
    el.querySelector('.avatar').textContent = r.inicial || (r.nombre || '?').trim().charAt(0).toUpperCase();
    el.querySelector('strong').textContent = r.nombre || '';
    el.querySelector('small').textContent = r.fecha || (destino ? 'Ver en Google' : '');
    return el;
  }

  // Se dibuja la lista dos veces para que el desplazamiento sea un bucle sin cortes
  lista.forEach(r => pista.appendChild(tarjeta(r, false)));
  lista.forEach(r => pista.appendChild(tarjeta(r, true)));
  caja.style.setProperty('--duracion', `${Math.max(30, lista.length * 8)}s`);
})();

// Notas de prensa (datos en js/prensa.js): fila con desplazamiento y flechas
(function () {
  const pista = document.querySelector('.prensa__pista');
  if (!pista) return;
  let lista = (window.PRENSA || []).filter(n => n && (n.titulo || n.medio));
  const deEjemplo = lista.length === 0;
  if (deEjemplo) {
    lista = [1, 2, 3, 4].map(i => ({ medio: '[Medio]', titulo: '[Título de la nota ' + i + ']', fecha: '', imagen: '', link: '' }));
  }
  lista.forEach(n => {
    const el = document.createElement(n.link ? 'a' : 'div');
    el.className = 'nota' + (deEjemplo ? ' pendiente' : '');
    if (n.link) { el.href = n.link; el.target = '_blank'; el.rel = 'noopener'; }
    el.innerHTML = `
      <div class="nota__img"></div>
      <div class="nota__cuerpo">
        <span class="nota__medio"></span>
        <h3 class="nota__titulo"></h3>
        <span class="nota__pie"></span>
      </div>`;
    const img = el.querySelector('.nota__img');
    if (n.imagen) {
      const i = document.createElement('img');
      i.src = n.imagen; i.alt = n.titulo || n.medio || ''; i.loading = 'lazy';
      img.appendChild(i);
    } else {
      img.classList.add('nota__img--vacia');
      img.textContent = n.medio || '';
    }
    el.querySelector('.nota__medio').textContent = [n.medio, n.fecha].filter(Boolean).join(' · ');
    el.querySelector('.nota__titulo').textContent = n.titulo || '';
    el.querySelector('.nota__pie').textContent = n.link ? 'Ver nota →' : '';
    pista.appendChild(el);
  });

  // Flechas: corren una tarjeta; se ocultan si no hay hacia dónde ir
  const izq = document.querySelector('.prensa__flecha--izq');
  const der = document.querySelector('.prensa__flecha--der');
  const paso = () => (pista.querySelector('.nota')?.offsetWidth || 300) + 24;
  izq.addEventListener('click', () => pista.scrollBy({ left: -paso(), behavior: 'smooth' }));
  der.addEventListener('click', () => pista.scrollBy({ left: paso(), behavior: 'smooth' }));
  function actualizarFlechas() {
    izq.hidden = pista.scrollLeft <= 4;
    der.hidden = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 4;
  }
  pista.addEventListener('scroll', actualizarFlechas, { passive: true });
  window.addEventListener('resize', actualizarFlechas);
  actualizarFlechas();
})();

// Videos de la portada: pasan en orden y al terminar el último vuelve al primero
(function () {
  const videos = [...document.querySelectorAll('.hero__video')];
  if (videos.length < 2) { if (videos[0]) videos[0].loop = true; return; }
  let actual = 0;
  // Cuando un video ya está andando, se empieza a bajar el siguiente
  videos.forEach((v, i) => v.addEventListener('playing', () => {
    const sig = videos[(i + 1) % videos.length];
    if (sig.preload !== 'auto') { sig.preload = 'auto'; sig.load(); }
  }, { once: true }));
  const pasar = (i) => {
    if (i !== actual) return;
    const v = videos[i];
    const sig = (actual + 1) % videos.length;
    const n = videos[sig];
    n.currentTime = 0;
    n.play().catch(() => {});
    n.classList.add('activo');
    v.classList.remove('activo');
    actual = sig;
  };
  videos.forEach((v, i) => {
    v.addEventListener('ended', () => pasar(i));
    // Seguro: si el navegador llega al final pero no avisa que terminó, igual pasa al siguiente
    v.addEventListener('timeupdate', () => {
      if (v.duration && v.currentTime >= v.duration - 0.08) pasar(i);
    });
  });
})();

// Franja de fotos del equipo (datos en js/equipo.js): se desplaza sola y se pausa al pasar el mouse
(function () {
  const pista = document.querySelector('.equipo__pista');
  if (!pista) return;
  let lista = (window.EQUIPO || []).filter(p => p && p.foto);
  const deEjemplo = lista.length === 0;
  if (deEjemplo) lista = [1, 2, 3, 4, 5, 6].map(i => ({ foto: '', nombre: '[Foto ' + i + ']', rol: '' }));
  // Con pocas fotos se repiten para llenar el ancho de la pantalla
  let base = lista.slice();
  while (base.length < 6) base = base.concat(lista);
  const crear = (p, copia) => {
    const el = document.createElement('figure');
    el.className = 'equipo__foto' + (p.foto ? '' : ' equipo__foto--vacia');
    if (p.foto) {
      // La foto se muestra recién cuando ya se descargó (ver "cargarFotos" más abajo)
      const img = document.createElement('img');
      img.dataset.src = p.foto; img.alt = ''; img.decoding = 'async';
      img.dataset.alt = copia ? '' : (p.nombre || 'Equipo de SD Propiedades');
      el.appendChild(img);
    }
    if (p.nombre || p.rol) {
      const cap = document.createElement('figcaption');
      cap.innerHTML = '<strong></strong><span></span>';
      cap.querySelector('strong').textContent = p.nombre || '';
      cap.querySelector('span').textContent = p.rol || '';
      el.appendChild(cap);
    }
    if (copia) el.setAttribute('aria-hidden', 'true');
    return el;
  };
  base.forEach(p => pista.appendChild(crear(p, false)));
  base.forEach(p => pista.appendChild(crear(p, true)));   // segunda vuelta para que el giro no se corte
  pista.style.setProperty('--duracion', Math.max(22, base.length * 4.5) + 's');

  // Cada foto distinta se descarga una sola vez, de a una y con reintentos; después se muestran
  // todas las copias desde la memoria del navegador. Así una conexión lenta no deja recuadros rotos.
  const cargarFotos = async () => {
    const urls = [...new Set([...pista.querySelectorAll('img[data-src]')].map(i => i.dataset.src))];
    for (const url of urls) {
      let ok = false, src = url;
      for (let intento = 0; intento < 4 && !ok; intento++) {
        src = url + (intento ? '?r=' + intento : '');
        ok = await new Promise(res => {
          const t = new Image();
          t.onload = () => res(true);
          t.onerror = () => res(false);
          t.src = src;
        });
        if (!ok) await new Promise(r => setTimeout(r, 400 * (intento + 1)));
      }
      pista.querySelectorAll('img[data-src]').forEach(i => {
        if (i.dataset.src !== url) return;
        i.alt = i.dataset.alt || '';
        i.src = ok ? src : url;   // se usa la dirección con la que se descargó bien
      });
    }
  };
  if (!deEjemplo) cargarFotos();
})();

// Año del footer
const anio = document.getElementById('anio');
if (anio) anio.textContent = new Date().getFullYear();
