// Fills the page from data/*.js. Loaded before the section scripts so their
// measurements see the rendered content.
import { PROFILE, SOCIAL_LINKS } from './data/profile.js';
import { EXPERIENCE, EXPERIENCE_INTRO, EXPERIENCE_TICKERS } from './data/experience.js';
import { SKILL_GROUPS } from './data/skills.js';
import { PROJECTS } from './data/projects.js';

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

  const pill = 'px-6 py-3 md:py-2.5 rounded-full border border-neutral-700 hover:border-neutral-400 text-xs font-medium tracking-wider uppercase transition text-neutral-300 hover:text-white';
  const footer = $('#footer-socials');
  if (footer) {
    footer.insertAdjacentHTML('afterbegin', SOCIAL_LINKS.map((s) =>
      `<a class="${pill}" href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(''));
  }

  const drawer = $('#drawer-socials');
  if (drawer) {
    drawer.innerHTML = SOCIAL_LINKS.map((s) =>
      `<a class="py-3 text-xs font-semibold tracking-widest uppercase text-neutral-600 hover:text-black underline-offset-4 hover:underline" href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('');
  }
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
    <article class="shrink-0 w-[85%] snap-start md:w-auto ${PROJECT_SPANS[i] || 'lg:col-span-2'}">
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

// Phones only (the grid scrolls sideways below md): dots and "01 / 07" follow the swipe, dots jump to a card.
function setupProjectCarousel(grid) {
  const dots = $('#projects-dots');
  const current = $('#projects-current');
  const total = $('#projects-total');
  if (!dots) return;
  const cards = [...grid.children];
  const pad = (n) => String(n).padStart(2, '0');
  if (total) total.textContent = pad(cards.length);

  dots.innerHTML = cards.map((_, i) => `
    <button type="button" data-dot="${i}" class="w-6 h-11 flex items-center justify-center" aria-label="Show project ${i + 1} of ${cards.length}">
      <span class="block h-1.5 rounded-full transition-all duration-300"></span>
    </button>`).join('');
  const dotEls = [...dots.querySelectorAll('[data-dot]')];

  let active = -1;
  const setActive = (i) => {
    if (i === active) return;
    active = i;
    dotEls.forEach((d, k) => {
      d.firstElementChild.className = `block h-1.5 rounded-full transition-all duration-300 ${k === i ? 'w-5 bg-neutral-900' : 'w-1.5 bg-neutral-300'}`;
      if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
    if (current) current.textContent = pad(i + 1);
  };

  const step = () => (cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 1);
  const sync = () => {
    const atEnd = grid.scrollLeft >= grid.scrollWidth - grid.clientWidth - 2;
    setActive(atEnd ? cards.length - 1 : Math.min(cards.length - 1, Math.round(grid.scrollLeft / step())));
  };
  let ticking = false;
  grid.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; sync(); });
  }, { passive: true });

  dots.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-dot]');
    if (dot) grid.scrollTo({ left: Number(dot.dataset.dot) * step(), behavior: 'smooth' });
  });
  setActive(0);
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

renderProfile();
renderExperience();
renderProjects();
renderSkills();
