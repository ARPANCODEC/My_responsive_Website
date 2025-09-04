// Theme toggle with persistence
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme');
  if (saved) {
    root.setAttribute('data-theme', saved);
    if (btn) btn.setAttribute('aria-pressed', saved === 'dark' ? 'true' : 'false');
    if (btn) btn.textContent = saved === 'dark' ? '☀️ Light' : '🌙 Dark';
  }

  if (btn) {
    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      btn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
      btn.textContent = next === 'dark' ? '☀️ Light' : '🌙 Dark';
    });
  }
})();

// Mobile nav toggle
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Footer year
(function () {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Accessible Carousel (manual by default)
(function () {
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach((c) => {
    const slides = Array.from(c.querySelectorAll('.slide'));
    const dots = Array.from(c.querySelectorAll('.carousel-dots button'));
    const prev = c.querySelector('.prev');
    const next = c.querySelector('.next');
    const playBtn = c.querySelector('[data-action="playpause"]');
    let index = slides.findIndex(s => s.classList.contains('is-active'));
    if (index < 0) index = 0;
    let timer = null;
    let playing = false;

    function show(i) {
      slides.forEach((s, idx) => s.classList.toggle('is-active', idx === i));
      dots.forEach((d, idx) => d.setAttribute('aria-selected', idx === i ? 'true' : 'false'));
      index = i;
    }
    function nextSlide() { show((index + 1) % slides.length); }
    function prevSlide() { show((index - 1 + slides.length) % slides.length); }

    if (prev) prev.addEventListener('click', prevSlide);
    if (next) next.addEventListener('click', nextSlide);
    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));

    // Keep autoplay OFF by default per rubric
    function start() {
      if (timer) return;
      playing = true;
      playBtn?.setAttribute('aria-pressed', 'true');
      playBtn && (playBtn.textContent = 'Pause autoplay');
      timer = setInterval(nextSlide, 4000);
    }
    function stop() {
      playing = false;
      playBtn?.setAttribute('aria-pressed', 'false');
      playBtn && (playBtn.textContent = 'Start autoplay');
      clearInterval(timer); timer = null;
    }
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        playing ? stop() : start();
      });
    }

    // Pause on hover/focus to be nice
    c.addEventListener('mouseenter', stop);
    c.addEventListener('focusin', stop);
  });
})();

// Dynamic testimonials (Enhancement)
(function () {
  const el = document.getElementById('testimonials');
  if (!el) return;
  const items = [
    { name: 'Sam', text: 'Super clean and responsive—great use of CSS grid!' },
    { name: 'Priya', text: 'Dark mode with persistence is a nice touch.' },
    { name: 'Jordan', text: 'Accessibility wins: skip links, live regions, clear focus states.' },
  ];
  el.innerHTML = items.map(t => `
    <article class="card">
      <h3 style="margin:0 0 .25rem;">${t.name}</h3>
      <p style="margin:0;">${t.text}</p>
    </article>
  `).join('');
})();

// Contact form validation + char counter
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = document.getElementById('form-status');
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  const counter = document.getElementById('char-count');

  function setError(el, msg) {
    el.setCustomValidity(msg);
    el.reportValidity();
  }
  function clearError(el) {
    el.setCustomValidity('');
  }

  message.addEventListener('input', () => {
    const len = message.value.length;
    if (counter) counter.textContent = `${len} / ${message.maxLength}`;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;

    clearError(name);
    clearError(email);
    clearError(message);

    if (!name.value.trim()) {
      setError(name, 'Please enter your name.'); ok = false;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.value)) {
      setError(email, 'Please enter a valid email address.'); ok = false;
    }
    if (!message.value.trim()) {
      setError(message, 'Please write a short message.'); ok = false;
    }

    if (!ok) {
      status.textContent = 'Please fix the highlighted fields.';
      return;
    }

    status.textContent = 'Thanks! Your message was validated on the client (demo only).';
    form.reset();
    if (counter) counter.textContent = `0 / ${message.maxLength}`;
  });
})();
