/* ==========================================================================
   main.js: page-wide behaviour
   A classic (non-module) script, loaded with `defer` before the module
   scripts, so its functions are global: the HTML's onclick attributes and
   js/render-content.js call them (openContactModal, toggleService, ...).
   ========================================================================== */


/* --- Navigation ----------------------------------------------------------- */

// Highlight the header link of the section in view.
function initNavHighlight() {
  const links = {
    home: document.getElementById('nav-home'),
    about: document.getElementById('nav-about'),
    experience: document.getElementById('nav-experience'),
    projects: document.getElementById('nav-projects'),
    skills: document.getElementById('nav-skills')
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      Object.entries(links).forEach(([key, link]) => {
        if (!link) return;
        const isCurrent = key === id;
        link.classList.toggle('border-neutral-300', isCurrent);
        link.classList.toggle('text-black', isCurrent);
        link.classList.toggle('border-transparent', !isCurrent);
        link.classList.toggle('text-neutral-600', !isCurrent);
      });
    });
  }, { rootMargin: '-20% 0px -60% 0px' });

  document.querySelectorAll('section[id], main[id]').forEach((section) => observer.observe(section));
}

function toggleMobileMenu() {
  const drawer = document.getElementById('mobile-drawer');
  const content = document.getElementById('mobile-drawer-content');
  const isOpen = !drawer.classList.contains('pointer-events-none');
  drawer.classList.toggle('opacity-0', isOpen);
  drawer.classList.toggle('pointer-events-none', isOpen);
  content.classList.toggle('translate-x-full', isOpen);
}


/* --- Skills accordion ------------------------------------------------------ */

const ACCORDION_CLASSES = {
  open: {
    badge: 'item-badge w-8 h-8 rounded-full border border-neutral-700 flex items-center justify-center text-xs font-medium text-neutral-300',
    title: 'item-title text-xs md:text-sm font-bold tracking-widest uppercase text-white',
    icon: 'item-icon w-8 h-8 rounded-full border border-neutral-700 flex items-center justify-center transition-transform rotate-90',
    iconSvg: 'w-3.5 h-3.5 text-white'
  },
  closed: {
    badge: 'item-badge w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-xs font-medium text-neutral-700',
    title: 'item-title text-xs md:text-sm font-bold tracking-widest uppercase text-neutral-800',
    icon: 'item-icon w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center transition-transform rotate-0',
    iconSvg: 'w-3.5 h-3.5 text-neutral-700'
  }
};

// Open skill group `index` and close the others. Opening an already open group keeps it open.
function toggleService(index) {
  document.querySelectorAll('.accordion-item').forEach((item, i) => {
    const open = i === index;
    const c = open ? ACCORDION_CLASSES.open : ACCORDION_CLASSES.closed;
    ['active', 'bg-black', 'text-white', 'shadow-xl', 'scale-[1.01]'].forEach((cls) => item.classList.toggle(cls, open));
    ['bg-white', 'text-neutral-800', 'border-neutral-300'].forEach((cls) => item.classList.toggle(cls, !open));
    item.querySelector('.item-badge').className = c.badge;
    item.querySelector('.item-title').className = c.title;
    const icon = item.querySelector('.item-icon');
    icon.className = c.icon;
    icon.querySelector('svg').setAttribute('class', c.iconSvg);
  });
}

// Hero links: open a group and scroll to it (scrollToSkill is set by js/render-content.js).
function selectService(index) {
  toggleService(index);
  if (window.scrollToSkill) {
    window.scrollToSkill(index);
  } else {
    document.getElementById('skills').scrollIntoView({ behavior: 'smooth' });
  }
}


/* --- Project modal --------------------------------------------------------- */

// Fill and open the modal for one entry of PROJECTS (data/projects.js).
function openProjectModal(data) {
  if (!data) return;
  const title = data.title || 'Project details';
  document.getElementById('modal-project-category').innerText = data.subtitle || data.category || '';
  document.getElementById('modal-project-title').innerText = title;

  let html = '';
  if (data.src) {
    html += `
      <div class="w-full h-52 sm:h-64 rounded-2xl overflow-hidden border border-neutral-200/80 bg-neutral-100 shadow-inner">
        <img src="${data.src}" alt="${data.alt || title}" class="w-full h-full object-cover object-top" />
      </div>`;
  }
  if (data.description) {
    html += `<p class="text-neutral-600 leading-relaxed font-normal text-sm sm:text-base text-center max-w-xl mx-auto">${data.description}</p>`;
  }
  if (data.role) {
    html += `<p class="text-[11px] font-bold uppercase tracking-wider text-neutral-500 text-center">My role · <span class="text-neutral-800">${data.role}</span></p>`;
  }
  if (data.stats) {
    html += `
      <div class="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 text-center">
        <p class="text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Outcome</p>
        <p class="text-xs text-neutral-800 font-medium">${data.stats}</p>
      </div>`;
  }
  if (data.contributions && data.contributions.length) {
    html += `
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-black mb-2 text-center">What I Built</h4>
        <ul class="list-disc pl-5 space-y-1 text-xs text-neutral-600 max-w-md mx-auto">
          ${data.contributions.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>`;
  }
  if (data.challenge) {
    html += `
      <div class="max-w-md mx-auto">
        <h4 class="text-xs font-bold uppercase tracking-wider text-black mb-2 text-center">Challenge</h4>
        <p class="text-xs text-neutral-600 leading-relaxed text-center">${data.challenge}</p>
      </div>`;
  }
  if (data.tools && data.tools.length) {
    html += `
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-black mb-2 text-center">Technologies & Stack</h4>
        <div class="flex flex-wrap justify-center gap-2">
          ${data.tools.map((tool) => `<span class="px-3 py-1 bg-neutral-100 border border-neutral-200 text-neutral-800 text-[10px] font-semibold rounded-full uppercase">${tool}</span>`).join('')}
        </div>
      </div>`;
  }
  if (data.link) {
    html += `
      <div class="pt-2 flex justify-center items-center">
        <a href="${data.link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-all shadow-md hover:shadow-xl hover:scale-105 active:scale-95">
          Visit Live App ↗
        </a>
      </div>`;
  }
  document.getElementById('modal-project-body').innerHTML = html;

  const modal = document.getElementById('project-modal');
  const card = document.getElementById('project-modal-card');
  modal.classList.remove('pointer-events-none');
  void modal.offsetWidth; // reflow, so the transition starts from the closed state
  requestAnimationFrame(() => {
    modal.classList.remove('opacity-0');
    card.classList.remove('opacity-0', 'scale-[0.94]', 'translate-y-4');
    card.classList.add('opacity-100', 'scale-100', 'translate-y-0');
  });
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  const card = document.getElementById('project-modal-card');
  modal.classList.add('opacity-0');
  card.classList.remove('opacity-100', 'scale-100', 'translate-y-0');
  card.classList.add('opacity-0', 'scale-[0.94]', 'translate-y-4');
  setTimeout(() => {
    if (modal.classList.contains('opacity-0')) modal.classList.add('pointer-events-none');
  }, 400);
}

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const modal = document.getElementById('project-modal');
  if (modal && !modal.classList.contains('pointer-events-none')) closeProjectModal();
});


/* --- Contact modal and form ------------------------------------------------- */

function openContactModal() {
  document.getElementById('contact-modal').classList.remove('opacity-0', 'pointer-events-none');
  const card = document.getElementById('contact-modal-card');
  card.classList.remove('scale-95');
  card.classList.add('scale-100');
}

function closeContactModal() {
  document.getElementById('contact-modal').classList.add('opacity-0', 'pointer-events-none');
  const card = document.getElementById('contact-modal-card');
  card.classList.remove('scale-100');
  card.classList.add('scale-95');
}

// No backend: compose the message in the visitor's email app, addressed to the
// recipient that js/render-content.js puts on the form (from data/profile.js).
function submitContactForm(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const reason = document.getElementById('contact-service').value;
  const message = document.getElementById('contact-message').value.trim();
  const subject = `${reason} — from ${name}`;
  const body = `${message}\n\n— ${name} (${email})`;
  window.location.href = `mailto:${form.dataset.recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  closeContactModal();
  showToast(`Opening your email app, ${name}…`);
  form.reset();
}


/* --- Toast notification ----------------------------------------------------- */

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'bg-black text-white px-5 py-3 rounded-full text-xs font-semibold shadow-2xl flex items-center gap-2 transform translate-y-4 opacity-0 transition-all duration-300 pointer-events-auto border border-neutral-700';
  const dot = document.createElement('span');
  dot.textContent = '●';
  const text = document.createElement('span');
  text.textContent = message;
  toast.append(dot, text);
  container.appendChild(toast);

  setTimeout(() => toast.classList.remove('translate-y-4', 'opacity-0'), 10);
  setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}


/* --- Start ------------------------------------------------------------------ */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNavHighlight);
} else {
  initNavHighlight();
}
