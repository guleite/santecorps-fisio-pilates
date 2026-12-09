/* Santé Corps — interações */
(() => {
  'use strict';

  const WA_NUMBER = '556132742009';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => innerWidth <= 760;

  /* ---------------- conteúdo ---------------- */
  const SERVICES = {
    pilates: {
      title: 'Pilates em aparelhos', form: 'Pilates em aparelhos', img: 'assets/img/pilates.jpg',
      lead: 'Reformer, Cadillac, Chair e Barrel em turmas reduzidas, sempre com fisioterapeuta.',
      who: 'Quem quer ganhar força e postura, quem saiu da fisioterapia e quer manter o resultado, e quem nunca fez exercício e precisa começar com segurança.',
      how: 'Começa com uma avaliação postural. A partir dela, cada aula combina aparelhos e molas de acordo com o seu objetivo e com o que o corpo aceita naquele dia.'
    },
    fisio: {
      title: 'Fisioterapia ortopédica', form: 'Fisioterapia ortopédica', img: 'assets/img/fisioterapia.jpg',
      lead: 'Tratamento de dores e lesões de coluna, ombro, joelho, quadril e tornozelo.',
      who: 'Quem sente dor que não passa, quem torceu, distendeu ou inflamou alguma articulação, e quem tem indicação médica de fisioterapia.',
      how: 'Terapia manual, recursos para dor e exercícios terapêuticos. O tratamento evolui por metas que você acompanha junto com o fisioterapeuta.'
    },
    rpg: {
      title: 'RPG', form: 'RPG', img: 'assets/img/rpg.jpg',
      lead: 'Reeducação Postural Global: trata a causa postural da dor, não só o sintoma.',
      who: 'Quem passa o dia sentado, tem dor no pescoço ou na lombar, escoliose, hérnia de disco ou sensação de corpo “travado”.',
      how: 'Posturas mantidas e progressivas, com correções manuais do fisioterapeuta, para alongar cadeias musculares encurtadas e reorganizar o alinhamento.'
    },
    posop: {
      title: 'Reabilitação pós-operatória', form: 'Reabilitação pós-operatória', img: 'assets/img/ombro.jpg',
      lead: 'Do primeiro movimento após a cirurgia até a volta completa à rotina.',
      who: 'Quem operou ombro (como manguito rotador), joelho (como ligamento cruzado), quadril ou coluna, ou vai operar e quer se preparar.',
      how: 'Seguimos as orientações do cirurgião e avançamos em fases: proteger, devolver o movimento, fortalecer e retornar. Na fase final, o Pilates consolida o resultado.'
    },
    gestante: {
      title: 'Pilates para gestantes', form: 'Pilates para gestantes', img: 'assets/img/gestante.jpg',
      lead: 'Mais conforto na gestação e preparo do corpo para o parto e o pós-parto.',
      who: 'Gestantes liberadas pelo obstetra, em qualquer trimestre, e mulheres no pós-parto que querem recuperar força abdominal e pélvica.',
      how: 'Exercícios adaptados a cada trimestre, com foco em respiração, assoalho pélvico, alívio lombar e mobilidade do quadril.'
    },
    esportiva: {
      title: 'Fisioterapia esportiva', form: 'Fisioterapia esportiva', img: 'assets/img/esportiva.jpg',
      lead: 'Tratamento de lesões do esporte e retorno seguro aos treinos e jogos.',
      who: 'Corredores, jogadores de futebol, tenistas, praticantes de musculação e crossfit, amadores ou profissionais.',
      how: 'Avaliação do gesto esportivo, tratamento da lesão e reforço específico, com testes de força e controle antes de liberar o retorno.'
    },
    ventosa: {
      title: 'Ventosaterapia', form: 'Ventosaterapia', img: 'assets/img/ventosa.jpg',
      lead: 'Recurso complementar para tensão muscular e recuperação.',
      who: 'Quem tem contraturas, dor muscular por tensão ou sobrecarga de treino, sempre como parte de um plano de tratamento.',
      how: 'As ventosas criam uma sucção suave sobre a musculatura. É associada à terapia manual e aos exercícios na mesma sessão.'
    }
  };

  const MOMENTS = [
    { label: 'Pós-cirurgia', title: 'Acabei de operar', img: 'assets/img/posop.jpg', svc: 'Reabilitação pós-operatória',
      text: 'Começamos pela reabilitação em fases, alinhada com o seu cirurgião. Quando o movimento volta, o Pilates entra para devolver força e confiança.',
      tags: ['Reabilitação pós-operatória', 'Fisioterapia', 'Pilates na fase final'] },
    { label: 'Dor', title: 'Sinto uma dor que não passa', img: 'assets/img/dor.jpg', svc: 'Fisioterapia ortopédica',
      text: 'Primeiro, entender de onde vem a dor. Depois, tratar com fisioterapia e corrigir a postura que alimenta o problema, para ele não voltar.',
      tags: ['Fisioterapia ortopédica', 'RPG', 'Ventosaterapia'] },
    { label: 'Gestação', title: 'Estou esperando um bebê', img: 'assets/img/gestacao.jpg', svc: 'Pilates para gestantes',
      text: 'Com a liberação do obstetra, o Pilates alivia a lombar, prepara o assoalho pélvico e ajuda a respirar melhor até o parto e depois dele.',
      tags: ['Pilates para gestantes', 'Pós-parto'] },
    { label: 'Esporte', title: 'Treino e não quero parar', img: 'assets/img/atleta.jpg', svc: 'Fisioterapia esportiva',
      text: 'Tratamos a lesão sem tirar você do jogo por mais tempo que o necessário, e usamos o Pilates para prevenir a próxima.',
      tags: ['Fisioterapia esportiva', 'Pilates em aparelhos'] },
    { label: 'Postura', title: 'Passo o dia sentado', img: 'assets/img/lombar.jpg', svc: 'RPG',
      text: 'Pescoço tenso e lombar cansada no fim do dia são sinais da postura. O RPG reorganiza o alinhamento e o Pilates fortalece para manter.',
      tags: ['RPG', 'Pilates em aparelhos'] },
    { label: 'Longevidade', title: 'Quero envelhecer forte', img: 'assets/img/prevencao.jpg', svc: 'Pilates em aparelhos',
      text: 'Força, equilíbrio e mobilidade são o que mantém a independência. O Pilates em aparelhos trabalha os três com segurança, em qualquer idade.',
      tags: ['Pilates em aparelhos', 'Prevenção de quedas'] }
  ];

  const LETTERS = [
    { title: 'Para quem acabou de operar', body: [
      'Sabemos que os primeiros dias depois da cirurgia trazem uma mistura de alívio e medo. Medo de mexer, medo de não mexer, medo de não voltar a ser como antes.',
      'Aqui, cada fase tem um objetivo claro e você sempre sabe o que vem depois. Acompanhamos de perto a evolução, conversamos com o seu médico quando é preciso e só avançamos quando o seu corpo mostra que está pronto.',
      'Já vimos muitos ombros e joelhos voltarem ao que eram. Vamos fazer isso juntos com o seu.' ] },
    { title: 'Para quem espera um bebê', body: [
      'O seu corpo está mudando todos os dias, e é natural que a lombar reclame, que o fôlego fique curto e que bata a dúvida sobre o que ainda pode fazer.',
      'No Pilates para gestantes, ajustamos cada exercício ao seu trimestre. Trabalhamos a respiração, o assoalho pélvico e a mobilidade do quadril, sempre com a liberação do seu obstetra.',
      'E depois que o bebê chegar, continuamos aqui para ajudar você a recuperar a força.' ] },
    { title: 'Para quem convive com dor nas costas', body: [
      'Talvez você já tenha se acostumado com ela. Acorda travado, sente no fim do expediente, evita pegar peso. Mas dor que vira rotina não precisa ser para sempre.',
      'Começamos por uma avaliação da sua postura e da sua história. Depois combinamos fisioterapia, RPG e Pilates na medida certa para tratar a causa, não só aliviar o sintoma.',
      'O objetivo é que você esqueça que um dia teve essa dor.' ] },
    { title: 'Para quem não quer parar de jogar', body: [
      'A gente entende: parar é a pior parte da lesão. Por isso o plano é tratar bem, rápido e sem pular etapas que fariam você voltar para a maca.',
      'Avaliamos o seu gesto esportivo, tratamos a lesão e fortalecemos exatamente o que o seu esporte exige. Antes de liberar o retorno, testamos força e controle.',
      'Depois, o Pilates vira o seu treino de prevenção. A quadra, o campo e a pista esperam por você.' ] }
  ];

  /* ---------------- abertura ---------------- */
  $$('.hero-word span').forEach(w => {
    const t = w.textContent; w.textContent = '';
    [...t].forEach((c, i) => {
      const s = document.createElement('span');
      s.className = 'ch'; s.textContent = c;
      s.style.transitionDelay = (0.25 + i * 0.07) + 's';
      w.appendChild(s);
    });
  });
  const ready = () => document.body.classList.add('is-ready');
  setTimeout(ready, reduce ? 0 : 1050);

  /* ---------------- topo + menu ---------------- */
  const top = $('.top'); let lastY = 0;
  const menuBtn = $('.menu-btn'), menu = $('#menu');
  const setMenu = open => {
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('is-locked', open);
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------------- o fio de ouro ---------------- */
  const thread = $('.thread'), tPath = $('.thread-path'), tTip = $('.thread-tip');
  let tLen = 0, samples = [];
  function buildThread() {
    const W = document.documentElement.clientWidth;
    const H = document.documentElement.scrollHeight;
    thread.setAttribute('viewBox', `0 0 ${W} ${H}`);
    thread.style.height = H + 'px';
    const m = isMobile() ? 7 : Math.max(18, W * 0.018);
    const L = m, R = W - m;
    const sections = $$('main > section');
    const hero = sections[0];
    const foot = $('.foot');
    const abs = el => el.getBoundingClientRect().top + scrollY;

    let x = W * (isMobile() ? 0.5 : 0.56);
    let y = abs(hero) + hero.offsetHeight - (isMobile() ? 30 : 60);
    let d = `M${x} ${y}`;
    let side = 0; // 0 = esquerda, 1 = direita
    const wave = (yFrom, yTo, xs) => {
      // ondulação discreta ao longo da margem
      const step = 420; let s = '';
      let cy = yFrom, flip = 1;
      while (yTo - cy > step * 1.2) {
        const ny = cy + step;
        s += ` C${xs + 9 * flip} ${cy + step * .35} ${xs + 9 * flip} ${cy + step * .65} ${xs} ${ny}`;
        cy = ny; flip *= -1;
      }
      s += ` L${xs} ${yTo}`;
      return s;
    };
    // primeira descida: do herói até a margem esquerda
    const first = abs(sections[1]);
    d += ` C${x} ${first - 40} ${L} ${y + 10} ${L} ${first + 40}`;
    y = first + 40; x = L;
    for (let i = 2; i < sections.length; i++) {
      const b = abs(sections[i]);
      d += wave(y, b - 90, x);
      const nx = side === 0 ? R : L;
      d += ` C${x} ${b - 10} ${nx} ${b - 10} ${nx} ${b + 90}`;
      x = nx; y = b + 90; side = 1 - side;
    }
    const fb = abs(foot);
    d += wave(y, fb - 60, x);
    const endX = W * 0.5, endY = fb + (isMobile() ? 40 : 60);
    d += ` C${x} ${fb} ${endX} ${fb - 30} ${endX} ${endY}`;
    tPath.setAttribute('d', d);
    tLen = tPath.getTotalLength();
    samples = [];
    const n = Math.ceil(tLen / 6);
    for (let i = 0; i <= n; i++) {
      const l = (i / n) * tLen; const p = tPath.getPointAtLength(l);
      samples.push([l, p.x, p.y]);
    }
    tPath.style.strokeDasharray = tLen;
    drawThread();
  }
  function drawThread() {
    if (!samples.length) return;
    if (reduce) { tPath.style.strokeDashoffset = 0; tTip.style.display = 'none'; return; }
    const target = scrollY + innerHeight * 0.62;
    let lo = 0, hi = samples.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (samples[mid][2] < target) lo = mid + 1; else hi = mid; }
    const s = samples[lo];
    const len = target >= samples[samples.length - 1][2] ? tLen : s[0];
    tPath.style.strokeDashoffset = tLen - len;
    tTip.setAttribute('cx', s[1]); tTip.setAttribute('cy', s[2]);
    tTip.style.opacity = len <= 2 || len >= tLen - 2 ? 0 : 1;
  }

  /* ---------------- manifesto palavra a palavra ---------------- */
  const mText = $('.js-words');
  const goldWords = ['Santé,', 'saúde.', 'Corps,', 'corpo.'];
  mText.innerHTML = mText.textContent.trim().split(/\s+/).map(w =>
    `<span class="w${goldWords.includes(w) ? ' gold' : ''}">${w}</span>`).join(' ');
  const words = $$('.w', mText);
  function paintWords() {
    const r = mText.getBoundingClientRect();
    const p = clamp((innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.25));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  }

  /* ---------------- títulos fantasmas ---------------- */
  const ghosts = $$('.ghost');
  function moveGhosts() {
    ghosts.forEach(g => {
      const host = g.closest('section') || g.parentElement;
      const r = host.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = clamp((innerHeight - r.top) / (innerHeight + r.height));
      g.style.setProperty('--gx', `${(0.15 - p) * 40}vw`);
    });
  }

  /* ---------------- carta de cuidados ---------------- */
  const float = $('.carte-float'), floatImg = $('img', float);
  const canHover = matchMedia('(hover:hover) and (pointer:fine)').matches;
  let fx = 0, fy = 0, tx = 0, ty = 0, fOn = false;
  if (canHover) {
    $$('.carte-item').forEach(it => {
      it.addEventListener('mouseenter', () => { floatImg.src = it.dataset.img; float.classList.add('on'); fOn = true; });
      it.addEventListener('mouseleave', () => { float.classList.remove('on'); fOn = false; });
    });
    addEventListener('mousemove', e => { tx = e.clientX + 30; ty = e.clientY - 180; });
    (function loop() {
      fx += (tx - fx) * 0.12; fy += (ty - fy) * 0.12;
      if (fOn) {
        const rot = clamp((tx - fx) * 0.05, -8, 8);
        float.style.transform = `translate(${Math.min(fx, innerWidth - 300)}px, ${clamp(fy, 70, innerHeight - 380)}px) rotate(${rot}deg)`;
      }
      requestAnimationFrame(loop);
    })();
  }

  /* camada genérica para drawer, modal e leitor */
  let lastFocus = null;
  function openLayer(el) {
    lastFocus = document.activeElement;
    el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    setTimeout(() => { const f = $('input, button.x, button', el.querySelector('[class$="-panel"], .modal-box, .reader-paper') || el); f && f.focus({ preventScroll: true }); }, 350);
  }
  function closeLayer(el) {
    el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true');
    if (!$$('.drawer.is-open, .modal.is-open, .reader.is-open').length && !menu.classList.contains('is-open')) document.body.classList.remove('is-locked');
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  $$('[data-close]').forEach(b => b.addEventListener('click', () => closeLayer(b.closest('.drawer, .modal, .reader'))));
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = $$('.modal.is-open, .reader.is-open, .drawer.is-open');
    if (open.length) closeLayer(open[0]); else if (menu.classList.contains('is-open')) setMenu(false);
  });

  const drawer = $('.drawer'); let drawerSvc = null;
  $$('.carte-item').forEach(it => it.addEventListener('click', () => {
    const s = SERVICES[it.dataset.svc]; drawerSvc = s;
    $('.drawer-img', drawer).src = s.img; $('.drawer-img', drawer).alt = s.title;
    $('#drawerTitle').textContent = s.title;
    $('.drawer-lead', drawer).textContent = s.lead;
    $('.d-who', drawer).textContent = s.who;
    $('.d-how', drawer).textContent = s.how;
    float.classList.remove('on'); fOn = false;
    openLayer(drawer);
  }));
  $('.drawer-cta').addEventListener('click', () => { closeLayer(drawer); openForm({ servico: drawerSvc.form }); });

  /* ---------------- ateliê horizontal ---------------- */
  const atelier = $('.atelier'), track = $('.atelier-track'), aBar = $('.atelier-progress span');
  function sizeAtelier() {
    if (isMobile()) { atelier.style.height = ''; return; }
    const extra = track.scrollWidth - innerWidth;
    atelier.style.height = (innerHeight + Math.max(0, extra)) + 'px';
  }
  function moveAtelier() {
    if (isMobile()) {
      const max = track.scrollWidth - track.clientWidth;
      aBar.style.transform = `scaleX(${max > 0 ? track.scrollLeft / max : 0})`;
      return;
    }
    const r = atelier.getBoundingClientRect();
    const total = atelier.offsetHeight - innerHeight;
    const p = clamp(-r.top / total);
    const extra = track.scrollWidth - innerWidth;
    track.style.transform = `translate3d(${-p * extra}px,0,0)`;
    aBar.style.transform = `scaleX(${p})`;
  }
  track.addEventListener('scroll', moveAtelier, { passive: true });
  $$('.lineart path, .lineart circle').forEach(p => p.style.setProperty('--len', Math.ceil(p.getTotalLength())));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.35 });
  $$('.panel').forEach(p => io.observe(p));

  /* ---------------- seletor giratório ---------------- */
  const dial = $('.dial'), ring = $('.dial-ring'), cImg = $('.dial-center img');
  const mCopy = $('.moment-copy');
  const NS = 'http://www.w3.org/2000/svg';
  const pt = (r, a) => { const t = a * Math.PI / 180; return [200 + r * Math.sin(t), 200 - r * Math.cos(t)]; };
  const SEG = 360 / MOMENTS.length;
  MOMENTS.forEach((m, i) => {
    const a0 = i * SEG - SEG / 2 + 1, a1 = i * SEG + SEG / 2 - 1;
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'seg'); g.dataset.i = i;
    const [ox0, oy0] = pt(192, a0), [ox1, oy1] = pt(192, a1), [ix1, iy1] = pt(126, a1), [ix0, iy0] = pt(126, a0);
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M${ox0} ${oy0} A192 192 0 0 1 ${ox1} ${oy1} L${ix1} ${iy1} A126 126 0 0 0 ${ix0} ${iy0}Z`);
    g.appendChild(p);
    const defs = document.createElementNS(NS, 'path');
    const [ax0, ay0] = pt(152, a0), [ax1, ay1] = pt(152, a1);
    defs.setAttribute('id', `arcA${i}`); defs.setAttribute('d', `M${ax0} ${ay0} A152 152 0 0 1 ${ax1} ${ay1}`); defs.setAttribute('fill', 'none');
    const defs2 = document.createElementNS(NS, 'path');
    const [bx0, by0] = pt(168, a1), [bx1, by1] = pt(168, a0);
    defs2.setAttribute('id', `arcB${i}`); defs2.setAttribute('d', `M${bx0} ${by0} A168 168 0 0 0 ${bx1} ${by1}`); defs2.setAttribute('fill', 'none');
    g.appendChild(defs); g.appendChild(defs2);
    const t = document.createElementNS(NS, 'text');
    const tp = document.createElementNS(NS, 'textPath');
    tp.setAttribute('href', `#arcA${i}`); tp.setAttribute('startOffset', '50%'); tp.setAttribute('text-anchor', 'middle');
    tp.textContent = m.label; t.appendChild(tp); g.appendChild(t);
    ring.appendChild(g);
  });
  const segs = $$('.seg', ring);
  let rot = 0, active = -1;
  function orientLabels() {
    segs.forEach((g, i) => {
      const c = ((i * SEG + rot) % 360 + 360) % 360;
      $('textPath', g).setAttribute('href', c > 95 && c < 265 ? `#arcB${i}` : `#arcA${i}`);
    });
  }
  function setMoment(i, animate = true) {
    i = ((i % MOMENTS.length) + MOMENTS.length) % MOMENTS.length;
    // menor caminho até o índice
    const target = -i * SEG;
    let delta = ((target - rot) % 360 + 540) % 360 - 180;
    rot += delta;
    ring.style.transform = `rotate(${rot}deg)`;
    segs.forEach((g, k) => g.classList.toggle('on', k === i));
    setTimeout(orientLabels, animate ? 450 : 0);
    if (i === active) return;
    active = i;
    const m = MOMENTS[i];
    mCopy.classList.add('swap'); cImg.classList.add('swap');
    setTimeout(() => {
      $('.m-title').textContent = m.title;
      $('.m-text').textContent = m.text;
      $('.m-tags').innerHTML = m.tags.map(t => `<li>${t}</li>`).join('');
      cImg.src = m.img; cImg.alt = m.title;
      mCopy.classList.remove('swap'); cImg.classList.remove('swap');
    }, animate ? 280 : 0);
  }
  setMoment(0, false);
  // arrastar para girar
  let dragging = false, moved = 0, startA = 0, startRot = 0;
  const angleOf = e => { const r = dial.getBoundingClientRect(); return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI; };
  dial.addEventListener('pointerdown', e => { dragging = true; moved = 0; startA = angleOf(e); startRot = rot; dial.setPointerCapture(e.pointerId); dial.classList.add('is-drag'); });
  dial.addEventListener('pointermove', e => {
    if (!dragging) return;
    let d = angleOf(e) - startA; d = ((d + 540) % 360) - 180;
    moved = Math.max(moved, Math.abs(d));
    rot = startRot + d; ring.style.transform = `rotate(${rot}deg)`; orientLabels();
  });
  const endDrag = e => {
    if (!dragging) return; dragging = false; dial.classList.remove('is-drag');
    if (moved < 4) {
      const g = document.elementFromPoint(e.clientX, e.clientY)?.closest('.seg');
      if (g) { setMoment(+g.dataset.i); return; }
    }
    setMoment(Math.round(-rot / SEG));
  };
  dial.addEventListener('pointerup', endDrag);
  dial.addEventListener('pointercancel', endDrag);
  dial.setAttribute('tabindex', '0');
  dial.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); setMoment(active + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); setMoment(active - 1); }
  });
  $('.dial-prev').addEventListener('click', () => setMoment(active - 1));
  $('.dial-next').addEventListener('click', () => setMoment(active + 1));
  $('.m-cta').addEventListener('click', () => openForm({ servico: MOMENTS[active].svc }));

  /* ---------------- cartões empilhados ---------------- */
  const cards = $$('.card');
  function stackCards() {
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const st = parseFloat(getComputedStyle(c).top) || 0;
      const d = next.getBoundingClientRect().top - st;
      const p = clamp(1 - d / innerHeight);
      c.style.transform = `scale(${1 - p * 0.06})`;
      c.style.filter = `brightness(${1 - p * 0.4})`;
    });
  }

  /* ---------------- sua semana ---------------- */
  const SUGGEST = { 1: ['quarta'], 2: ['terça', 'quinta'], 3: ['segunda', 'quarta', 'sexta'] };
  const PERIOD = { 'manhã': 'pela manhã', tarde: 'à tarde', noite: 'à noite' };
  const MOD_FORM = { 'Pilates em aparelhos': 'Pilates em aparelhos', Fisioterapia: 'Fisioterapia ortopédica', RPG: 'RPG' };
  const week = { mod: 'Pilates em aparelhos', freq: '2', per: 'manhã', days: [...SUGGEST[2]] };
  const dayBtns = $$('.days button');
  const listJoin = a => a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1];
  const ORDER = dayBtns.map(b => b.dataset.d);
  function routineText() {
    const days = ORDER.filter(d => week.days.includes(d));
    return `${week.mod}, ${days.length}x por semana${days.length ? ': ' + listJoin(days) : ''}, ${PERIOD[week.per]}`;
  }
  function renderWeek() {
    dayBtns.forEach((b, i) => {
      const on = week.days.includes(b.dataset.d);
      if (on && !b.classList.contains('on')) b.querySelector && (b.style.transitionDelay = '0s');
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
    const days = ORDER.filter(d => week.days.includes(d));
    $('.week-sum').innerHTML = days.length
      ? `<em>${week.mod}</em>, ${days.length}x por semana: ${listJoin(days)}, ${PERIOD[week.per]}.`
      : 'Escolha pelo menos um dia.';
    $$('.chips[data-group="freq"] .chip').forEach(c => c.classList.toggle('is-on', +c.dataset.v === days.length));
  }
  $$('.chips').forEach(group => group.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    const g = group.dataset.group;
    $$('.chip', group).forEach(x => x.classList.toggle('is-on', x === c));
    if (g === 'freq') {
      week.days = [];
      renderWeek();
      SUGGEST[c.dataset.v].forEach((d, k) => setTimeout(() => { week.days.push(d); renderWeek(); }, 120 + k * 140));
      return;
    }
    week[g] = c.dataset.v; renderWeek();
  }));
  dayBtns.forEach(b => b.addEventListener('click', () => {
    const d = b.dataset.d;
    week.days = week.days.includes(d) ? week.days.filter(x => x !== d) : [...week.days, d];
    renderWeek();
  }));
  renderWeek();
  $('.week-cta').addEventListener('click', () => openForm({
    servico: MOD_FORM[week.mod],
    periodo: week.per.charAt(0).toUpperCase() + week.per.slice(1),
    rotina: week.days.length ? routineText() : ''
  }));

  /* ---------------- cartas ---------------- */
  const reader = $('.reader'); let openEnv = null;
  $$('.env').forEach(env => env.addEventListener('click', () => {
    const L = LETTERS[+env.dataset.letter];
    env.classList.add('is-open'); openEnv = env;
    $('#readerTitle').textContent = L.title;
    $('.reader-body').innerHTML = L.body.map(p => `<p>${p}</p>`).join('');
    setTimeout(() => openLayer(reader), reduce ? 0 : 650);
  }));
  const closeReaderEnv = () => { if (openEnv) { const e = openEnv; setTimeout(() => e.classList.remove('is-open'), 300); openEnv = null; } };
  $$('[data-close]', reader).forEach(b => b.addEventListener('click', closeReaderEnv));
  addEventListener('keydown', e => { if (e.key === 'Escape') closeReaderEnv(); });
  $('.reader-cta').addEventListener('click', () => { closeLayer(reader); closeReaderEnv(); openForm({}); });

  /* ---------------- formulário de qualificação ---------------- */
  const modal = $('.modal'), form = $('.f'), steps = $$('.f-step', form);
  const nav = $('.f-nav'), next = $('.f-next'), back = $('.f-back'), bar = $('.f-progress span');
  let step = 1, extra = {}, lastUrl = '';
  const TOTAL = 4;

  function showStep(n) {
    step = n;
    steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    nav.classList.toggle('is-first', n === 1);
    nav.classList.toggle('is-hidden', n > TOTAL);
    next.textContent = n === TOTAL ? 'Enviar pelo WhatsApp' : 'Continuar';
    bar.style.width = `${Math.min(n, TOTAL + 1) / (TOTAL + 1) * 100 + (n > TOTAL ? 0 : 0)}%`;
    if (n > TOTAL) bar.style.width = '100%';
    $$('.f-err', form).forEach(e => e.textContent = '');
    const first = $(`.f-step[data-step="${n}"] input`, form);
    if (first && modal.classList.contains('is-open')) setTimeout(() => first.focus({ preventScroll: true }), 60);
  }
  function err(msg) { $(`.f-step[data-step="${step}"] .f-err`, form).textContent = msg; }
  function val(name) { const el = form.elements[name]; return el ? (el.value || '').trim() : ''; }
  function checked(name) { const el = $(`input[name="${name}"]:checked`, form); return el ? el.value : ''; }

  function validate() {
    if (step === 1) {
      if (val('nome').length < 2) { err('Escreva seu nome para continuarmos.'); form.elements.nome.focus(); return false; }
      if (val('fone').replace(/\D/g, '').length < 10) { err('Informe um WhatsApp com DDD, por exemplo (61) 98888-7777.'); form.elements.fone.focus(); return false; }
    }
    if (step === 2 && !checked('servico')) { err('Escolha uma opção. Se tiver dúvida, marque “Ainda não sei”.'); return false; }
    if (step === 3 && !checked('momento')) { err('Escolha a opção que mais combina com você hoje.'); return false; }
    if (step === 4) {
      if (!checked('periodo')) { err('Escolha o melhor período para você.'); return false; }
      if (!checked('experiencia')) { err('Conte se já fez Pilates antes.'); return false; }
    }
    return true;
  }

  function buildMessage() {
    const lines = [
      'Olá, Santé Corps! Vim pelo site e quero agendar uma avaliação.',
      '',
      `Nome: ${val('nome')}`,
      `WhatsApp: ${val('fone')}`,
      `Procuro: ${checked('servico')}`,
      `Meu momento: ${checked('momento')}`,
      `Melhor período: ${checked('periodo')}`,
      `Pilates: ${checked('experiencia')}`
    ];
    if (extra.rotina) lines.push(`Rotina que montei no site: ${extra.rotina}`);
    return lines.join('\n');
  }

  next.addEventListener('click', () => {
    if (!validate()) return;
    if (step < TOTAL) { showStep(step + 1); return; }
    lastUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    window.open(lastUrl, '_blank', 'noopener');
    $('.done-title').textContent = `Tudo certo, ${val('nome').split(' ')[0]}!`;
    showStep(TOTAL + 1);
  });
  back.addEventListener('click', () => step > 1 && showStep(step - 1));
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'radio') { e.preventDefault(); next.click(); } });

  // avança sozinho ao escolher nas etapas de opção única
  $$('.f-step[data-step="2"] input, .f-step[data-step="3"] input', form).forEach(r =>
    r.addEventListener('change', () => setTimeout(() => { if (validate()) showStep(step + 1); }, 320)));

  // máscara de telefone
  form.elements.fone.addEventListener('input', e => {
    let d = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (d.length > 6) d = d.length > 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    else if (d.length > 2) d = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    else if (d.length) d = `(${d}`;
    e.target.value = d;
  });

  $('.js-wa-again').addEventListener('click', () => { if (lastUrl) window.open(lastUrl, '_blank', 'noopener'); });
  $('.js-restart').addEventListener('click', () => { form.reset(); extra = {}; showStep(1); });

  function openForm(preset = {}) {
    if (step > TOTAL) { form.reset(); extra = {}; }
    extra.rotina = preset.rotina || extra.rotina || '';
    ['servico', 'periodo'].forEach(k => {
      if (!preset[k]) return;
      const r = $(`input[name="${k}"][value="${preset[k]}"]`, form);
      if (r) r.checked = true;
    });
    showStep(1);
    openLayer(modal);
  }
  $$('.js-open-form').forEach(b => b.addEventListener('click', () => { setMenu(false); openForm(); }));

  /* ---------------- laço de rolagem ---------------- */
  let ticking = false;
  function onScroll() {
    const y = scrollY;
    top.classList.toggle('is-solid', y > 40);
    top.classList.toggle('is-hidden', y > 600 && y > lastY && !menu.classList.contains('is-open'));
    lastY = y;
    drawThread(); paintWords(); moveGhosts(); moveAtelier(); stackCards();
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  let rT;
  function layout() { sizeAtelier(); buildThread(); onScroll(); }
  addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(layout, 150); });
  addEventListener('load', layout);
  document.fonts && document.fonts.ready.then(layout);
  new ResizeObserver(() => { clearTimeout(rT); rT = setTimeout(layout, 200); }).observe(document.querySelector('main'));
  layout();
})();
