// Interactions for /un-secolo-denso-di-eventi. Vanilla TS, no dependencies.

const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const VERDI_NASCITA = 1813;
const VERDI_MORTE = 1901;

/* ---------------- scroll engine: pinned sections expose --p (0..1) ---------------- */
const pinned = $$('[data-pin]');
const filo = $('.filo span');
const scrollListeners: Array<() => void> = [];
let ticking = false;

function aggiornaScroll() {
  ticking = false;
  const vh = window.innerHeight;
  for (const el of pinned) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 2) continue;
    const corsa = Math.max(1, r.height - vh);
    const p = clamp(-r.top / corsa, 0, 1);
    el.style.setProperty('--p', p.toFixed(4));
    el.dispatchEvent(new CustomEvent('progresso', { detail: p }));
  }
  const max = document.documentElement.scrollHeight - vh;
  filo?.style.setProperty('--progresso', (window.scrollY / Math.max(1, max)).toFixed(4));
  for (const fn of scrollListeners) fn();
}
function richiedi() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(aggiornaScroll);
  }
}
window.addEventListener('scroll', richiedi, { passive: true });
window.addEventListener('resize', richiedi);
aggiornaScroll();

/* ---------------- exit pill: hide while reading down, show on scroll up ---------------- */
const uscita = $('.uscita');
let ultimoY = window.scrollY;
scrollListeners.push(() => {
  const y = window.scrollY;
  if (Math.abs(y - ultimoY) < 6) return;
  uscita?.classList.toggle('nascosta', y > window.innerHeight * 0.5 && y > ultimoY);
  ultimoY = y;
});

// On phones the pinned graphic covers the top of the screen: steps activate lower down.
const telefono = window.matchMedia('(max-width: 48rem)');
const margineTappe = () => (telefono.matches ? '-66% 0px -30% 0px' : '-48% 0px -48% 0px');

/* ---------------- reveal on enter ---------------- */
$$('.cast .eta').forEach((el, i) => el.style.setProperty('--i', String(i)));

function contaNumeri(root: Element) {
  for (const el of $$<HTMLElement>('[data-n]', root)) {
    const fine = Number(el.dataset.n);
    if (ridotto) {
      el.textContent = String(fine);
      continue;
    }
    const t0 = performance.now() + 300;
    const durata = 1600;
    const passo = (t: number) => {
      const k = clamp((t - t0) / durata, 0, 1);
      el.textContent = String(Math.round(fine * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
}
$$<HTMLElement>('[data-n]').forEach((el) => (el.textContent = ridotto ? el.dataset.n! : '0'));

const rivela = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      if (e.target.matches('.locandina')) contaNumeri(e.target);
      if (e.target.matches('[data-linee]')) graficoVisibile();
      rivela.unobserve(e.target);
    }
  },
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
);
$$('[data-reveal]').forEach((el) => rivela.observe(el));

/* ---------------- chapters nav ---------------- */
const linkCapitoli = $$<HTMLAnchorElement>('[data-capitolo]');
const osservaCapitoli = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      linkCapitoli.forEach((a) => a.classList.toggle('attivo', a.dataset.capitolo === e.target.id));
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
linkCapitoli.forEach((a) => {
  const s = document.getElementById(a.dataset.capitolo!);
  if (s) osservaCapitoli.observe(s);
});

/* ---------------- curtain button ---------------- */
$('[data-alza]')?.addEventListener('click', () => {
  const s = $('#sipario')!;
  window.scrollTo({ top: s.offsetTop + s.offsetHeight - window.innerHeight, behavior: ridotto ? 'auto' : 'smooth' });
});

/* ---------------- gold dust ---------------- */
function polvere(canvas: HTMLCanvasElement) {
  if (ridotto) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let attivo = false;
  type Granello = { x: number; y: number; r: number; vy: number; vx: number; f: number; a: number };
  let granelli: Granello[] = [];
  const nuovo = (y?: number): Granello => ({
    x: Math.random() * w,
    y: y ?? Math.random() * h,
    r: Math.random() * 1.6 + 0.3,
    vy: -(Math.random() * 0.25 + 0.05),
    vx: (Math.random() - 0.5) * 0.15,
    f: Math.random() * Math.PI * 2,
    a: Math.random() * 0.6 + 0.2,
  });
  const misura = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp((w * h) / 9000, 40, 140));
    granelli = Array.from({ length: n }, () => nuovo());
  };
  const disegna = (t: number) => {
    if (!attivo) return;
    ctx.clearRect(0, 0, w, h);
    for (const g of granelli) {
      g.x += g.vx + Math.sin(t / 2000 + g.f) * 0.1;
      g.y += g.vy;
      if (g.y < -5) Object.assign(g, nuovo(h + 5));
      // brighter inside the central spotlight cone
      const dx = Math.abs(g.x - w / 2) / (w * 0.2 + (g.y / h) * w * 0.15);
      const luce = clamp(1.2 - dx, 0.15, 1);
      const tw = 0.6 + Math.sin(t / 400 + g.f) * 0.4;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 220, 159, ${(g.a * luce * tw).toFixed(3)})`;
      ctx.fill();
    }
    requestAnimationFrame(disegna);
  };
  misura();
  window.addEventListener('resize', misura);
  new IntersectionObserver(([e]) => {
    const era = attivo;
    attivo = e.isIntersecting;
    if (attivo && !era) requestAnimationFrame(disegna);
  }).observe(canvas);
}
$$<HTMLCanvasElement>('canvas.polvere').forEach(polvere);

/* ---------------- lifespans chart ---------------- */
const linee = $('[data-linee]');
const grafico = $('[data-grafico]');
let graficoVisibile = () => {};

if (linee && grafico) {
  const ANNO_MIN = 1740;
  const ANNO_MAX = 1990;
  const pct = (a: number) => ((a - ANNO_MIN) / (ANNO_MAX - ANNO_MIN)) * 100;
  const schede = $$<HTMLButtonElement>('[data-scheda]', linee);
  const pannelli = $$<HTMLUListElement>('[data-righe]', linee);
  const righeAmbito = $$<HTMLParagraphElement>('.mondo p[data-ambito]');
  const range = $<HTMLInputElement>('[data-range]', linee)!;
  const lettAnno = $('[data-anno-lettura]', linee)!;
  const lettEta = $('[data-eta-lettura]', linee)!;
  let anno = VERDI_NASCITA;
  let ambito = schede[0]?.dataset.scheda ?? 'politica';
  let animazione = 0;

  const impostaAnno = (a: number) => {
    anno = clamp(Math.round(a), VERDI_NASCITA, VERDI_MORTE);
    grafico.style.setProperty('--cx', `${pct(anno)}%`);
    lettAnno.textContent = String(anno);
    lettEta.textContent = String(anno - VERDI_NASCITA);
    range.value = String(anno);
    for (const li of $$<HTMLLIElement>(`[data-righe="${ambito}"] .lv-riga`, grafico)) {
      const viva = Number(li.dataset.da) <= anno && anno <= Number(li.dataset.a);
      li.classList.toggle('viva', viva);
      li.classList.toggle('assente', !viva);
    }
  };

  const impostaAmbito = (id: string) => {
    ambito = id;
    schede.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.scheda === id)));
    pannelli.forEach((p) => (p.hidden = p.dataset.righe !== id));
    righeAmbito.forEach((p) => p.classList.toggle('attivo', p.dataset.ambito === id));
    impostaAnno(anno);
  };

  const suona = (da = VERDI_NASCITA) => {
    cancelAnimationFrame(animazione);
    if (ridotto) return impostaAnno(VERDI_MORTE);
    const t0 = performance.now();
    const durata = 7000;
    const passo = (t: number) => {
      const k = clamp((t - t0) / durata, 0, 1);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      impostaAnno(da + (VERDI_MORTE - da) * e);
      if (k < 1) animazione = requestAnimationFrame(passo);
    };
    animazione = requestAnimationFrame(passo);
  };

  schede.forEach((b) => b.addEventListener('click', () => impostaAmbito(b.dataset.scheda!)));
  righeAmbito.forEach((p) =>
    p.addEventListener('click', () => {
      impostaAmbito(p.dataset.ambito!);
      linee.scrollIntoView({ behavior: ridotto ? 'auto' : 'smooth', block: 'nearest' });
    }),
  );

  // hovering a name in the two lists highlights its lifeline
  for (const span of $$<HTMLElement>('.mondo [data-nome]')) {
    const nome = span.dataset.nome!;
    span.addEventListener('mouseenter', () => {
      const p = span.closest<HTMLElement>('[data-ambito]');
      if (p && p.dataset.ambito !== ambito) impostaAmbito(p.dataset.ambito!);
      $(`.lv-riga[data-vita="${CSS.escape(nome)}"]`, grafico)?.classList.add('evidenza');
    });
    span.addEventListener('mouseleave', () => $(`.lv-riga[data-vita="${CSS.escape(nome)}"]`, grafico)?.classList.remove('evidenza'));
  }
  for (const li of $$<HTMLLIElement>('.lv-riga', grafico)) {
    const nomi = $$<HTMLElement>(`.mondo [data-nome="${CSS.escape(li.dataset.vita!)}"]`);
    li.addEventListener('mouseenter', () => nomi.forEach((n) => n.classList.add('acceso')));
    li.addEventListener('mouseleave', () => nomi.forEach((n) => n.classList.remove('acceso')));
  }

  // drag across the chart to scrub through Verdi's years
  const daPuntatore = (ev: PointerEvent) => {
    const r = grafico.getBoundingClientRect();
    const k = (ev.clientX - r.left) / r.width;
    impostaAnno(ANNO_MIN + k * (ANNO_MAX - ANNO_MIN));
  };
  let trascina = false;
  grafico.addEventListener('pointerdown', (ev) => {
    if ((ev.target as Element).closest('input')) return;
    cancelAnimationFrame(animazione);
    trascina = true;
    if (ev.pointerType === 'mouse') grafico.setPointerCapture(ev.pointerId);
    daPuntatore(ev);
  });
  grafico.addEventListener('pointermove', (ev) => {
    if (trascina) daPuntatore(ev);
  });
  const fine = () => (trascina = false);
  grafico.addEventListener('pointerup', fine);
  grafico.addEventListener('pointercancel', fine);
  range.addEventListener('input', () => {
    cancelAnimationFrame(animazione);
    impostaAnno(Number(range.value));
  });
  $('[data-play]', linee)?.addEventListener('click', () => suona(anno >= VERDI_MORTE ? VERDI_NASCITA : anno));

  impostaAmbito(ambito);
  let giaSuonato = false;
  graficoVisibile = () => {
    if (giaSuonato) return;
    giaSuonato = true;
    setTimeout(() => suona(), 500);
  };
}

/* ---------------- time machine ---------------- */
const macchina = $('[data-macchina]');
if (macchina) {
  const tessere = $$<HTMLLIElement>('[data-novita-tessera]', macchina);
  const tacche = $$<SVGLineElement>('[data-tacca]', macchina);
  const outAnno = $('[data-anno-macchina]', macchina)!;
  const outEta = $('[data-eta-macchina]', macchina)!;
  let ultimo = -1;
  macchina.addEventListener('progresso', (ev) => {
    const p = (ev as CustomEvent<number>).detail;
    // hold on 1813 and 1901 for a moment at both ends
    const k = clamp((p - 0.06) / 0.86, 0, 1);
    const anno = Math.round(VERDI_NASCITA + k * (VERDI_MORTE - VERDI_NASCITA));
    if (anno === ultimo) return;
    ultimo = anno;
    outAnno.textContent = String(anno);
    outEta.textContent = String(anno - VERDI_NASCITA);
    for (const t of tessere) t.classList.toggle('accesa', Number(t.dataset.anno) <= anno);
    for (const t of tacche) t.classList.toggle('accesa', Number(t.dataset.tacca) <= anno);
  });

  // words in the text light up their tile, and vice versa
  for (const tok of $$<HTMLElement>('.tok[data-novita]')) {
    const tessera = $(`[data-novita-tessera="${tok.dataset.novita}"]`, macchina);
    tok.addEventListener('mouseenter', () => tessera?.classList.add('evidenza'));
    tok.addEventListener('mouseleave', () => tessera?.classList.remove('evidenza'));
    tok.title = tessera ? `${tessera.querySelector('.n-anno')?.textContent} · ${tessera.querySelector('.n-nota')?.textContent}` : '';
  }
  for (const t of tessere) {
    const toks = $$(`.tok[data-novita="${t.dataset.novitaTessera}"]`);
    t.addEventListener('mouseenter', () => toks.forEach((k) => k.classList.add('acceso')));
    t.addEventListener('mouseleave', () => toks.forEach((k) => k.classList.remove('acceso')));
  }
}

/* ---------------- 1813 map ---------------- */
const mappaBox = $('[data-mappa]');
if (mappaBox) {
  const svg = $<SVGSVGElement>('svg.mappa', mappaBox)!;
  const pins = $$<SVGGElement>('[data-pin-id]', svg);
  const tappe = $$<HTMLElement>('.tappa', mappaBox);
  const parse = (s: string) => s.split(/\s+/).map(Number);
  let vista = parse(svg.getAttribute('viewBox')!);
  let anim = 0;

  const applica = (v: number[]) => {
    svg.setAttribute('viewBox', v.map((n) => n.toFixed(1)).join(' '));
    // keep pins and labels at a constant on-screen size whatever the zoom and screen width
    svg.style.setProperty('--k', (v[2] / Math.max(1, svg.clientWidth)).toFixed(3));
  };
  const volaA = (target: number[]) => {
    cancelAnimationFrame(anim);
    const da = vista.slice();
    if (ridotto) {
      vista = target;
      return applica(vista);
    }
    const t0 = performance.now();
    const durata = 1400;
    const passo = (t: number) => {
      const k = clamp((t - t0) / durata, 0, 1);
      const e = 1 - Math.pow(1 - k, 4);
      vista = da.map((n, i) => n + (target[i] - n) * e);
      applica(vista);
      if (k < 1) anim = requestAnimationFrame(passo);
    };
    anim = requestAnimationFrame(passo);
  };
  applica(vista);
  window.addEventListener('resize', () => applica(vista));

  const osserva = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const t = e.target as HTMLElement;
        tappe.forEach((x) => x.classList.toggle('attiva', x === t));
        const ids = (t.dataset.pins ?? '').split(' ');
        pins.forEach((p) => p.classList.toggle('attivo', ids.includes(p.dataset.pinId!)));
        volaA(parse(t.dataset.vista!));
      }
    },
    { rootMargin: margineTappe() },
  );
  tappe.forEach((t) => osserva.observe(t));
}

/* ---------------- philosophy constellation ---------------- */
const costellazione = $('[data-costellazione]');
if (costellazione) {
  const elementi = $$<SVGElement>('[data-fase]', costellazione);
  const tappe = $$<HTMLElement>('[data-fase-testo]', costellazione);
  const osserva = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const t = e.target as HTMLElement;
        const fase = Number(t.dataset.faseTesto);
        tappe.forEach((x) => x.classList.toggle('attiva', x === t));
        elementi.forEach((el) => el.classList.toggle('acceso', Number(el.dataset.fase) <= fase));
      }
    },
    { rootMargin: margineTappe() },
  );
  tappe.forEach((t) => osserva.observe(t));
}

/* ---------------- magnifying lens ---------------- */
for (const box of $$('[data-lente]')) {
  const img = $<HTMLImageElement>('img', box);
  if (!img) continue;
  const vetro = document.createElement('div');
  vetro.className = 'lente-vetro';
  const hint = document.createElement('span');
  hint.className = 'lente-suggerimento';
  hint.setAttribute('aria-hidden', 'true');
  hint.innerHTML =
    '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="1.6"/></svg>';
  box.append(vetro, hint);
  const ZOOM = 2.6;

  const muovi = (ev: PointerEvent) => {
    const r = img.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    const x = ev.clientX - r.left;
    const y = ev.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) return box.classList.remove('attiva');
    box.classList.add('attiva');
    const lw = vetro.offsetWidth;
    vetro.style.left = `${ev.clientX - br.left}px`;
    vetro.style.top = `${ev.clientY - br.top}px`;
    vetro.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
    vetro.style.backgroundSize = `${r.width * ZOOM}px ${r.height * ZOOM}px`;
    vetro.style.backgroundPosition = `${-(x * ZOOM - lw / 2)}px ${-(y * ZOOM - lw / 2)}px`;
  };
  box.addEventListener('pointermove', muovi);
  box.addEventListener('pointerdown', muovi);
  box.addEventListener('pointerleave', () => box.classList.remove('attiva'));
  box.addEventListener('pointerup', (ev) => {
    if (ev.pointerType !== 'mouse') box.classList.remove('attiva');
  });
}

/* ---------------- parallax ---------------- */
const parallasse = $$('[data-parallasse] .doc-img');
scrollListeners.push(() => {
  if (ridotto) return;
  const vh = window.innerHeight;
  for (const el of parallasse) {
    const r = el.parentElement!.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) continue;
    el.style.setProperty('--py', `${((r.top + r.height / 2 - vh / 2) * -0.08).toFixed(1)}px`);
  }
});

/* ---------------- book cards ---------------- */
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
for (const btn of $$<HTMLButtonElement>('[data-carta]')) {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
  });
  if (finePointer && !ridotto) {
    btn.addEventListener('pointermove', (ev) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--rx', `${((ev.clientY - r.top) / r.height - 0.5) * -8}deg`);
      btn.style.setProperty('--ry', `${((ev.clientX - r.left) / r.width - 0.5) * 8}deg`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.removeProperty('--rx');
      btn.style.removeProperty('--ry');
    });
  }
}

/* ---------------- gallery spotlight + lightbox ---------------- */
const galleria = $('[data-galleria]');
const lightbox = $<HTMLDialogElement>('[data-lightbox]');
if (galleria) {
  galleria.addEventListener('pointermove', (ev) => {
    const r = galleria.getBoundingClientRect();
    galleria.style.setProperty('--mx', `${ev.clientX - r.left}px`);
    galleria.style.setProperty('--my', `${ev.clientY - r.top}px`);
  });
}
if (lightbox) {
  const lbImg = $<HTMLImageElement>('img', lightbox)!;
  const lbTesto = $('p', lightbox)!;
  for (const btn of $$<HTMLButtonElement>('[data-ingrandisci]')) {
    btn.addEventListener('click', () => {
      const img = $<HTMLImageElement>('img', btn)!;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbTesto.textContent = btn.closest('figure')?.querySelector('figcaption')?.textContent ?? '';
      lightbox.showModal();
    });
  }
  lightbox.addEventListener('click', (ev) => {
    if (ev.target === lightbox) lightbox.close();
  });
}
