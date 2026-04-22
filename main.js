// ================================================
//  ANA EMANUELA — Portfolio JS
//  Interactions: cursor · navbar · reveal · skills
//  filter · form · typewriter · particles
// ================================================

/* ─── CURSOR ─── */
const cursor     = document.getElementById('cursor');
const cursorFill = document.getElementById('cursorFill');
let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
let cursorActivated = false;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Na primeira movimentação, posiciona imediatamente (sem delay de lerp)
  // e ativa o cursor customizado
  if (!cursorActivated) {
    curX = mouseX;
    curY = mouseY;
    cursorActivated = true;
    document.body.classList.add('cursor-ready');
    cursor?.classList.add('visible');
    cursorFill?.classList.add('visible');
  }

  if (cursorFill) {
    cursorFill.style.left = mouseX + 'px';
    cursorFill.style.top  = mouseY + 'px';
  }
});

// Esconde o cursor customizado quando sai da janela
document.addEventListener('mouseleave', () => {
  cursor?.classList.remove('visible');
  cursorFill?.classList.remove('visible');
});
document.addEventListener('mouseenter', () => {
  if (cursorActivated) {
    cursor?.classList.add('visible');
    cursorFill?.classList.add('visible');
  }
});

(function animCursor() {
  curX += (mouseX - curX) * 0.13;
  curY += (mouseY - curY) * 0.13;
  if (cursor) {
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
  }
  requestAnimationFrame(animCursor);
})();

// Cursor hover states
const hoverEls = document.querySelectorAll('a, button, .proj-card, .cc, .ppc-link, .fbtn, .soft-item, .tech-bubble');
hoverEls.forEach(el => {
  el.addEventListener('mouseenter', () => { cursor?.classList.add('hovered'); cursorFill?.classList.add('hovered'); });
  el.addEventListener('mouseleave', () => { cursor?.classList.remove('hovered'); cursorFill?.classList.remove('hovered'); });
});

/* ─── NAVBAR SCROLL ─── */
const navbar = document.getElementById('navbar');
const onScroll = () => navbar?.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ─── HAMBURGER ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
  const open = navLinks?.classList.toggle('open');
  const [s1, s2, s3] = hamburger.querySelectorAll('span');
  if (open) {
    s1.style.transform = 'rotate(45deg) translate(5px,5px)';
    s2.style.opacity   = '0';
    s3.style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    [s1,s2,s3].forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
  }
});
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  hamburger?.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
}));

/* ─── ACTIVE NAV ─── */
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  a.classList.toggle('active', a.getAttribute('href') === page);
});

/* ─── SCROLL REVEAL ─── */
function initReveal() {
  const items = document.querySelectorAll('.reveal, .reveal-scale');
  if (!items.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('vis'), i * 70);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => obs.observe(el));
}
// Auto-tag reveal on sections
document.querySelectorAll(
  '.about-img-col, .about-text-col, .bio-photo-col, .bio-text-col, ' +
  '.skills-card, .soft-item, .hard-item, .proj-card, .ppc-body, ' +
  '.cc, .contact-form-col, .fc-body, .aq-stat, .float-card'
).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i % 4) * 0.08 + 's';
});
document.querySelectorAll('.hero-photo-wrap, .about-img-frame, .bio-photo').forEach(el => {
  el.classList.add('reveal-scale');
});
initReveal();

/* ─── SKILL BARS ─── */
function initSkillBars() {
  const fills = document.querySelectorAll('.hi-fill');
  if (!fills.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.dataset.width || el.style.getPropertyValue('--w') || '0%';
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  fills.forEach(el => {
    const target = el.style.width;
    el.style.width = '0';
    el.dataset.width = target;
    obs.observe(el);
  });
}
initSkillBars();

/* ─── PROJECT FILTER ─── */
function initFilter() {
  const btns  = document.querySelectorAll('.fbtn');
  const cards = document.querySelectorAll('.proj-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;

      cards.forEach((card, i) => {
        const cats = card.dataset.cat || '';
        const show = f === 'all' || cats.includes(f);
        if (show) {
          card.classList.remove('hidden');
          card.style.animationDelay = (i % 3 * 0.1) + 's';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}
initFilter();

/* ─── TYPEWRITER (hero only) ─── */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const texts = ['Médica Veterinária', 'Desenvolvedora Web', 'Apaixonada por Animais'];
  let ti = 0, ci = 0, deleting = false;
  const type = () => {
    const current = texts[ti];
    el.textContent = current.substring(0, ci);
    if (!deleting) {
      if (ci < current.length) { ci++; setTimeout(type, 90); }
      else { deleting = true; setTimeout(type, 1800); }
    } else {
      if (ci > 0) { ci--; setTimeout(type, 50); }
      else { deleting = false; ti = (ti + 1) % texts.length; setTimeout(type, 300); }
    }
  };
  setTimeout(type, 1200);
}
initTypewriter();

/* ─── FLOATING PAWS (hero particles) ─── */
function initPawParticles() {
  const canvas = document.getElementById('pawCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const paws = Array.from({ length: 14 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: 10 + Math.random() * 20,
    opacity: .04 + Math.random() * .08,
    speed: .2 + Math.random() * .4,
    drift: (Math.random() - .5) * .3,
    emoji: '🐾',
  }));

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    paws.forEach(p => {
      ctx.globalAlpha = p.opacity;
      ctx.font = `${p.size}px serif`;
      ctx.fillText(p.emoji, p.x, p.y);
      p.y -= p.speed;
      p.x += p.drift;
      if (p.y < -40) { p.y = canvas.height + 40; p.x = Math.random() * canvas.width; }
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };
  draw();

  window.addEventListener('resize', () => {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  });
}
initPawParticles();

/* ─── COUNTER ANIMATION ─── */
function initCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = +el.dataset.target;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        let count = 0;
        const step = target / 40;
        const tick = setInterval(() => {
          count = Math.min(count + step, target);
          el.textContent = Math.floor(count) + (el.dataset.suffix || '');
          if (count >= target) clearInterval(tick);
        }, 40);
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    obs.observe(el);
  });
}
initCounters();

/* ─── CONTACT FORM ─── */
function initForm() {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spin">⏳</span> Enviando…'; }
    setTimeout(() => {
      if (btn) { btn.disabled = false; btn.innerHTML = 'Enviar Mensagem <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'; }
      if (success) { success.style.display = 'flex'; }
      form.reset();
      setTimeout(() => { if (success) success.style.display = 'none'; }, 5000);
    }, 1800);
  });
}
initForm();

/* ─── TILT ON CARDS (subtle) ─── */
function initTilt() {
  document.querySelectorAll('.proj-card, .skills-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - .5;
      const y = (e.clientY - rect.top)  / rect.height - .5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
      card.style.transition = 'transform .1s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .5s cubic-bezier(.4,0,.2,1)';
    });
  });
}
initTilt();

/* ─── SMOOTH PARALLAX HERO ─── */
function initParallax() {
  const blobs = document.querySelectorAll('.red-blob, .hero::before, .hero::after');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    document.querySelectorAll('.hero-photo-wrap').forEach(el => {
      el.style.transform = `translateY(${y * 0.12}px)`;
    });
  }, { passive: true });
}
initParallax();

/* ─── YEAR IN FOOTER ─── */
document.querySelectorAll('.footer-year').forEach(el => {
  el.textContent = new Date().getFullYear();
});