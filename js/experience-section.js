/**
 * Experience section ("Where I've Been"): a horizontal strip of panels that moves sideways as the
 * page scrolls down. Phones and reduced motion get a stacked vertical layout instead (see main.css).
 */

export function initExperienceSection() {
  const section = document.getElementById('experience');
  if (!section) return;

  const stage = document.getElementById('exp-horizontal-stage');
  if (!stage) return;

  const tickerTop = document.getElementById('exp-ticker-top');
  const tickerBottom = document.getElementById('exp-ticker-bottom');
  const hudProgress = document.getElementById('exp-hud-progress');
  const hudPhase = document.getElementById('exp-hud-phase');
  const dateBgs = document.querySelectorAll('.exp-date-bg');
  const jumpButtons = document.querySelectorAll('.exp-jump-btn');

  // Stacked layout (no horizontal pan) for reduced motion and on phones; see the matching CSS in css/main.css
  const stackedQuery = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)');
  let prefersReducedMotion = stackedQuery.matches;
  stackedQuery.addEventListener('change', (e) => {
    prefersReducedMotion = e.matches;
    if (prefersReducedMotion) stage.style.transform = 'none';
    else onScroll();
  });

  // Camera & Interpolation Physics
  let currentTranslateX = 0;
  let targetTranslateX = 0;
  let currentProgress = 0;
  let targetProgress = 0;
  let isTicking = false;

  // Compute maximum horizontal travel based on canvas geometry
  function getDimensions() {
    const totalDist = section.offsetHeight - window.innerHeight;
    const stageWidth = stage.scrollWidth;
    const maxTranslate = Math.max(0, stageWidth - window.innerWidth);
    return { totalDist, maxTranslate };
  }

  // Progress (0..1) at which each jump button's panel is aligned to the viewport
  const panels = stage.querySelectorAll('.exp-panel');
  let jumpTargets = [];
  function getJumpTargets() {
    return [...jumpButtons].map(btn => {
      const panel = panels[parseInt(btn.getAttribute('data-panel') || '0', 10)];
      return panel && maxTranslate > 0 ? Math.min(1, panel.offsetLeft / maxTranslate) : 0;
    });
  }

  let { totalDist, maxTranslate } = getDimensions();
  jumpTargets = getJumpTargets();
  window.addEventListener('resize', () => {
    ({ totalDist, maxTranslate } = getDimensions());
    jumpTargets = getJumpTargets();
    if (prefersReducedMotion) {
      stage.style.transform = 'none';
    }
  }, { passive: true });

  // Update loop for 60/120 FPS camera interpolation
  function renderFrame() {
    isTicking = false;

    if (prefersReducedMotion) {
      return;
    }

    // Smooth inertia lerp (0.09 factor gives tactile, responsive feel)
    currentProgress += (targetProgress - currentProgress) * 0.09;
    currentTranslateX += (targetTranslateX - currentTranslateX) * 0.09;

    // 1. Move Horizontal Camera / Stage
    stage.style.transform = `translate3d(${currentTranslateX.toFixed(2)}px, 0, 0)`;

    // 2. Parallax Drift for Large Background Typography Dates
    dateBgs.forEach(dateEl => {
      const factor = parseFloat(dateEl.getAttribute('data-parallax-factor') || '0.15');
      const dateOffset = -currentTranslateX * factor;
      dateEl.style.transform = `translate3d(${dateOffset.toFixed(2)}px, 0, 0)`;
    });

    // 3. Counter-drifting Background Tickers
    if (tickerTop) {
      const topOffset = currentTranslateX * 0.35;
      tickerTop.style.transform = `translate3d(${topOffset.toFixed(2)}px, 0, 0)`;
    }
    if (tickerBottom) {
      const bottomOffset = -currentTranslateX * 0.25;
      tickerBottom.style.transform = `translate3d(${bottomOffset.toFixed(2)}px, 0, 0)`;
    }

    // 4. Update HUD Progress Bar
    if (hudProgress) {
      hudProgress.style.width = `${(currentProgress * 100).toFixed(1)}%`;
    }

    // 5. Update HUD Phase Title
    // Active chapter = the last panel whose start has been passed (halfway in)
    let activeIdx = -1;
    jumpTargets.forEach((t, i) => {
      const prev = i === 0 ? 0 : jumpTargets[i - 1];
      if (currentProgress >= (prev + t) / 2) activeIdx = i;
    });
    if (hudPhase) {
      hudPhase.textContent = activeIdx < 0
        ? (hudPhase.dataset.introLabel || '')
        : jumpButtons[activeIdx].getAttribute('data-phase');
    }

    // 6. Highlight active bottom jump button
    jumpButtons.forEach((btn, i) => {
      const isCurrent = i === activeIdx;
      if (isCurrent) {
        btn.classList.add('text-white', 'bg-white/20', 'border-white/40');
        btn.classList.remove('text-neutral-500', 'border-white/5');
      } else {
        btn.classList.remove('text-white', 'bg-white/20', 'border-white/40');
        btn.classList.add('text-neutral-500', 'border-white/5');
      }
    });

    // Keep loop active until settle
    if (Math.abs(targetTranslateX - currentTranslateX) > 0.1 || Math.abs(targetProgress - currentProgress) > 0.001) {
      requestAnimationFrame(renderFrame);
      isTicking = true;
    }
  }

  // Scroll listener computing normalized progress (0.0 to 1.0)
  function onScroll() {
    const rect = section.getBoundingClientRect();
    const scrolled = -rect.top;

    if (totalDist <= 0) return;

    // Normalized progress within the section's vertical travel track
    const rawProgress = scrolled / totalDist;
    targetProgress = Math.min(Math.max(rawProgress, 0), 1);
    targetTranslateX = -targetProgress * maxTranslate;

    if (!isTicking) {
      isTicking = true;
      requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Interactive Chapter Jump Click Handlers
  jumpButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const p = jumpTargets[[...jumpButtons].indexOf(btn)] || 0;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const targetScroll = sectionTop + p * totalDist;

      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
    });
  });

  // Initial calculation
  onScroll();
}

// Auto-boot upon DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initExperienceSection);
} else {
  initExperienceSection();
}
