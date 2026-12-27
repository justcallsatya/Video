const $ = id => document.getElementById(id);
const video = $('video'), music = $('music'), mute = $('mute');

// Floating hearts and glowing particles
for (let i = 0; i < 34; i++) {
  const el = document.createElement('i');
  if (i % 2) el.className = 'dot'; else el.textContent = '♥';
  el.style.cssText = `left:${Math.random() * 100}%;font-size:${12 + Math.random() * 22}px;animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
  $('sky').appendChild(el);
}

// Page transitions
function show(id) {
  const old = document.querySelector('.page.active'), next = $(id);
  old.classList.remove('active');
  setTimeout(() => {
    old.hidden = true;
    next.hidden = false;
    window.scrollTo(0, 0);
    next.offsetWidth; // restart the transition
    next.classList.add('active');
  }, 500);
}

// Page 1: video
$('play').onclick = () => {
  video.play().then(() => {
    $('play').hidden = true;
    video.controls = true;
  }).catch(() => {});
};
video.onplay = () => { $('play').hidden = true; music.pause(); };
video.onended = () => { $('next').hidden = false; };
function videoFailed() {
  $('videoError').hidden = false;
  $('play').hidden = true;
  $('next').hidden = false; // never leave the visitor stuck
}
video.onerror = videoFailed;
if (video.error) videoFailed();
$('next').onclick = () => { video.pause(); startMusic(); show('p2'); };

// Optional music: the button appears only if music.mp3 exists
music.volume = 0.3;
const musicReady = () => { mute.hidden = false; };
music.oncanplay = musicReady;
if (music.readyState > 2) musicReady();
function startMusic() { music.play().catch(() => {}); }
mute.onclick = () => {
  // If music is not playing yet, the first tap starts it
  if (music.paused) { music.muted = false; video.pause(); startMusic(); }
  else music.muted = !music.muted;
  mute.textContent = music.muted ? '🔇' : '🔊';
  mute.setAttribute('aria-label', music.muted ? 'Unmute music' : 'Mute music');
};

// Page 2: YES and NO
let noCount = 0;
$('no').onclick = () => {
  noCount++;
  const no = $('no');
  if (noCount >= 3) {
    no.classList.add('gone');
    no.disabled = true;
    setTimeout(() => { no.hidden = true; }, 500);
  } else {
    no.style.setProperty('--s', noCount === 1 ? 0.75 : 0.52);
    no.style.setProperty('--r', noCount === 1 ? '-12deg' : '14deg');
    no.textContent = noCount === 1 ? 'Are you sure? 🥺' : 'Really?? 😭';
  }
};
$('yes').onclick = () => {
  $('choices').hidden = true;
  $('joy').hidden = false;
  for (let i = 0; i < 70; i++) {
    const h = document.createElement('span');
    h.className = 'burst';
    h.textContent = ['❤️', '💖', '💕', '✨'][i % 4];
    h.style.setProperty('--x', `${(Math.random() - 0.5) * 100}vw`);
    h.style.setProperty('--y', `${(Math.random() - 0.5) * 100}vh`);
    h.style.animationDelay = `${Math.random() * 0.6}s`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 2600);
  }
};
$('continue').onclick = () => show('p3');
