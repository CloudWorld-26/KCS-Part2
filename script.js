/* ═══════════════════════════════════════
   BIRTHDAY WEBSITE — script.js  v2.0
   ═══════════════════════════════════════ */

/* ── DATA ── */
const photos = [
  { src: 'assets/images/photo1.jpg', caption: 'Our beautiful beginning ❤️',        msg: 'This is where it all started… the moment that changed my whole world. 💫' },
  { src: 'assets/images/photo2.jpg', caption: 'Every smile with you is priceless 😊', msg: 'Your smile is my favourite thing in this entire universe. 😊' },
  { src: 'assets/images/photo3.jpg', caption: 'My favourite memory with you 💕',    msg: 'I replay this memory every time I need to feel happy. 💕' },
  { src: 'assets/images/photo4.jpg', caption: 'Together is my favourite place 🌹',  msg: 'Wherever you are — that is home for me. 🌹' },
  { src: 'assets/images/photo5.jpg', caption: 'You make every moment magical ✨',   msg: 'With you, even the ordinary becomes extraordinary. ✨' },
  { src: 'assets/images/photo6.jpg', caption: 'Forever grateful for you 🙏',        msg: 'Every single day I thank the stars for bringing you to me. 🙏' },
  { src: 'assets/images/photo7.jpg', caption: 'My heart, my home, my Gelu 💖',      msg: 'You are not just my husband — you are my safe place. 💖' },
  { src: 'assets/images/photo8.jpg', caption: 'Always and forever, yours ❤️',       msg: 'No matter what, I will always choose you. Always. ❤️' },
];

const videos = [
  {
    id:    '1J3aUD5l9KwTxp-LKYfBnOfpVBT2q5bQ7',
    title: 'Our First Memory 🎬',
    desc:  'A moment I will treasure forever.'
  },
  {
    id:    '1GVcSYg-MMkH7Io_ysCGxDJ1oKSzodr9S',
    title: 'Together Always 💕',
    desc:  'Every second with you is a gift.'
  },
];

const timeline = [
  { title: 'The Day We Met',               date: '18-06-2021',     desc: 'The universe conspired to bring us together. 💫' },
  { title: 'Our First Special Memory',     date: '08-10-2021', desc: 'A moment that changed everything. 🌹' },
  { title: 'The Beginning of Our Journey', date: '05-12-2021',  desc: 'Hand in hand, heart in heart. 💍' },
  { title: 'Our Wedding Day',              date: '20-02-2022',    desc: 'The most beautiful day of my life. ❤️' },
  { title: 'Our Beautiful Moments',        date: 'Every Day',         desc: 'Every ordinary day became extraordinary with you. ✨' },
  { title: 'Today – Your Birthday',        date: '30-12-2026🎂',      desc: 'Celebrating the most wonderful person in my world. 🎉' },
];

/* ══════════════════════════════
   LOADER — never hangs
══════════════════════════════ */
function hideLoader() {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hide');
}
/* fire on DOMContentLoaded (fast) with a short delay for paint */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(hideLoader, 800);
});
/* hard fallback — if window.load fires later, hide immediately */
window.addEventListener('load', hideLoader);

/* ══════════════════════════════
   HEARTS CANVAS
══════════════════════════════ */
const canvas = document.getElementById('heartsCanvas');
const ctx    = canvas.getContext('2d');
let hearts   = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function spawnHeart() {
  const palette = ['#5b9cf6','#a78bfa','#34d399','#93c5fd','#c4b5fd','#f472b6'];
  hearts.push({
    x:       Math.random() * canvas.width,
    y:       canvas.height + 20,
    size:    Math.random() * 11 + 5,
    speed:   Math.random() * 0.9 + 0.25,
    opacity: Math.random() * 0.3 + 0.08,
    drift:   (Math.random() - 0.5) * 0.45,
    color:   palette[Math.floor(Math.random() * palette.length)],
  });
}

function drawHeart(x, y, s, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle   = color;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x, y-s*.3, x-s*.5, y-s*.8, x-s*.5, y-s*.5);
  ctx.bezierCurveTo(x-s*.5, y-s*1.1, x, y-s*1.1, x, y-s*.7);
  ctx.bezierCurveTo(x, y-s*1.1, x+s*.5, y-s*1.1, x+s*.5, y-s*.5);
  ctx.bezierCurveTo(x+s*.5, y-s*.8, x, y-s*.3, x, y);
  ctx.fill();
  ctx.restore();
}

let fc = 0;
function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (++fc % 24 === 0) spawnHeart();
  hearts = hearts.filter(h => h.y > -30);
  hearts.forEach(h => {
    h.y -= h.speed;
    h.x += h.drift;
    h.opacity = Math.max(0, h.opacity - 0.0007);
    drawHeart(h.x, h.y, h.size, h.color, h.opacity);
  });
  requestAnimationFrame(animateHearts);
}
animateHearts();

/* ══════════════════════════════
   MUSIC
══════════════════════════════ */
const audio    = document.getElementById('bgMusic');
const playBtn  = document.getElementById('playBtn');
const muteBtn  = document.getElementById('muteBtn');
const progress = document.getElementById('progress');
const eq       = document.querySelector('.eq');

function togglePlay() {
  if (audio.paused) {
    audio.play().catch(() => {});
    playBtn.textContent = '⏸';
    eq.classList.remove('paused');
  } else {
    audio.pause();
    playBtn.textContent = '▶';
    eq.classList.add('paused');
  }
}
playBtn.addEventListener('click', togglePlay);
muteBtn.addEventListener('click', () => {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? '🔇' : '🔊';
});
audio.addEventListener('timeupdate', () => {
  if (audio.duration) progress.value = (audio.currentTime / audio.duration) * 100;
});
progress.addEventListener('input', () => {
  if (audio.duration) audio.currentTime = (progress.value / 100) * audio.duration;
});

/* ══════════════════════════════
   OPENING — fix: single handler, no double-fire
══════════════════════════════ */
const opening  = document.getElementById('opening');
const mainSite = document.getElementById('mainSite');
let   opened   = false;

function spawnOpenHearts() {
  const wrap   = document.getElementById('openHearts');
  if (!wrap) return;
  const emojis = ['❤️','🧡','💜','💙','💚','✨','🌹','💫'];
  for (let i = 0; i < 24; i++) {
    const h = document.createElement('div');
    h.className = 'oh';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.cssText = `
      --x:${Math.random()*100}%;
      --d:${6 + Math.random()*8}s;
      --delay:${Math.random()*7}s;
      font-size:${1.1 + Math.random()*1.6}rem;
    `;
    wrap.appendChild(h);
  }
}
spawnOpenHearts();

function handleOpen() {
  if (opened) return;
  opened = true;

  audio.play().catch(() => {});
  playBtn.textContent = '⏸';
  eq.classList.remove('paused');

  opening.style.transition = 'opacity 1.1s ease';
  opening.style.opacity    = '0';
  opening.style.pointerEvents = 'none';

  setTimeout(() => {
    opening.style.display = 'none';
    mainSite.classList.remove('hidden');
    /* force reflow so transition fires */
    mainSite.getBoundingClientRect();
    mainSite.style.opacity    = '0';
    mainSite.style.transition = 'opacity 1s ease';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        mainSite.style.opacity = '1';
        initReveal();
      });
    });
  }, 1100);
}

/* single delegated listener — button click OR anywhere on section */
document.getElementById('openBtn').addEventListener('click', e => {
  e.stopPropagation();
  handleOpen();
});
opening.addEventListener('click', handleOpen);

/* ══════════════════════════════
   SCROLL HELPER
══════════════════════════════ */
function sTo(sel) {
  document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' });
}
window.sTo = sTo;

/* ══════════════════════════════
   PHOTO MESSAGE MODAL
══════════════════════════════ */
function buildModal() {
  const modal = document.createElement('div');
  modal.id = 'photoModal';
  modal.innerHTML = `
    <div class="pm-backdrop"></div>
    <div class="pm-card">
      <button class="pm-close">✕</button>
      <div class="pm-img-wrap">
        <img id="pmImg" src="" alt=""/>
      </div>
      <div class="pm-body">
        <p class="pm-caption" id="pmCaption"></p>
        <p class="pm-msg"    id="pmMsg"></p>
        <p class="pm-sign script-font">— Your Mrs. Gelhu ❤️</p>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const close = () => modal.classList.remove('open');
  modal.querySelector('.pm-close').addEventListener('click', close);
  modal.querySelector('.pm-backdrop').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

function openPhotoModal(i) {
  const modal = document.getElementById('photoModal');
  document.getElementById('pmImg').src         = photos[i].src;
  document.getElementById('pmCaption').textContent = photos[i].caption;
  document.getElementById('pmMsg').textContent     = photos[i].msg;
  modal.classList.add('open');
}

/* ══════════════════════════════
   MOSAIC COLLAGE
══════════════════════════════ */
function buildMosaic() {
  buildModal();
  const grid = document.getElementById('mosaicGrid');
  photos.forEach((p, i) => {
    const cell = document.createElement('div');
    cell.className = 'mc';
    cell.innerHTML = `
      <img src="${p.src}" alt="Memory ${i+1}"
        onerror="this.style.opacity='.12'" loading="lazy"/>
      <div class="mc-overlay">
        <span class="mc-caption">${p.caption}</span>
      </div>
      <span class="mc-hint">💬 Tap</span>
    `;
    cell.addEventListener('click', () => openPhotoModal(i));
    grid.appendChild(cell);
  });
}

/* ══════════════════════════════
   VIDEOS — Google Drive 2-up
══════════════════════════════ */
function buildVideos() {
  const wrap = document.getElementById('videoGrid');
  videos.forEach((v, idx) => {
    const card = document.createElement('div');
    card.className = 'vc-card reveal';
    card.innerHTML = `
      <div class="vc-badge">Memory ${idx + 1}</div>
      <iframe
        src="https://drive.google.com/file/d/${v.id}/preview"
        allow="autoplay"
        allowfullscreen
        loading="lazy"
        title="${v.title}"
      ></iframe>
      <div class="vc-label">
        <h3>${v.title}</h3>
        <p>${v.desc}</p>
      </div>
    `;
    wrap.appendChild(card);
  });
}

/* ══════════════════════════════
   TIMELINE
══════════════════════════════ */
function buildTimeline() {
  const wrap = document.getElementById('tlWrap');
  timeline.forEach(t => {
    const item = document.createElement('div');
    item.className = 'tl-item';
    item.innerHTML = `
      <div class="tl-dot"></div>
      <div class="tl-card">
        <h3>${t.title}</h3>
        <div class="tl-date">${t.date}</div>
        <p>${t.desc}</p>
      </div>
    `;
    wrap.appendChild(item);
  });
}

/* ══════════════════════════════
   CAKE
══════════════════════════════ */
document.getElementById('blowBtn').addEventListener('click', () => {
  ['f1','f2','f3','f4','f5'].forEach((id, i) => {
    setTimeout(() => {
      const flame = document.getElementById(id);
      if (!flame) return;
      flame.classList.add('out');
      const halo = flame.nextElementSibling;
      if (halo) { halo.style.transition = 'opacity .5s'; halo.style.opacity = '0'; }
    }, i * 160);
  });
  setTimeout(() => {
    document.getElementById('wishMsg').classList.remove('hidden');
    launchConfetti();
  }, 1000);
});

function launchConfetti() {
  const wrap   = document.getElementById('confettiWrap');
  const colors = ['#5b9cf6','#a78bfa','#34d399','#93c5fd','#fff','#38bdf8','#818cf8'];
  for (let i = 0; i < 100; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = `
      left:${Math.random()*100}%;
      top:${Math.random()*20}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-delay:${Math.random()*1.8}s;
      animation-duration:${2.2+Math.random()*1.5}s;
      transform:rotate(${Math.random()*360}deg);
      border-radius:${Math.random()>.5?'50%':'3px'};
      width:${6+Math.random()*6}px;
      height:${6+Math.random()*6}px;
    `;
    wrap.appendChild(p);
    setTimeout(() => p.remove(), 5000);
  }
}

/* ══════════════════════════════
   LETTER REVEAL
══════════════════════════════ */
function revealLetter() {
  document.querySelectorAll('.letter-body p').forEach((p, i) => {
    setTimeout(() => p.classList.add('visible'), i * 260);
  });
}

/* ══════════════════════════════
   INIT — intersection observer
══════════════════════════════ */
function initReveal() {
  buildMosaic();
  buildVideos();
  buildTimeline();

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('visible');
      if (el.closest('#letter')) revealLetter();
      el.querySelectorAll?.('.fade-line').forEach((l, i) =>
        setTimeout(() => l.classList.add('visible'), i * 360));
      obs.unobserve(el);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal, .letter-card, .finale-inner').forEach(el => obs.observe(el));

  const tlObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); tlObs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.tl-card').forEach(c => tlObs.observe(c));
}
