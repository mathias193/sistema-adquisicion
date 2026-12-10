// La oficina: dibuja el edificio y lo mantiene al día mientras Claude trabaja.
(function () {
  const D = window.DATOS, $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hechos = D.pasos.filter((p) => p.estado === 'hecho').length;
  const sigue = D.pasos.find((p) => p.estado === 'curso') || D.pasos.find((p) => p.estado === 'pendiente');

  // ---------- arriba: qué sigue y qué le toca a la persona ----------
  $('#saludo').textContent = D.persona ? `Hola, ${D.persona}` : 'Esta es tu oficina';
  $('#avance').textContent = D.negocio ? `${D.negocio}. Llevás ${hechos} de ${D.pasos.length} pasos.` : 'Acá vas a ver a tu equipo trabajando.';
  if (!D.persona && D.negocio) $('#saludo').textContent = D.negocio;
  const decir = (t) => `<div class="decir"><span>Escribile a Claude:</span><b>${esc(t)}</b><button class="boton" data-copiar="${esc(t)}">Copiar</button></div>`;
  let arriba;
  if (!D.pasos.length) arriba = `<div class="sigue"><h2>Para empezar</h2><p class="paso">Contanos de tu negocio</p><p class="para">Son pocas preguntas. Después el equipo se pone a trabajar.</p>${decir('hola')}</div>`;
  else if (sigue) arriba = `<div class="sigue"><h2>Lo que sigue</h2><p class="paso">${esc(sigue.nombre)}</p><p class="para">${esc(sigue.para)}</p>${decir('sigamos')}</div>`;
  else arriba = `<div class="sigue"><h2>Lo que sigue</h2><p class="paso">Mirar cómo va la semana</p><p class="para">Ya hiciste todo el camino. Ahora se corrige y se mejora.</p>${decir('cómo me fue esta semana')}</div>`;
  if (D.toca.length) arriba += `<div class="toca"><h2>Esto te toca a vos</h2><ul>${D.toca.slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
  $('#arriba').innerHTML = arriba;
  $('#arriba').classList.toggle('dos', D.toca.length > 0);

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copiar]');
    if (!b) return;
    const t = document.createElement('textarea');
    t.value = b.dataset.copiar; document.body.append(t); t.select(); document.execCommand('copy'); t.remove();
    b.textContent = 'Copiado'; setTimeout(() => { b.textContent = 'Copiar'; }, 2000);
  });

  // ---------- mi camino ----------
  const rotulo = { hecho: 'Hecho', espera: 'Esperando', curso: 'En esto estamos', pendiente: '' };
  $('#camino').innerHTML = D.pasos.length
    ? `<ol class="camino">${D.pasos.map((p, i) => `<li class="${p.estado === 'hecho' ? 'hecho' : p === sigue ? 'ahora' : ''}"><div class="num">${p.estado === 'hecho' ? '✓' : i + 1}</div><div><b>${esc(p.nombre)}</b><span>${esc(p.para)}</span></div><em>${p === sigue ? 'Ahora' : rotulo[p.estado]}</em></li>`).join('')}</ol>`
    : '<p class="vacio">Tu camino aparece acá después de las primeras preguntas.</p>';

  // ---------- pestañas ----------
  const tabs = [...document.querySelectorAll('.tabs button')];
  function ver(t) {
    tabs.forEach((b) => { const si = b.dataset.t === t; b.setAttribute('aria-selected', si); document.getElementById(b.dataset.t).hidden = !si; });
    history.replaceState(null, '', '#ver-' + t);
  }
  tabs.forEach((b) => b.addEventListener('click', () => ver(b.dataset.t)));
  ver(tabs.some((b) => '#ver-' + b.dataset.t === location.hash) ? location.hash.slice(5) : 'oficina');

  // ---------- el edificio ----------
  const r = (x, y, w, h, f, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${extra}/>`;
  const c = (x, y, rad, f) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}"/>`;
  const l = (d, col, w = 4) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Cada personaje: piel, pelo, ropa. Todos distintos.
  const GENTE = {
    estrategia: { piel: '#E9B68F', pelo: '#D9DCE2', ropa: '#7A4B9E', tipo: 'rodete', lentes: 1 },
    redes: { piel: '#8D5A3B', pelo: '#22181A', ropa: '#F0637C', tipo: 'rulos' },
    video: { piel: '#F2C6A0', pelo: '#A4502A', ropa: '#2B3A55', tipo: 'gorra' },
    pagina: { piel: '#D99E73', pelo: '#2A1D18', ropa: '#159A9C', tipo: 'largo' },
    anuncios: { piel: '#F0C09A', pelo: '#3A2A20', ropa: '#E8862E', tipo: 'corto', barba: 1 },
    ventas: { piel: '#C98B62', pelo: '#3B2219', ropa: '#1F9D63', tipo: 'largo', vincha: 1 },
    numeros: { piel: '#7B4B33', pelo: '#191416', ropa: '#3D63C9', tipo: 'corto', lentes: 1 },
  };
  const PELO_ATRAS = {
    largo: (p) => `<path d="M108 88q0-40 32-40t32 40v34q-8 8-16 6h-32q-10 2-16-6z" fill="${p}"/>`,
    rulos: (p) => [[112, 78, 17], [120, 60, 17], [140, 52, 18], [160, 60, 17], [168, 78, 17], [112, 96, 13], [168, 96, 13]].map((a) => c(...a, p)).join(''),
    rodete: (p) => c(140, 46, 14, p),
  };
  const PELO = {
    corto: (p) => `<path d="M113 86q-3-34 27-35 30 1 27 35-5-15-14-18-14 4-28 0-8 5-12 18z" fill="${p}"/>`,
    largo: (p) => `<path d="M112 92q-2-40 28-41 30 1 28 41-4-20-20-27-18 8-28 8-6 6-8 19z" fill="${p}"/>`,
    rulos: (p) => `<path d="M114 80q4-24 26-24t26 24q-12-12-26-12t-26 12z" fill="${p}"/>`,
    rodete: (p) => `<path d="M113 88q-2-34 27-35 29 1 27 35-6-18-27-20-21 2-27 20z" fill="${p}"/>`,
    gorra: (p) => `<path d="M114 92l1-14h50l1 14q4-8 2-20h-56q-2 12 2 20z" fill="${p}"/><path d="M113 76q0-27 27-27t27 27z" fill="#E5484D"/><rect x="110" y="72" width="44" height="7" rx="3.5" fill="#B92F36"/>`,
  };
  function persona(id) {
    const g = GENTE[id];
    const brazo = (lado, x1, x2) => `<g class="brazo-${lado}">${l(`M${x1} 138Q${x1 + (x2 > x1 ? -10 : 10)} 160 ${x2} 168`, g.ropa, 15)}${c(x2, 168, 8, g.piel)}</g>`;
    return `${r(106, 108, 68, 70, '#33415C', 14)}
      <g class="cabeza">${PELO_ATRAS[g.tipo] ? PELO_ATRAS[g.tipo](g.pelo) : ''}</g>
      <path d="M102 182v-34q0-24 26-26h24q26 2 26 26v34z" fill="${g.ropa}"/>
      ${r(131, 108, 18, 20, g.piel, 8)}
      <g class="cabeza">${r(114, 60, 52, 58, g.piel, 25)}
      ${g.barba ? `<path d="M114 92v4q2 24 26 24t26-24v-4q-6 10-14 10h-24q-8 0-14-10z" fill="${g.pelo}"/>` : ''}
      ${PELO[g.tipo](g.pelo)}${c(130, 90, 3, '#1C1C28')}${c(150, 90, 3, '#1C1C28')}
      ${l('M133 104q7 6 14 0', g.barba ? '#F7E3D4' : '#8A3B32', 2.6)}
      ${g.lentes ? `<g fill="none" stroke="#1C2740" stroke-width="2.4"><circle cx="130" cy="90" r="8"/><circle cx="150" cy="90" r="8"/><path d="M138 90h4"/></g>` : ''}
      ${g.vincha ? `${l('M112 88q0-40 28-40t28 40', '#1C2740', 4)}${r(107, 82, 10, 18, '#1C2740', 5)}${r(163, 82, 10, 18, '#1C2740', 5)}${l('M112 100q2 12 16 13', '#1C2740', 3)}` : ''}</g>
      <!--escritorio-->${brazo('i', 108, 122)}${brazo('d', 172, 158)}`;
  }

  // Lo que hay en la pared y en el escritorio de cada uno
  const PARED = {
    estrategia: r(-76, 34, 150, 98, '#C99A5B', 6) + r(-69, 41, 136, 84, '#E7C48B', 3) + r(-60, 50, 34, 30, '#fff', 2) + r(-16, 56, 34, 30, '#FFE27A', 2) + r(28, 48, 30, 30, '#BFE3FF', 2) + r(-48, 88, 34, 28, '#FFC9C9', 2) + r(8, 94, 34, 26, '#CFF2D8', 2) + l('M-43 64L1 70L43 62M-31 100L24 106', '#C23B3B', 2),
    redes: [[14, '#FFD9E0'], [206, '#D8E8FF']].map(([x, f]) => r(x, 40, 54, 68, '#fff', 5) + r(x + 5, 45, 44, 44, f, 3)).join('') + `<path d="M41 80q-14-9-14-17 0-7 7-7 5 0 7 5 2-5 7-5 7 0 7 7 0 8-14 17z" fill="#F0637C"/><path d="M226 58l17 9-17 10z" fill="#1464D8"/>`,
    video: l('M232 112L214 178M232 112L250 178M232 112V178', '#33415C', 5) + r(206, 80, 46, 34, '#1C2740', 6) + r(250, 88, 12, 18, '#1C2740', 2) + c(222, 97, 10, '#5B7FB8') + c(222, 97, 5, '#CFE2FF') + c(246, 86, 3, '#E5484D') + r(20, 44, 64, 42, '#1C2740', 4) + `<path d="M20 44h64v11h-64z" fill="#fff"/><path d="M28 44h10l-6 11h-10zM48 44h10l-6 11h-10zM68 44h10l-6 11h-10z" fill="#1C2740"/>`,
    pagina: r(14, 38, 78, 58, '#fff', 6) + r(14, 38, 78, 12, '#159A9C', 6) + r(22, 57, 36, 7, '#9FB1CC', 3) + r(22, 69, 28, 5, '#D3DCEA', 2) + r(22, 80, 24, 9, '#FFB020', 4) + r(64, 57, 21, 32, '#CFEDEE', 3) + r(206, 54, 40, 58, '#fff', 7) + r(211, 62, 30, 18, '#CFEDEE', 2) + r(211, 85, 30, 5, '#D3DCEA', 2) + r(211, 95, 20, 8, '#FFB020', 3),
    anuncios: c(54, 74, 33, '#fff') + c(54, 74, 26, '#E5484D') + c(54, 74, 18, '#fff') + c(54, 74, 10, '#E5484D') + l('M54 74L84 46', '#1C2740', 4) + `<path d="M206 68l36-18v52l-36-18z" fill="#FFB020"/>` + r(194, 66, 16, 20, '#1C2740', 4) + l('M252 62l10-6M254 76h12M252 90l10 6', '#E8862E', 4),
    ventas: r(12, 44, 74, 30, '#fff', 12) + `<path d="M24 72v12l13-12z" fill="#fff"/>` + r(24, 55, 48, 7, '#B9C6DA', 3) + r(34, 88, 60, 28, '#25B366', 12) + `<path d="M82 114v11l-13-11z" fill="#25B366"/>` + l('M54 102l7 7 13-14', '#fff', 4) + r(206, 48, 54, 62, '#fff', 4) + l('M216 64h34M216 78h34M216 92h22', '#B9C6DA', 4),
    numeros: r(10, 40, 88, 74, '#fff', 5) + r(22, 84, 12, 20, '#9DB8F2', 2) + r(40, 72, 12, 32, '#6E93EA', 2) + r(58, 62, 12, 42, '#3D63C9', 2) + r(76, 50, 12, 54, '#1F9D63', 2) + c(232, 72, 27, '#fff') + `<path d="M232 72V45a27 27 0 0 1 24 39z" fill="#3D63C9"/><path d="M232 72l24 12a27 27 0 0 1-40 9z" fill="#FFB020"/>`,
  };
  const MESA = {
    estrategia: `<path d="M196 164l36-5v12l-36 4z" fill="#fff"/>` + r(62, 152, 20, 22, '#fff', 4),
    redes: r(206, 136, 22, 38, '#1C2740', 5) + r(209, 140, 16, 28, '#FFD9E0', 2),
    video: r(50, 144, 40, 26, '#1C2740', 4) + r(54, 148, 32, 18, '#5B7FB8', 2),
    pagina: r(198, 138, 46, 30, '#1C2740', 4) + r(202, 142, 38, 22, '#CFEDEE', 2),
    anuncios: r(200, 150, 18, 24, '#E5484D', 4) + r(56, 160, 34, 14, '#fff', 2),
    ventas: r(206, 136, 22, 38, '#1C2740', 5) + r(209, 140, 16, 28, '#BDEBD1', 2),
    numeros: r(54, 150, 30, 24, '#33415C', 4) + r(58, 154, 22, 7, '#BDEBD1', 1),
  };
  const planta = (x, y) => `<g transform="translate(${x} ${y})">${l('M0 0Q-4-34-24-46M0 0Q2-40 2-62M0 0Q6-30 26-44', '#2E8B57', 5)}<ellipse cx="-24" cy="-48" rx="13" ry="8" fill="#37A169" transform="rotate(35 -24 -48)"/><ellipse cx="2" cy="-66" rx="8" ry="14" fill="#2E8B57"/><ellipse cx="27" cy="-46" rx="13" ry="8" fill="#37A169" transform="rotate(-35 27 -46)"/><path d="M-17 0h34l-5 34h-24z" fill="#D9774B"/></g>`;
  const ventana = (x, y) => r(x, y, 92, 84, '#fff', 4) + r(x + 6, y + 6, 37, 72, '#A9D6F5') + r(x + 49, y + 6, 37, 72, '#A9D6F5') + `<path d="M${x + 6} ${y + 78}v-18q18-14 37-2v20zM${x + 49} ${y + 78}v-22q20-10 37 4v18z" fill="#7CC08F"/>`;

  const de = (id) => D.pasos.filter((p) => p.skills.some((s) => D.agenteDe[s] === id));
  function puesto(id, x, y) {
    const a = D.agentes[id], ps = de(id), ok = ps.filter((p) => p.estado === 'hecho').length;
    const cuerpo = persona(id).split('<!--escritorio-->');
    const texto = !ps.length ? a.nombre : ok === ps.length ? `${a.nombre} ✓` : `${a.nombre} ${ok}/${ps.length}`;
    return `<g class="puesto" id="p-${id}" data-id="${id}" tabindex="0" role="button" aria-label="${esc(a.nombre)}: ${esc(a.hace)}" transform="translate(${x} ${y})">
      ${r(0, 20, 280, 224, 'transparent')}<rect class="piso-foco" x="4" y="24" width="272" height="214" rx="14" fill="none" stroke="#FFB020" stroke-width="5"/>
      <ellipse class="luz" cx="140" cy="120" rx="124" ry="104" fill="#FFE9A8" opacity=".8"/>
      ${PARED[id]}${cuerpo[0]}${r(36, 174, 208, 12, '#B57B47', 4)}${r(46, 186, 188, 46, '#D39A62')}${MESA[id]}${cuerpo[1]}
      ${r(62, 192, 156, 32, '#fff', 8)}<text x="140" y="215" text-anchor="middle" font-size="20" font-weight="700" fill="#0E1B33">${esc(texto)}</text></g>`;
  }
  function cuarto(x, y, w, pared, zocalo, titulo, color, dentro) {
    return `${r(x, y, w, 276, pared)}${r(x, y + 246, w, 30, zocalo)}${dentro}
      ${r(x + 14, y + 10, titulo.length * 11.6 + 30, 32, color, 8)}<text x="${x + 29}" y="${y + 33}" font-size="20" font-weight="700" fill="#fff">${titulo}</text>`;
  }
  const Y1 = 74, Y2 = 364;
  $('#marco').innerHTML = `<svg id="edificio" viewBox="0 0 1200 664" font-family="-apple-system,Segoe UI,Roboto,sans-serif" role="group" aria-label="La oficina y tu equipo">
    ${r(0, 0, 1200, 664, '#CFE4F7')}${r(0, 640, 1200, 24, '#9CCB9F')}
    <path d="M14 62L60 22h1080l46 40z" fill="#22365C"/><text x="600" y="51" text-anchor="middle" font-size="24" font-weight="700" fill="#fff">${esc((D.negocio || 'Tu oficina').slice(0, 60))}</text>
    ${r(14, 62, 1172, 590, '#22365C', 6)}
    ${cuarto(26, Y1, 1148, '#DCE9FB', '#A9BFE0', '2. Que lleguen clientes', 'var(--captacion)', ['redes', 'video', 'pagina', 'anuncios'].map((id, i) => puesto(id, 34 + i * 284, Y1 + 16)).join(''))}
    ${cuarto(26, Y2, 462, '#FBEBD0', '#DDBD8B', '1. A quién venderle', 'var(--cliente)', ventana(366, Y2 + 54) + planta(446, Y2 + 222) + puesto('estrategia', 112, Y2 + 16))}
    ${cuarto(500, Y2, 674, '#D9F1E4', '#9CCDB3', '3. Que compren', 'var(--conversion)', puesto('ventas', 520, Y2 + 16) + planta(838, Y2 + 222) + puesto('numeros', 884, Y2 + 16))}
    <g id="globo"></g></svg>`;

  function detalle(id) {
    const a = D.agentes[id], ok = de(id).filter((p) => p.estado === 'hecho');
    $('#detalle').hidden = false;
    $('#detalle').innerHTML = `<h2>${esc(a.nombre)}</h2><p>${esc(a.hace)}</p>${ok.length ? `<p class="listo">Ya hizo: ${ok.map((p) => esc(p.nombre)).join(', ')}.</p>` : ''}${decir(a.pedir)}`;
    $('#detalle').scrollIntoView({ block: 'nearest' });
  }
  document.querySelectorAll('.puesto').forEach((g) => {
    g.addEventListener('click', () => detalle(g.dataset.id));
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); detalle(g.dataset.id); } });
  });

  // ---------- en vivo ----------
  let antes = '';
  function pintar() {
    const e = window.ESTADO || {}, si = !!(e.trabajando && D.agentes[e.agente] && Date.now() / 1000 - e.hora < 1800);
    const firma = si + (e.agente || '') + (e.tarea || '');
    if (firma === antes) return;
    antes = firma;
    document.querySelectorAll('.puesto').forEach((g) => g.classList.toggle('trabajando', si && g.dataset.id === e.agente));
    $('#estado').classList.toggle('si', si);
    $('#estado span').textContent = si ? `${D.agentes[e.agente].nombre} está trabajando: ${e.tarea.charAt(0).toLowerCase() + e.tarea.slice(1)}.` : 'El equipo te está esperando. Tocá a alguien para ver qué hace.';
    $('#globo').innerHTML = '';
    if (!si) return;
    const m = document.getElementById('p-' + e.agente).transform.baseVal.getItem(0).matrix;
    const w = e.tarea.length * 10.2 + 36, cx = m.e + 140, x = Math.min(Math.max(cx - w / 2, 30), 1170 - w), y = m.f + 2;
    $('#globo').innerHTML = `<path d="M${cx - 10} ${y + 36}h20l-10 13z" fill="#0E1B33"/>${r(x, y, w, 38, '#0E1B33', 12)}<text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-size="19" font-weight="600" fill="#fff">${esc(e.tarea)}</text>`;
  }
  // Se leen como archivos sueltos: así funciona con doble clic, sin internet ni servidor
  function traer(f, listo) {
    const s = document.createElement('script');
    s.src = `${f}?${Date.now()}`;
    s.onload = () => { s.remove(); listo(); };
    s.onerror = () => s.remove();
    document.head.append(s);
  }
  function mirar() {
    if (document.hidden) return;
    traer('estado.js', pintar);
    traer('version.js', () => {
      // Solo se recarga en la oficina o el camino: nunca mientras lee un texto o mira un video
      if (window.VERSION !== window.MI_VERSION && ['#ver-oficina', '#ver-camino'].includes(location.hash)) location.reload();
    });
  }
  pintar(); mirar(); setInterval(mirar, 2000);
})();
