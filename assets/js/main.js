// Nav scroll
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40));
}

// Mobile nav
const burger = document.getElementById('burger');
const navMob = document.getElementById('navMob');
if (burger && navMob) {
  burger.addEventListener('click', () => {
    navMob.classList.toggle('open');
    document.body.style.overflow = navMob.classList.contains('open') ? 'hidden' : '';
  });
  navMob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navMob.classList.remove('open');
    document.body.style.overflow = '';
  }));
}

// Fade-up on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Count-up for stats
const countObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    let current = 0;
    const step = Math.ceil(target / (1800 / 16));
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + suffix;
      if (current >= target) clearInterval(timer);
    }, 16);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-n[data-target]').forEach(el => countObs.observe(el));

// Gallery drag scroll
const track = document.querySelector('.gallery-track');
if (track) {
  let isDown = false, startX, scrollLeft;
  track.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft; });
  track.addEventListener('mouseleave', () => isDown = false);
  track.addEventListener('mouseup', () => isDown = false);
  track.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX) * 1.5;
  });
  const prev = document.querySelector('.gallery-btn--prev');
  const next = document.querySelector('.gallery-btn--next');
  if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -340, behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => track.scrollBy({ left: 340, behavior: 'smooth' }));
}

// Radio option styling
document.querySelectorAll('.radio-option').forEach(opt => {
  opt.addEventListener('click', () => {
    const name = opt.querySelector('input[type=radio]')?.name;
    if (name) document.querySelectorAll(`.radio-option input[name="${name}"]`).forEach(i => i.closest('.radio-option').classList.remove('selected'));
    opt.classList.add('selected');
    const radio = opt.querySelector('input[type=radio]');
    if (radio) radio.checked = true;
  });
});

// Form submit placeholder
document.querySelectorAll('form.tcp-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const orig = btn.textContent;
    btn.textContent = '✓ Submitted!';
    btn.disabled = true;
    setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 3000);
  });
});
