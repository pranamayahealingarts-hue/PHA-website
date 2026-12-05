/* ── Mobile navigation toggle ── */
const toggle = document.getElementById('mobile-toggle');
const nav    = document.getElementById('main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  document.addEventListener('click', e => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ── Pre-select the interest on the booking form (book.html?for=coaching) ── */
const interest = document.getElementById('interest');
if (interest) {
  const wanted = new URLSearchParams(location.search).get('for');
  if (wanted && interest.querySelector(`option[value="${wanted}"]`)) interest.value = wanted;
}

/* ── Contact form placeholder handler (replace with a real form service) ── */
const form = document.querySelector('.contact-form');
if (form && form.getAttribute('action') === '#') {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sent — thank you';
    btn.disabled = true;
  });
}
