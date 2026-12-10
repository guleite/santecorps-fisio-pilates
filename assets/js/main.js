/* Santé Corps — proposta v2 "L'Écrin" */
(() => {
  'use strict';

  const WA = '556132742009';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------------- topo ---------------- */
  const bar = $('.bar'), nav = $('#nav'), burger = $('.burger');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    bar.classList.toggle('is-hidden', y > 500 && y > lastY && !nav.classList.contains('is-open'));
    bar.classList.toggle('is-scrolled', y > 20);
    lastY = y;
  }, { passive: true });
  const setNav = open => { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setNav(false)));

  /* ---------------- revelação das caixas ---------------- */
  const heroBoxes = $$('.hero > *');
  heroBoxes.forEach((b, i) => { b.classList.add('rv'); b.style.transitionDelay = (0.08 + i * 0.09) + 's'; });
  requestAnimationFrame(() => setTimeout(() => {
    document.body.classList.add('is-ready');
    heroBoxes.forEach(b => b.classList.add('in'));
  }, 60));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.sec-head, .flip, .c-help, .v-list, .v-img, .v-copy, .sv-head, .story, .tri-img, .tri-copy, .cmp-head, .seg, .cmp-cell, .ig, .faq details, .k-map, .k-info, .k-cta, .foot-in').forEach((b, i) => {
    b.classList.add('rv');
    b.style.transitionDelay = ((i % 4) * 0.06) + 's';
    io.observe(b);
  });

  /* ---------------- letreiro de palhetas ---------------- */
  const WORDS = ['sua coluna', 'gestantes', 'atletas', 'seu ombro', 'sua postura', 'envelhecer', 'o seu joelho'];
  const N = Math.max(...WORDS.map(w => w.length));
  const CHARS = 'abcdefghijlmnopqrstuvxzáéô';
  const flap = $('.flap');
  const cells = Array.from({ length: N }, () => {
    const c = document.createElement('span'); c.className = 'cell blank'; c.setAttribute('aria-hidden', 'true');
    flap.appendChild(c); return c;
  });
  const live = document.createElement('span'); live.className = 'sr'; flap.appendChild(live);
  async function setCell(c, ch) {
    if (c.textContent === ch) return;
    if (!reduce && ch !== ' ') {
      const spins = 3 + Math.floor(Math.random() * 4);
      for (let k = 0; k < spins; k++) {
        c.classList.remove('blank', 'tick'); void c.offsetWidth; c.classList.add('tick');
        c.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
        await wait(70);
      }
    }
    c.classList.remove('tick'); void c.offsetWidth; c.classList.add('tick');
    c.textContent = ch === ' ' ? '' : ch;
    c.classList.toggle('blank', ch === ' ');
  }
  let wi = 0;
  async function showWord() {
    const w = WORDS[wi].padEnd(N, ' ');
    live.textContent = WORDS[wi];
    await Promise.all(cells.map((c, i) => wait(i * 40).then(() => setCell(c, w[i]))));
    wi = (wi + 1) % WORDS.length;
    setTimeout(showWord, 2600);
  }
  setTimeout(showWord, 700);

  /* ---------------- faixa de fotos do herói ---------------- */
  const stripImgs = $$('.strip img'), stripDots = $$('.strip-dots i'), stripCap = $('.strip-cap');
  const STRIP_CAPS = ['Pilates em aparelhos', 'Turmas reduzidas', 'Reabilitação de ombro', 'Pilates gestante', 'RPG e postura'];
  let si = 0;
  setInterval(() => {
    stripImgs[si].classList.remove('on'); stripDots[si].classList.remove('on');
    si = (si + 1) % stripImgs.length;
    stripImgs[si].classList.add('on'); stripDots[si].classList.add('on');
    stripCap.textContent = STRIP_CAPS[si];
  }, 3200);

  /* ---------------- cartões que viram ---------------- */
  $$('.flip').forEach(card => {
    const btn = $('.flip-in', card);
    btn.addEventListener('click', e => {
      if (card.classList.contains('is-flipped') && e.target.closest('.b-go')) {
        openForm({ servico: card.dataset.svc });
        return;
      }
      const open = !card.classList.contains('is-flipped');
      $$('.flip.is-flipped').forEach(o => { if (o !== card) { o.classList.remove('is-flipped'); $('.flip-in', o).setAttribute('aria-expanded', 'false'); } });
      card.classList.toggle('is-flipped', open);
      btn.setAttribute('aria-expanded', open);
    });
  });

  /* ---------------- vitrine de aparelhos ---------------- */
  const APPS = [
    { t: 'Reformer', img: 'assets/img/pilates.jpg', alt: 'Reformer no estúdio',
      p: 'O carrinho desliza sobre trilhos e as molas dão a resistência. Trabalha força e alinhamento com o corpo apoiado, por isso é a porta de entrada de quem chega com dor.',
      c: ['Molas ajustáveis', 'Corpo apoiado', 'Bom para começar'] },
    { t: 'Cadillac', img: 'assets/img/studio2.jpg', alt: 'Cadillac com trapézio e barras',
      p: 'Uma mesa com estrutura alta, trapézio e barras. Permite exercícios suspensos e alongamentos assistidos, com segurança para coluna e quadril.',
      c: ['Trapézio e barras', 'Exercícios suspensos', 'Mobilidade'] },
    { t: 'Chair', img: 'assets/img/detalhe.jpg', alt: 'Exercício de força com faixa',
      p: 'Compacta e exigente. O pedal com molas desafia equilíbrio, força de pernas e estabilidade do tronco, muito usado na fase final da reabilitação.',
      c: ['Pedal com molas', 'Equilíbrio', 'Fase final de reabilitação'] },
    { t: 'Barrel', img: 'assets/img/studio.jpg', alt: 'Aparelhos de madeira no estúdio',
      p: 'A curva do barril acompanha a coluna e abre o peito. Com a escada, vira apoio para alongar a cadeia posterior e fortalecer o centro do corpo.',
      c: ['Escada e barril', 'Abre o peito', 'Cadeia posterior'] }
  ];
  const vImg = $('.v-img img'), vCopy = $('.v-copy');
  function setApp(i, anim = true) {
    const a = APPS[i];
    $$('.v-tab').forEach((t, k) => { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', k === i); });
    const apply = () => {
      vImg.src = a.img; vImg.alt = a.alt;
      $('.v-title').textContent = a.t; $('.v-text').textContent = a.p;
      $('.v-chips').innerHTML = a.c.map(x => `<li>${x}</li>`).join('');
      vImg.classList.remove('swap'); vCopy.classList.remove('swap');
    };
    if (!anim) return apply();
    vImg.classList.add('swap'); vCopy.classList.add('swap');
    setTimeout(apply, 320);
  }
  $$('.v-tab').forEach(t => t.addEventListener('click', () => setApp(+t.dataset.i)));
  setApp(0, false);

  /* ---------------- primeira visita (stories) ---------------- */
  const STORY = [
    { t: 'Uma conversa antes de tudo', img: 'assets/img/lombar.jpg',
      p: 'Pelo WhatsApp você conta o que sente e o que procura. A recepção sugere o melhor horário para a sua avaliação.' },
    { t: 'Avaliação', img: 'assets/img/manifesto.jpg',
      p: 'Histórico, exames, postura e movimento. O fisioterapeuta entende a causa da queixa antes de propor qualquer exercício.' },
    { t: 'Plano e aulas', img: 'assets/img/pilates.jpg',
      p: 'Você recebe um plano com o cuidado indicado e a frequência ideal. As aulas acontecem em turmas reduzidas, com acompanhamento de perto.' },
    { t: 'Reavaliação', img: 'assets/img/fisioterapia.jpg',
      p: 'De tempos em tempos medimos a evolução e ajustamos o plano. Você vê o progresso, além de sentir.' }
  ];
  const story = $('.story'), bars = $$('.story-bars button'), sImg = $('.story-img img'), sCopy = $('.story-copy');
  const DUR = 6500;
  let st = 0, stStart = 0, stPaused = false, stVisible = false, stElapsed = 0;
  function setStory(i) {
    st = (i + STORY.length) % STORY.length; stElapsed = 0; stStart = performance.now();
    bars.forEach((b, k) => { $('i', b).style.setProperty('--p', k < st ? 1 : 0); b.setAttribute('aria-selected', k === st); });
    sImg.classList.add('swap'); sCopy.classList.add('swap');
    setTimeout(() => {
      const s = STORY[st];
      sImg.src = s.img; $('.story-n').textContent = `${st + 1} de ${STORY.length}`;
      $('.story-t').textContent = s.t; $('.story-p').textContent = s.p;
      sImg.classList.remove('swap'); sCopy.classList.remove('swap');
    }, 280);
  }
  bars.forEach((b, k) => b.addEventListener('click', () => setStory(k)));
  $('.s-prev').addEventListener('click', () => setStory(st - 1));
  $('.s-next').addEventListener('click', () => setStory(st + 1));
  story.addEventListener('keydown', e => { if (e.key === 'ArrowRight') setStory(st + 1); if (e.key === 'ArrowLeft') setStory(st - 1); });
  let tx = null;
  story.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  story.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) setStory(st + (dx < 0 ? 1 : -1)); tx = null; });
  story.addEventListener('mouseenter', () => { stPaused = true; stElapsed += performance.now() - stStart; });
  story.addEventListener('mouseleave', () => { stPaused = false; stStart = performance.now(); });
  new IntersectionObserver(es => { stVisible = es[0].isIntersecting; stStart = performance.now(); }, { threshold: 0.3 }).observe(story);
  (function tickStory(now) {
    if (!stPaused && stVisible && !reduce) {
      const p = Math.min(1, (stElapsed + now - stStart) / DUR);
      $('i', bars[st]).style.setProperty('--p', p);
      if (p >= 1) setStory(st + 1);
    }
    requestAnimationFrame(tickStory);
  })(performance.now());
  setStory(0);

  /* ---------------- gestantes ---------------- */
  const TRI = [
    { t: 'Adaptação e respiração', p: 'Fase de cuidado e consciência corporal. Exercícios leves, respiração e ativação do assoalho pélvico, respeitando enjoos e cansaço.', l: ['Respiração', 'Assoalho pélvico', 'Postura'] },
    { t: 'Força e estabilidade', p: 'Com mais disposição, trabalhamos pernas, costas e estabilidade do quadril para sustentar o crescimento da barriga.', l: ['Fortalecimento', 'Quadril estável', 'Alívio lombar'] },
    { t: 'Conforto e preparo para o parto', p: 'Mobilidade da pelve, alongamentos e posições confortáveis, com foco em aliviar a lombar e preparar o corpo para o parto.', l: ['Mobilidade pélvica', 'Relaxamento', 'Preparo para o parto'] },
    { t: 'Recuperar o centro', p: 'Depois da liberação médica, retomamos abdômen e assoalho pélvico com cuidado, para voltar à rotina com força.', l: ['Abdômen', 'Assoalho pélvico', 'Retorno gradual'] }
  ];
  const triIn = $('.tri-input'), triOut = $('.tri-out'), ticks = $$('.tri-ticks span');
  let triCur = -1;
  function setTri(i) {
    triIn.style.setProperty('--fill', (i / 3 * 100) + '%');
    ticks.forEach((t, k) => t.classList.toggle('on', k === i));
    if (i === triCur) return;
    triCur = i;
    triOut.classList.add('swap');
    setTimeout(() => {
      const d = TRI[i];
      $('.tri-t').textContent = d.t; $('.tri-p').textContent = d.p;
      $('.tri-list').innerHTML = d.l.map(x => `<li>${x}</li>`).join('');
      triOut.classList.remove('swap');
    }, triCur === -1 ? 0 : 200);
  }
  triIn.addEventListener('input', () => setTri(+triIn.value));
  ticks.forEach((t, k) => { t.style.cursor = 'pointer'; t.addEventListener('click', () => { triIn.value = k; setTri(k); }); });
  setTri(0);
  $('.js-tri-cta').addEventListener('click', () => openForm({ servico: 'Pilates para gestantes', momento: 'Estou gestante' }));

  /* ---------------- comparador ---------------- */
  const CMP = {
    pilates: { obj: 'Fortalecer e dar controle ao movimento.', como: 'Exercícios dinâmicos em aparelhos com molas, em turmas reduzidas.', ideal: 'Prevenção, postura, manutenção após a fisioterapia e gestantes.', ritmo: 'Geralmente 2 a 3 vezes por semana, como rotina.' },
    rpg: { obj: 'Corrigir a causa postural da dor.', como: 'Posturas mantidas e progressivas, com correções manuais do fisioterapeuta.', ideal: 'Dor no pescoço e na lombar, escoliose, hérnia e encurtamentos.', ritmo: 'Geralmente 1 a 2 vezes por semana, definido na avaliação.' },
    fisio: { obj: 'Tratar dor, lesão ou pós-operatório.', como: 'Terapia manual, recursos para dor e exercícios terapêuticos.', ideal: 'Lesões, dores agudas, pós-cirurgia e retorno ao esporte.', ritmo: 'Varia conforme a fase do tratamento, definido na avaliação.' }
  };
  const seg = $('.seg'), pill = $('.seg-pill'), grid = $('.cmp-grid');
  function setCmp(k, anim = true) {
    const btns = $$('button', seg); const b = btns.find(x => x.dataset.k === k);
    btns.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    pill.style.width = b.offsetWidth + 'px';
    pill.style.transform = `translateX(${b.offsetLeft - 4}px)`;
    const apply = () => { $$('dd', grid).forEach(d => d.textContent = CMP[k][d.dataset.f]); grid.classList.remove('swap'); };
    if (!anim) return apply();
    grid.classList.add('swap'); setTimeout(apply, 250);
  }
  $$('button', seg).forEach(b => b.addEventListener('click', () => setCmp(b.dataset.k)));
  setCmp('pilates', false);
  addEventListener('resize', () => setCmp($('.seg .is-on').dataset.k, false));
  document.fonts && document.fonts.ready.then(() => setCmp($('.seg .is-on').dataset.k, false));

  /* ---------------- formulário ---------------- */
  const modal = $('.modal'), form = $('.f'), steps = $$('.f-step', form);
  const nav2 = $('.f-nav'), next = $('.f-next'), back = $('.f-back'), err = $('.f-err');
  const TOTAL = 4;
  let step = 1, lastUrl = '', lastFocus = null;

  const val = n => (form.elements[n]?.value || '').trim();
  const chk = n => $(`input[name="${n}"]:checked`, form)?.value || '';
  function sum(key, text) {
    const li = $(`.sum li[data-s="${key}"]`); if (!li) return;
    const b = $('b', li), v = text || '—';
    if (b.textContent === v) return;
    b.textContent = v; li.classList.toggle('fill', !!text);
    li.classList.remove('pop'); void li.offsetWidth; li.classList.add('pop');
  }
  function refreshSum() {
    sum('nome', val('nome')); sum('servico', chk('servico')); sum('momento', chk('momento'));
    const per = chk('periodo'), exp = chk('exp');
    sum('periodo', per ? per + (exp ? `, ${exp.toLowerCase()} Pilates` : '') : '');
  }
  function showStep(n) {
    step = n;
    steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    nav2.classList.toggle('is-first', n === 1);
    nav2.classList.toggle('is-hidden', n > TOTAL);
    next.textContent = n === TOTAL ? 'Enviar pelo WhatsApp' : 'Continuar';
    $$('.m-steps i').forEach((i, k) => i.classList.toggle('on', k < Math.min(n, TOTAL) || n > TOTAL));
    err.textContent = '';
    const first = $(`.f-step[data-step="${n}"] input`, form);
    if (first && modal.classList.contains('is-open') && first.type !== 'radio') setTimeout(() => first.focus({ preventScroll: true }), 60);
  }
  function validate() {
    if (step === 1) {
      if (val('nome').length < 2) { err.textContent = 'Escreva seu nome para continuar.'; form.elements.nome.focus(); return false; }
      if (val('fone').replace(/\D/g, '').length < 10) { err.textContent = 'Informe um WhatsApp com DDD, por exemplo (61) 98888-7777.'; form.elements.fone.focus(); return false; }
    }
    if (step === 2 && !chk('servico')) { err.textContent = 'Escolha uma opção. Se tiver dúvida, marque “Ainda não sei”.'; return false; }
    if (step === 3 && !chk('momento')) { err.textContent = 'Escolha a opção que mais combina com você hoje.'; return false; }
    if (step === 4 && (!chk('periodo') || !chk('exp'))) { err.textContent = 'Escolha o período e conte se já fez Pilates.'; return false; }
    return true;
  }
  function message() {
    return [
      'Olá, Santé Corps! Vim pelo site e quero agendar uma avaliação.', '',
      `Nome: ${val('nome')}`, `WhatsApp: ${val('fone')}`, `Cuidado: ${chk('servico')}`,
      `Momento: ${chk('momento')}`, `Melhor período: ${chk('periodo')}`, `Pilates: ${chk('exp')}`
    ].join('\n');
  }
  next.addEventListener('click', () => {
    if (!validate()) return;
    if (step < TOTAL) return showStep(step + 1);
    lastUrl = `https://wa.me/${WA}?text=${encodeURIComponent(message())}`;
    window.open(lastUrl, '_blank', 'noopener');
    $('.done-t').textContent = `Tudo certo, ${val('nome').split(' ')[0]}!`;
    showStep(TOTAL + 1);
  });
  back.addEventListener('click', () => step > 1 && showStep(step - 1));
  form.addEventListener('submit', e => e.preventDefault());
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input[type="text"],input[type="tel"]')) { e.preventDefault(); next.click(); } });
  form.addEventListener('input', refreshSum);
  form.addEventListener('change', e => {
    refreshSum();
    if (e.target.type === 'radio' && (step === 2 || step === 3)) setTimeout(() => { if (validate()) showStep(step + 1); }, 300);
  });
  form.elements.fone.addEventListener('input', e => {
    let d = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (d.length > 6) d = d.length > 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    else if (d.length > 2) d = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    else if (d.length) d = `(${d}`;
    e.target.value = d;
  });
  $('.js-again').addEventListener('click', () => lastUrl && window.open(lastUrl, '_blank', 'noopener'));
  $('.js-restart').addEventListener('click', () => { form.reset(); refreshSum(); showStep(1); });

  function openForm(preset = {}) {
    if (step > TOTAL) form.reset();
    Object.entries(preset).forEach(([k, v]) => { const r = $(`input[name="${k}"][value="${v}"]`, form); if (r) r.checked = true; });
    refreshSum(); showStep(1);
    lastFocus = document.activeElement;
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked'); setNav(false);
    setTimeout(() => form.elements.nome.focus({ preventScroll: true }), 300);
  }
  function closeForm() {
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeForm));
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (modal.classList.contains('is-open')) closeForm(); else setNav(false); } });
  $$('.js-open-form').forEach(b => b.addEventListener('click', () => openForm()));
})();
