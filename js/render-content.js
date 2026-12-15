// Fills the page from data/*.js. Loaded before the section scripts so their
// measurements see the rendered content.
import { PROFILE, SOCIAL_LINKS } from '../data/profile.js';
import { EXPERIENCE, EXPERIENCE_INTRO, EXPERIENCE_TICKERS } from '../data/experience.js';
import { SKILL_GROUPS } from '../data/skills.js';
import { PROJECTS } from '../data/projects.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// "Nov 2022 — Apr 2026" -> "2022 — 2026"; "Jul 2026 — Present" -> "2026 — Now"
const bgYears = (period) => {
  const [start, end] = period.match(/\d{4}/g) || [];
  return /present/i.test(period) ? `${start} — Now` : start === end || !end ? start : `${start} — ${end}`;
};
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const SOCIAL_ICONS = {
  linkedin: '<svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
  github: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>',
  email: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>'
};

function renderProfile() {
  $$('[data-profile]').forEach((el) => { el.textContent = PROFILE[el.dataset.profile]; });

  $$('[data-email]').forEach((el) => {
    el.href = `mailto:${PROFILE.email}`;
    if (el.dataset.email === 'text') el.textContent = PROFILE.email;
  });
  const form = $('#contact-form');
  if (form) form.dataset.recipient = PROFILE.email;

  $$('[data-resume]').forEach((el) => {
    el.href = PROFILE.resume.file;
    if (el.dataset.resume === 'download') el.setAttribute('download', PROFILE.resume.downloadName);
  });

  if (PROFILE.photo) {
    const img = $('#hero-photo');
    img.src = PROFILE.photo;
    img.alt = `${PROFILE.name}, ${PROFILE.role}`;
    img.closest('[data-hero-photo]').classList.replace('hidden', 'flex');
    $('[data-hero-monogram]').classList.add('hidden');
  }

  const header = $('#header-socials');
  if (header) {
    header.insertAdjacentHTML('afterbegin', SOCIAL_LINKS.map((s) => `
      <a class="w-11 h-11 md:w-9 md:h-9 lg:w-8 lg:h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 transition text-neutral-700 hover:text-black" href="${esc(s.href)}" target="_blank" rel="noopener" title="${esc(s.label)}" aria-label="${esc(s.label)}">
        ${SOCIAL_ICONS[s.icon] || ''}
      </a>`).join(''));
  }

  const drawer = $('#drawer-socials');
  if (drawer) {
    drawer.innerHTML = SOCIAL_LINKS.map((s) =>
      `<a class="py-3 text-xs font-semibold tracking-widest uppercase text-neutral-600 hover:text-black underline-offset-4 hover:underline" href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('');
  }
}

// "Let's Talk" contact hive (see .talk-hive in css/main.css). Center: opens the contact form.
// Around it, clockwise from the top: profiles, résumé, email, CV download, location.
// Résumé and email links get their href from renderProfile (data-resume / data-email).
const HEX_ICONS = {
  resume: '<svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" stroke-linejoin="round"/><path d="M14 3v5h5M9 13h6M9 17h4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  download: '<svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  location: '<svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
};
// Directions of the six outer hexagons (flat-top honeycomb): top, upper-right, lower-right, bottom, lower-left, upper-left
const HEX_DIRS = [[0, -1], [0.866, -0.5], [0.866, 0.5], [0, 1], [-0.866, 0.5], [-0.866, -0.5]];
// Rounded hexagon: a thick round-joined outline under a slightly thinner fill leaves a rounded border.
// Each hexagon has its own gradient id; its colours come from --tint in CSS.
const HEX_POINTS = '54,8 146,8 191,87 146,166 54,166 9,87';
const hexShape = (id) => `<svg class="hex-shape" viewBox="0 0 200 174" preserveAspectRatio="none" aria-hidden="true">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="hex-stop-top"/><stop offset="1" class="hex-stop-bottom"/></linearGradient></defs>
  <polygon class="hex-border" points="${HEX_POINTS}"/>
  <polygon class="hex-base" points="${HEX_POINTS}"/>
  <polygon class="hex-tint" points="${HEX_POINTS}" fill="url(#${id})" stroke="url(#${id})"/>
</svg>`;
// Tints as "R G B": LinkedIn blue, GitHub green, résumé violet, email pink, CV amber, location slate
const HEX_TINTS = { linkedin: '96 165 250', github: '74 222 128', resume: '167 139 250', email: '244 114 182', cv: '251 191 36', location: '148 163 184' };

function renderTalk() {
  const hive = $('#talk-hive');
  if (!hive) return;
  const social = (key) => SOCIAL_LINKS.find((l) => l.icon === key);
  const [city, country] = PROFILE.location.split(',').map((t) => t.trim());
  const linkedin = social('linkedin');
  const github = social('github');

  // [tag, attributes, icon, value, label, tint]
  const outer = [
    linkedin && ['a', `href="${esc(linkedin.href)}" target="_blank" rel="noopener"`, SOCIAL_ICONS.linkedin, 'LinkedIn', "Let's connect", HEX_TINTS.linkedin],
    github && ['a', `href="${esc(github.href)}" target="_blank" rel="noopener"`, SOCIAL_ICONS.github, 'GitHub', 'See my code', HEX_TINTS.github],
    ['a', 'data-resume="view" href="#" target="_blank" rel="noopener"', HEX_ICONS.resume, 'Résumé', 'View PDF ↗', HEX_TINTS.resume],
    ['a', 'data-email href="#"', SOCIAL_ICONS.email, 'Email', 'Write to me', HEX_TINTS.email],
    ['a', 'data-resume="download" href="#"', HEX_ICONS.download, 'CV', 'Download ↓', HEX_TINTS.cv],
    ['div', '', HEX_ICONS.location, city, country || '', HEX_TINTS.location]
  ].filter(Boolean).slice(0, HEX_DIRS.length);

  hive.insertAdjacentHTML('beforeend', `
    <button type="button" class="hex hex-center" style="--i:0" onclick="openContactModal()" aria-label="Let's talk: open the contact form">
      ${hexShape('hex-grad-0')}
      <span class="hex-value">Let's talk</span>
      <span class="hex-label">Start a conversation</span>
      <span class="hex-pill">Contact me</span>
    </button>
    ${outer.map(([tag, attrs, icon, value, label, tint], i) => `
    <${tag} class="hex" style="--mx:${HEX_DIRS[i][0]};--my:${HEX_DIRS[i][1]};--i:${i + 1};--tint:${tint}" ${attrs}>
      ${hexShape(`hex-grad-${i + 1}`)}
      <span class="hex-icon">${icon}</span>
      <span class="hex-value">${esc(value)}</span>
      <span class="hex-label">${esc(label)}</span>
    </${tag}>`).join('')}`);

  // Pop in from the center the first time the hive scrolls into view.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  hive.classList.add('is-waiting', 'is-entering');
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    requestAnimationFrame(() => hive.classList.remove('is-waiting'));
    setTimeout(() => hive.classList.remove('is-entering'), 1200);
  }, { threshold: 0.35 });
  io.observe(hive);
}

function renderExperience() {
  const stage = $('#exp-horizontal-stage');
  const section = $('#experience');
  if (!stage || !section) return;

  const intro = `
    <div class="exp-panel flex-shrink-0 w-[95vw] md:w-[85vw] px-8 md:px-16 lg:px-24 flex flex-col justify-center">
      <div class="max-w-3xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] text-[10px] font-semibold tracking-widest uppercase text-neutral-300 mb-6">
          <span>${esc(EXPERIENCE_INTRO.eyebrow)}</span>
        </div>
        <h2 class="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-[0.88] mb-8">
          ${EXPERIENCE_INTRO.title.map(esc).join('<br>')}
        </h2>
        <p class="text-base sm:text-lg md:text-xl text-neutral-300 leading-relaxed max-w-xl font-normal">
          ${esc(EXPERIENCE_INTRO.summary)}
        </p>
      </div>
    </div>`;

  const chapters = EXPERIENCE.map((c) => `
    <div class="exp-panel relative flex-shrink-0 w-[100vw] px-6 sm:px-8 md:px-16 lg:px-24 flex flex-col justify-center">
      <div class="exp-date-bg absolute -top-8 right-12 md:right-28 text-[12vw] md:text-[14vw] font-black uppercase text-white/[0.04] tracking-tighter select-none pointer-events-none will-change-transform whitespace-nowrap" data-parallax-factor="0.15" aria-hidden="true">
        ${esc(bgYears(c.period))}
      </div>
      <div class="relative z-10 max-w-4xl">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-4">
          <span class="text-xs font-semibold tracking-widest uppercase text-neutral-400">${esc(c.period)}</span>
          <span class="hidden sm:block h-[1px] w-12 bg-white/20"></span>
          <span class="text-xs font-bold tracking-widest uppercase text-white">${esc(c.org)}</span>
          <span class="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full border border-white/20 text-[10px] font-semibold uppercase text-neutral-300">${esc(c.badge)}</span>
        </div>
        <h3 class="text-[2.5rem] sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.92] mb-5 md:mb-6">
          ${c.title.map(esc).join('<br>')}
        </h3>
        <p class="text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-6 md:mb-8">${esc(c.summary)}</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-5 md:pt-6 border-t border-white/10 max-w-3xl">
          ${c.highlights.map((h) => `
          <div>
            <div class="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5">${esc(h.label)}</div>
            <div class="text-xs sm:text-sm text-neutral-200 font-medium leading-snug">${esc(h.text)}</div>
          </div>`).join('')}
        </div>
      </div>
    </div>`).join('');

  stage.innerHTML = intro + chapters;
  stage.style.width = 'max-content';
  // Keep roughly the original scroll pace (about 0.95vh of scroll per 1vw of travel).
  const travelVw = 85 + 100 * EXPERIENCE.length - 100;
  section.style.height = `${Math.round(100 + 0.95 * travelVw)}vh`;

  $('#exp-ticker-top').textContent = `${EXPERIENCE_TICKERS.top}   ${EXPERIENCE_TICKERS.top}   `;
  $('#exp-ticker-bottom').textContent = `${EXPERIENCE_TICKERS.bottom}   ${EXPERIENCE_TICKERS.bottom}   `;
  $('#exp-hud-phase').textContent = EXPERIENCE_INTRO.eyebrow;
  $('#exp-hud-phase').dataset.introLabel = EXPERIENCE_INTRO.eyebrow;

  $('#exp-jump-bar').innerHTML = EXPERIENCE.map((c, i) => `
    <button type="button" class="exp-jump-btn text-[10px] sm:text-[11px] font-bold tracking-wider sm:tracking-widest uppercase px-2 sm:px-3 py-2 sm:py-1 rounded-md border border-white/5 text-neutral-500 hover:text-white transition-all hover:border-white/20" data-panel="${i + 1}" data-phase="${esc(c.org)}">
      ${esc(c.jumpLabel)}
    </button>`).join('');
}

// Bento layout by position: on lg (6 columns) cards 1, 2, 6, 7 are wide (3 cols) and 3–5 narrow (2 cols);
// on md (2 columns) the first card spans both, so 7 cards fill even rows.
const PROJECT_SPANS = ['md:col-span-2 lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3'];
const MAX_CARD_TOOLS = 4;

function renderProjects() {
  const grid = $('#projects-grid');
  if (!grid) return;
  const count = $('#projects-count');
  if (count) count.textContent = String(PROJECTS.length).padStart(2, '0');

  grid.innerHTML = PROJECTS.map((p, i) => {
    const tools = p.tools || [];
    const shown = tools.slice(0, MAX_CARD_TOOLS);
    const extra = tools.length - shown.length;
    return `
    <article class="${PROJECT_SPANS[i] || 'lg:col-span-2'}">
      <button type="button" data-project="${i}" class="project-card group w-full h-full text-left flex flex-col rounded-[28px] border border-neutral-200 bg-white overflow-hidden transition-[transform,border-color,box-shadow] duration-500 md:hover:-translate-y-1 hover:border-neutral-900 md:hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black" aria-label="${esc(p.title)}: open case study">
        <div class="relative w-full aspect-[16/10] overflow-hidden bg-[#0D0D0D]">
          <img src="${esc(p.src)}" alt="${esc(p.alt || '')}" width="1600" height="1000" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          ${p.kind ? `<span class="absolute top-3 right-3 sm:top-4 sm:right-4 px-3 py-1.5 rounded-full bg-white/95 text-[10px] font-bold tracking-widest uppercase text-neutral-900">${esc(p.kind)}</span>` : ''}
        </div>
        <div class="flex flex-col flex-1 gap-3 p-5 sm:p-6">
          <div class="flex items-center gap-3 text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-neutral-400 min-w-0">
            <span class="text-neutral-900 font-bold">${String(i + 1).padStart(2, '0')}</span>
            <span class="h-px w-6 bg-neutral-300 shrink-0"></span>
            <span class="truncate">${esc(p.category || '')}</span>
          </div>
          <h3 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-neutral-900 leading-tight">${esc(p.title)}</h3>
          <p class="text-sm text-neutral-600 leading-relaxed">${esc(p.subtitle || '')}</p>
          ${shown.length ? `<ul class="flex flex-wrap gap-1.5 pt-1" aria-label="Technologies">
            ${shown.map((t) => `<li class="px-2.5 py-1 rounded-full border border-neutral-200 bg-neutral-50 text-[10px] font-semibold tracking-wider uppercase text-neutral-700">${esc(t)}</li>`).join('')}
            ${extra > 0 ? `<li class="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase text-neutral-500">+${extra}</li>` : ''}
          </ul>` : ''}
          <span class="mt-auto pt-3 flex items-center justify-between text-xs font-bold tracking-widest uppercase text-neutral-900">
            View case study
            <span class="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center transition-colors duration-300 group-hover:bg-black group-hover:border-black group-hover:text-white" aria-hidden="true">
              <svg class="w-4 h-4 -rotate-45" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14m-6-6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </span>
        </div>
      </button>
    </article>`;
  }).join('');

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-project]');
    if (card && window.openProjectModal) window.openProjectModal(PROJECTS[Number(card.dataset.project)]);
  });

  setupProjectCarousel(grid);
}

// Phones only: the grid becomes a stacked card deck (see #projects-grid.is-stack in css/main.css).
// The front card is centered; up to two cards per side sit behind it, smaller and peeking out.
// Swipe or tap a side card to bring it forward; tap the front card to open the case study.
const STACK_QUERY = '(max-width: 767px)';
const STACK_SHIFT = [0, 18, 32]; // % of card width a card at distance 0/1/2 is pushed sideways
const STACK_SCALE = 0.12;        // scale lost per step back
const SWIPE_PX = 40;             // drag distance that counts as a swipe
const AUTO_MS = 5000;            // auto-advance interval

function setupProjectCarousel(grid) {
  const dots = $('#projects-dots');
  const current = $('#projects-current');
  const total = $('#projects-total');
  const cards = [...grid.children];
  if (!dots || cards.length < 2) return;
  const pad = (n) => String(n).padStart(2, '0');
  if (total) total.textContent = pad(cards.length);

  dots.innerHTML = cards.map((_, i) => `
    <button type="button" data-dot="${i}" class="w-6 h-11 flex items-center justify-center" aria-label="Show project ${i + 1} of ${cards.length}">
      <span class="block h-1.5 rounded-full transition-all duration-300"></span>
    </button>`).join('');
  const dotEls = [...dots.querySelectorAll('[data-dot]')];

  const mq = window.matchMedia(STACK_QUERY);
  let active = 0;
  let drag = 0; // fractional card offset while dragging
  let startX = 0, startY = 0, pointerId = null, moved = false, horizontal = null, lastPointer = 0;

  const shiftFor = (a) => (a <= 1 ? STACK_SHIFT[1] * a : STACK_SHIFT[1] + (STACK_SHIFT[2] - STACK_SHIFT[1]) * Math.min(a - 1, 1));

  function paint() {
    cards.forEach((card, i) => {
      const d = i - active + drag;
      const a = Math.abs(d);
      const x = Math.sign(d) * shiftFor(a);
      const scale = 1 - STACK_SCALE * Math.min(a, 2);
      card.style.transform = `translateX(calc(-50% + ${x.toFixed(2)}%)) scale(${scale.toFixed(3)})`;
      card.style.zIndex = String(100 - Math.round(a * 10));
      card.style.opacity = a >= 2.6 ? '0' : String(Math.min(1, 1.6 - 0.45 * a).toFixed(2));
      card.style.filter = a > 0.05 ? `brightness(${(1 - 0.06 * Math.min(a, 2)).toFixed(3)})` : '';
      card.style.pointerEvents = a >= 2.6 ? 'none' : '';
      card.toggleAttribute('inert', a >= 2.6);
    });
    dotEls.forEach((dot, k) => {
      dot.firstElementChild.className = `block h-1.5 rounded-full transition-all duration-300 ${k === active ? 'w-5 bg-neutral-900' : 'w-1.5 bg-neutral-300'}`;
      dot.toggleAttribute('aria-current', k === active);
    });
    if (current) current.textContent = pad(active + 1);
  }

  const goTo = (i) => { active = Math.max(0, Math.min(cards.length - 1, i)); drag = 0; paint(); scheduleAuto(); };

  // Auto-advance every AUTO_MS, looping. Waits while the deck is off-screen, the tab is hidden,
  // a finger is on the deck, a card has keyboard focus or the case study is open. Any move restarts the wait.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const modal = document.getElementById('project-modal');
  let inView = false;
  let autoTimer = 0;
  const canAuto = () => mq.matches && inView && !reduceMotion && !document.hidden && pointerId === null
    && !grid.querySelector(':focus-visible')
    && !(modal && getComputedStyle(modal).pointerEvents !== 'none');
  function scheduleAuto() {
    clearTimeout(autoTimer);
    if (!mq.matches || reduceMotion) return;
    autoTimer = setTimeout(() => {
      if (canAuto()) goTo((active + 1) % cards.length);
      else scheduleAuto();
    }, AUTO_MS);
  }
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; scheduleAuto(); }, { threshold: 0.5 }).observe(grid);
  document.addEventListener('visibilitychange', scheduleAuto);

  // All cards take the height of the tallest one, and the deck reserves that height.
  function measure() {
    cards.forEach((c) => { c.style.height = ''; });
    const h = Math.max(...cards.map((c) => c.offsetHeight));
    cards.forEach((c) => { c.style.height = `${h}px`; });
    grid.style.height = `${h}px`;
  }

  function enable() {
    grid.classList.add('is-stack');
    measure();
    paint();
  }
  function disable() {
    grid.classList.remove('is-stack', 'is-dragging');
    grid.style.height = '';
    cards.forEach((c) => {
      ['transform', 'zIndex', 'opacity', 'filter', 'pointerEvents', 'height'].forEach((k) => { c.style[k] = ''; });
      c.removeAttribute('inert');
    });
  }
  const apply = () => { if (mq.matches) enable(); else disable(); scheduleAuto(); };
  mq.addEventListener('change', apply);
  window.addEventListener('resize', () => { if (mq.matches) measure(); }, { passive: true });
  window.addEventListener('load', () => { if (mq.matches) measure(); });

  // Drag / swipe. touch-action: pan-y keeps vertical page scrolling native.
  grid.addEventListener('pointerdown', (e) => {
    lastPointer = performance.now();
    if (!mq.matches || (e.pointerType === 'mouse' && e.button !== 0)) return;
    pointerId = e.pointerId; startX = e.clientX; startY = e.clientY; moved = false; horizontal = null;
    clearTimeout(autoTimer);
  });
  grid.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointerId) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (horizontal === null && Math.hypot(dx, dy) > 8) {
      horizontal = Math.abs(dx) > Math.abs(dy);
      if (horizontal) {
        try { grid.setPointerCapture(pointerId); } catch { /* pointer already released */ }
        grid.classList.add('is-dragging');
      }
    }
    if (!horizontal) return;
    moved = true;
    const width = cards[active].offsetWidth || 1;
    let off = dx / (width * 0.75);
    // Resist past the first and last card
    if ((active === 0 && off > 0) || (active === cards.length - 1 && off < 0)) off *= 0.3;
    drag = Math.max(-1, Math.min(1, off));
    paint();
  });
  const end = (e) => {
    if (e.pointerId !== pointerId) return;
    lastPointer = performance.now();
    pointerId = null;
    grid.classList.remove('is-dragging');
    if (!horizontal) { scheduleAuto(); return; }
    const dx = e.clientX - startX;
    goTo(Math.abs(dx) > SWIPE_PX ? active + (dx < 0 ? 1 : -1) : active);
  };
  grid.addEventListener('pointerup', end);
  grid.addEventListener('pointercancel', (e) => { if (e.pointerId === pointerId) { pointerId = null; grid.classList.remove('is-dragging'); goTo(active); } });

  // Capture phase runs before the card's "open case study" click handler.
  grid.addEventListener('click', (e) => {
    if (!mq.matches) return;
    const card = e.target.closest('[data-project]');
    if (moved) { moved = false; e.stopPropagation(); e.preventDefault(); return; }
    if (card) {
      const i = cards.indexOf(card.parentElement);
      if (i !== active) { e.stopPropagation(); e.preventDefault(); goTo(i); }
    }
  }, true);

  // Keyboard: focusing a card (Tab) brings it to the front; arrow keys step through.
  // Focus that comes from a tap is ignored, so the click handler above decides what a tap does.
  grid.addEventListener('focusin', (e) => {
    if (!mq.matches || performance.now() - lastPointer < 800) return;
    const i = cards.indexOf(e.target.closest('article'));
    if (i >= 0 && i !== active) goTo(i);
  });
  grid.addEventListener('keydown', (e) => {
    if (!mq.matches) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(active + (e.key === 'ArrowRight' ? 1 : -1));
      cards[active].querySelector('button').focus({ preventScroll: true });
    }
  });

  dots.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-dot]');
    if (dot) goTo(Number(dot.dataset.dot));
  });

  apply();
}

function renderSkills() {
  const list = $('#skills-list');
  if (!list) return;
  list.innerHTML = SKILL_GROUPS.map((g, i) => `
    <div id="service-${i}" onclick="toggleService(${i})" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleService(${i})}" class="accordion-item focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black w-full flex flex-col px-6 py-4 rounded-3xl border border-neutral-300 bg-white hover:border-black transition-all cursor-pointer">
      <div class="flex items-center justify-between gap-3">
        <span class="item-badge w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-xs font-medium text-neutral-700">${i + 1}</span>
        <span class="item-title text-xs md:text-sm font-bold tracking-widest uppercase text-neutral-800 text-center">${esc(g.title)}</span>
        <div class="item-icon w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center transition-transform">
          <svg class="w-3.5 h-3.5 text-neutral-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"></path></svg>
        </div>
      </div>
      <div class="accordion-content">
        <ul class="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto" aria-label="${esc(g.title)}">
          ${g.items.map((s) => `<li class="px-3 py-1 rounded-full border border-neutral-400/50 text-[11px] font-semibold tracking-wider uppercase opacity-80">${esc(s)}</li>`).join('')}
        </ul>
      </div>
    </div>`).join('');

  const open = Math.max(0, SKILL_GROUPS.findIndex((g) => g.defaultOpen));
  window.toggleService(open);
}

// Skills: the section pins while the page scrolls through it, and each group expands in turn.
// Scroll progress is split into equal bands, one per group. Skipped for reduced motion and when the
// pinned view would not fit the screen (then the accordion works by tapping only).
const SKILL_STEP_VH = 45; // scroll length per group

function setupSkillsScroll() {
  const section = $('#skills');
  const pin = section && section.querySelector('.skills-pin');
  const items = [...$$('#skills-list .accordion-item')];
  if (!pin || items.length < 2) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let enabled = false;
  let band = -1;
  const scrollLength = () => section.offsetHeight - window.innerHeight;
  const sectionTop = () => section.getBoundingClientRect().top + window.scrollY;

  function onScroll() {
    if (!enabled) return;
    const len = scrollLength();
    if (len <= 0) return;
    const p = Math.min(Math.max(-section.getBoundingClientRect().top / len, 0), 0.9999);
    const i = Math.floor(p * items.length);
    if (i !== band) {
      band = i;
      window.toggleService(i);
    }
  }

  function enable() {
    section.classList.add('is-scroll-driven');
    section.style.height = `calc(100dvh + ${(items.length - 1) * SKILL_STEP_VH}vh)`;
    enabled = true;
    band = -1;
    onScroll();
  }
  function disable() {
    section.classList.remove('is-scroll-driven');
    section.style.height = '';
    enabled = false;
  }
  // Pinned only if the header plus the list with its tallest group open fits the screen.
  function fitCheck() {
    enable();
    setTimeout(() => {
      const header = pin.firstElementChild;
      const list = $('#skills-list');
      const contentH = list.getBoundingClientRect().bottom - header.getBoundingClientRect().top;
      // .accordion-content opens to at most 250px plus a 1rem margin (see css/main.css)
      const openExtra = (el) => Math.min(el.scrollHeight, 250) + 16;
      const active = list.querySelector('.accordion-item.active .accordion-content');
      const tallest = Math.max(...items.map((it) => openExtra(it.querySelector('.accordion-content'))));
      const needed = contentH - (active ? active.offsetHeight + 16 : 0) + tallest;
      if (needed > pin.clientHeight - 24) disable();
    }, 450); // after the accordion's open transition
  }

  // Jump to a group's band (hero links and clicks on a group), so scroll and state agree.
  window.scrollToSkill = (i) => {
    if (!enabled) { section.scrollIntoView({ behavior: 'smooth' }); return; }
    const top = sectionTop() + ((i + 0.5) / items.length) * scrollLength();
    window.scrollTo({ top, behavior: 'smooth' });
  };
  items.forEach((item, i) => item.addEventListener('click', () => { if (enabled) window.scrollToSkill(i); }));

  window.addEventListener('scroll', onScroll, { passive: true });
  // Re-check on real size changes only: a phone's address bar showing or hiding changes the
  // height by a little while scrolling, and re-checking then could flip the layout mid-scroll.
  let resizeTimer = 0;
  let lastW = window.innerWidth, lastH = window.innerHeight;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 150) return;
    lastW = window.innerWidth; lastH = window.innerHeight;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitCheck, 200);
  }, { passive: true });
  // Measure again once fonts and styles have settled; the first check runs while the page loads.
  fitCheck();
  window.addEventListener('load', fitCheck);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitCheck);
}

renderTalk();
renderProfile();
renderExperience();
renderProjects();
renderSkills();
setupSkillsScroll();
