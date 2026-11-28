/* Shared UI interactions & subtle academic motion:
   - Top scroll progress & glass header elevation
   - Staggered scroll-reveal choreography
   - Animated metric counters
   - Mobile navigation, publication filtering with smooth transitions, clipboard copy, figure lightbox
   Strictly avoids innerHTML/unsafe DOM APIs and inline style attributes. */
'use strict';

document.documentElement.classList.add('js-enabled');

const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Scroll progress bar & sticky header elevation */
const siteHeader = document.querySelector('.site-header');
const progressRect = document.getElementById('scroll-progress-bar');
let scrollTicking = false;

function updateScrollChrome() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

  if (siteHeader) {
    siteHeader.classList.toggle('is-scrolled', scrollTop > 12);
  }
  if (progressRect) {
    progressRect.setAttribute('width', (ratio * 1000).toFixed(1));
  }
  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollChrome);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollChrome();

/* 2. Staggered Scroll-Reveal Observer */
const revealTargets = document.querySelectorAll('.reveal');
if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
  );
  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}

/* 3. Smooth Metric Number Count-Up on SpikeMamba Headline Tiles */
function animateCounter(el) {
  const endVal = parseFloat(el.dataset.countTo);
  if (Number.isNaN(endVal) || prefersReducedMotion) return;
  const decimals = parseInt(el.dataset.decimals || '1', 10);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 850;
  const startTime = performance.now();

  function frame(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out
    const current = (endVal * eased).toFixed(decimals);
    el.textContent = `${prefix}${current}${suffix}`;
    if (t < 1) {
      window.requestAnimationFrame(frame);
    } else {
      el.textContent = `${prefix}${endVal.toFixed(decimals)}${suffix}`;
    }
  }
  window.requestAnimationFrame(frame);
}

const counterNodes = document.querySelectorAll('[data-count-to]');
if (!prefersReducedMotion && 'IntersectionObserver' in window && counterNodes.length > 0) {
  const counterObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  counterNodes.forEach(node => counterObserver.observe(node));
}

/* 4. Mobile navigation toggle */
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(isOpen));
    navigation.classList.toggle('is-open', isOpen);
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) {
      closeMenu();
    }
  });
}

/* 5. Publication status filter with smooth card re-entry */
const filterButtons = document.querySelectorAll('[data-filter]');
const filterStatus = document.querySelector('.filter-status');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach(btn => {
      const isActive = btn === button;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    let visibleCount = 0;
    document.querySelectorAll('.pub-card[data-status]').forEach(card => {
      const show = selected === 'all' || card.dataset.status === selected;
      card.hidden = !show;
      card.classList.remove('filter-enter');
      if (show) {
        visibleCount += 1;
        if (!prefersReducedMotion) {
          void card.offsetWidth; // trigger reflow for clean animation replay
          card.classList.add('filter-enter');
        }
      }
    });

    if (filterStatus) {
      filterStatus.textContent = `${visibleCount} publications displayed.`;
    }
  });
});

/* 6. Accessible clipboard copy */
async function copyPlainText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* Fall back below */
    }
  }
  const previousFocus = document.activeElement;
  const tempArea = document.createElement('textarea');
  tempArea.value = text;
  tempArea.setAttribute('readonly', '');
  tempArea.className = 'sr-only';
  document.body.appendChild(tempArea);
  tempArea.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  tempArea.remove();
  if (previousFocus && typeof previousFocus.focus === 'function') {
    previousFocus.focus({ preventScroll: true });
  }
  return copied;
}

document.querySelectorAll('[data-copy], [data-copy-target]').forEach(button => {
  button.addEventListener('click', async () => {
    const targetNode = button.dataset.copyTarget
      ? document.getElementById(button.dataset.copyTarget)
      : null;
    const rawText = button.dataset.copy ?? (targetNode ? targetNode.textContent : '');
    const ok = await copyPlainText(rawText.trim());
    const container = button.closest('.contact-card, .citation-toolbar') || button.parentElement;
    const feedback = container ? container.querySelector('.copy-feedback') : null;
    if (feedback) {
      feedback.textContent = ok ? 'Copied to clipboard' : 'Select text manually to copy';
      window.setTimeout(() => {
        feedback.textContent = '';
      }, 2600);
    }
  });
});

/* 7. Figure zoom modal */
const figureDialog = document.querySelector('.figure-dialog');
let lastZoomTrigger = null;

if (figureDialog) {
  const dialogImg = figureDialog.querySelector('img');
  const dialogCaption = figureDialog.querySelector('.dialog-caption');
  const dialogDownload = figureDialog.querySelector('.dialog-download');
  const closeBtn = figureDialog.querySelector('.dialog-close');

  document.querySelectorAll('[data-zoom]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const zoomSrc = trigger.dataset.zoom;
      const caption = trigger.dataset.caption || '';
      if (!zoomSrc) return;
      lastZoomTrigger = trigger;
      dialogImg.setAttribute('src', zoomSrc);
      dialogImg.setAttribute('alt', caption);
      dialogCaption.textContent = caption;
      if (dialogDownload) {
        dialogDownload.setAttribute('href', zoomSrc);
      }
      figureDialog.showModal();
      document.body.classList.add('dialog-open');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => figureDialog.close());
  }

  figureDialog.addEventListener('click', event => {
    const rect = figureDialog.getBoundingClientRect();
    const clickedBackdrop =
      event.target === figureDialog &&
      (event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom);
    if (clickedBackdrop) {
      figureDialog.close();
    }
  });

  figureDialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    if (lastZoomTrigger && typeof lastZoomTrigger.focus === 'function') {
      lastZoomTrigger.focus({ preventScroll: true });
    }
  });
}

/* 8. Active section indicator in header navigation */
if ('IntersectionObserver' in window && navigation) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navigation.querySelectorAll('a[href^="#"]').forEach(link => {
          const isMatch = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('current', isMatch);
          if (isMatch) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    },
    { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
  );

  document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
}
