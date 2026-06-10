document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initFAQ();
  initForms();
  initCookieBanner();
  initScarcityCounter();
  initScrollAnimations();
  highlightActiveNav();
});

function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.textContent = '☰';
    });
  });
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

function initForms() {
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validateForm(form)) return;

      const success = form.querySelector('.form-success');
      const fields = form.querySelectorAll('input, textarea, select, button[type="submit"]');

      fields.forEach(f => f.disabled = true);

      setTimeout(() => {
        form.querySelectorAll('.form-field').forEach(el => el.style.display = 'none');
        form.querySelector('button[type="submit"]').style.display = 'none';
        if (success) success.style.display = 'block';

        const formType = form.dataset.form;
        const data = Object.fromEntries(new FormData(form));
        console.log(`[Formularz ${formType}]`, data);
      }, 800);
    });
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    const group = field.closest('.form-group');
    const err = group?.querySelector('.field-error');
    if (err) err.remove();

    if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
      valid = false;
      const error = document.createElement('span');
      error.className = 'field-error';
      error.style.cssText = 'color:#ef4444;font-size:0.8rem;margin-top:4px;display:block';
      error.textContent = 'To pole jest wymagane';
      group?.appendChild(error);
      field.style.borderColor = '#ef4444';
    } else {
      field.style.borderColor = '';
    }
  });
  return valid;
}

function initCookieBanner() {
  const banner = document.querySelector('.cookie-banner');
  if (!banner || localStorage.getItem('cookies-accepted')) return;

  banner.classList.add('show');

  banner.querySelector('.cookie-accept')?.addEventListener('click', () => {
    localStorage.setItem('cookies-accepted', '1');
    banner.classList.remove('show');
  });

  banner.querySelector('.cookie-decline')?.addEventListener('click', () => {
    localStorage.setItem('cookies-accepted', '0');
    banner.classList.remove('show');
  });
}

function initScarcityCounter() {
  const counters = document.querySelectorAll('.scarcity-num');
  if (!counters.length) return;

  const key = 'scarcity-count';
  let count = parseInt(localStorage.getItem(key)) || 2;

  counters.forEach(el => { el.textContent = count; });

  document.querySelectorAll('[data-scarcity-trigger]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (count > 0) {
        count = Math.max(0, count - 1);
        localStorage.setItem(key, count);
        counters.forEach(el => { el.textContent = count; });
      }
    });
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.card, .step, .testimonial, .portfolio-card, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

function highlightActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}
