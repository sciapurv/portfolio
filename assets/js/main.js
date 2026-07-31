
const loader = document.getElementById('loader');
const loaderText = document.getElementById('loaderText');
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
const year = document.getElementById('year');
year.textContent = new Date().getFullYear();

const loaderMessages = [
  'Preparing interface…',
  'Loading portfolio systems…',
  'Warming up animations…',
  'Almost ready…'
];
let loaderIndex = 0;
const loaderTimer = setInterval(() => {
  loaderIndex = Math.min(loaderIndex + 1, loaderMessages.length - 1);
  loaderText.textContent = loaderMessages[loaderIndex];
}, 480);

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('loader--hide');
    clearInterval(loaderTimer);
  }, 1220);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const counters = document.querySelectorAll('[data-count]');
let countersDone = false;
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersDone) {
      countersDone = true;
      counters.forEach(el => {
        const target = Number(el.dataset.count || 0);
        const duration = 1000;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const value = Math.floor(target * (0.16 + progress * 0.84));
          el.textContent = Math.min(value, target).toString().padStart(target >= 100 ? 3 : 1, '0').replace(/^0+/, '');
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = target.toString();
        };
        requestAnimationFrame(step);
      });
    }
  });
}, { threshold: 0.42 });
document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

const isFinePointer = matchMedia('(pointer:fine)').matches;
if (isFinePointer) {
  document.body.classList.add('has-pointer');
  window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, .btn, .magnetic, .project-card, .skill-card, .glass').forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
  });
}

const tiltCard = document.querySelector('.tilt-card');
if (tiltCard && isFinePointer) {
  let rect;
  const setRect = () => rect = tiltCard.getBoundingClientRect();
  setRect();
  window.addEventListener('resize', setRect);

  tiltCard.addEventListener('mousemove', (e) => {
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 9;
    const rotateX = (0.5 - y) * 8;
    tiltCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
  });
  tiltCard.addEventListener('mouseleave', () => {
    tiltCard.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  });
}

function addMagnetic(el) {
  if (!isFinePointer) return;
  let rect;
  const strength = 0.22;
  el.addEventListener('mouseenter', () => rect = el.getBoundingClientRect());
  el.addEventListener('mousemove', (e) => {
    if (!rect) rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0px, 0px)';
  });
}
document.querySelectorAll('.magnetic').forEach(addMagnetic);

// Canvas background particles
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let cw = 0, ch = 0, dpr = 1;
let particles = [];
let mx = 0, my = 0;

function resizeCanvas() {
  dpr = window.devicePixelRatio || 1;
  cw = Math.floor(window.innerWidth * dpr);
  ch = Math.floor(window.innerHeight * dpr);
  canvas.width = cw;
  canvas.height = ch;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';

  const count = Math.min(100, Math.max(56, Math.floor(window.innerWidth / 14)));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * cw,
    y: Math.random() * ch,
    vx: (Math.random() - 0.5) * 0.24 * dpr,
    vy: (Math.random() - 0.5) * 0.24 * dpr,
    r: (Math.random() * 1.3 + 0.35) * dpr
  }));
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

window.addEventListener('mousemove', (e) => {
  mx = e.clientX * dpr;
  my = e.clientY * dpr;
});

function draw() {
  ctx.clearRect(0, 0, cw, ch);

  const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 280 * dpr);
  grad.addColorStop(0, 'rgba(110,193,255,0.10)');
  grad.addColorStop(1, 'rgba(110,193,255,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(mx, my, 280 * dpr, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > cw) p.vx *= -1;
    if (p.y < 0 || p.y > ch) p.vy *= -1;

    const dx = p.x - mx;
    const dy = p.y - my;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
    if (dist < 175 * dpr) {
      p.x += (dx / dist) * 0.85 * dpr;
      p.y += (dy / dist) * 0.85 * dpr;
    }

    ctx.fillStyle = 'rgba(154,216,255,0.78)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(draw);
}
draw();
