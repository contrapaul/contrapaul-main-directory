const reel = document.getElementById('reel');
const toggle = document.getElementById('toggle');

// The button always says what it will do, whoever started or stopped the video.
const label = () => { toggle.textContent = reel.paused ? 'Play video' : 'Pause video'; };
reel.addEventListener('play', label);
reel.addEventListener('pause', label);
toggle.addEventListener('click', () => (reel.paused ? start() : reel.pause()));
toggle.hidden = false;

// A phone in low power mode refuses to start: the poster and a Play button stay.
function start() { reel.play().catch(label); }

// Safari will not play a video from a host that ignores range requests, and
// Cloudflare's pages.dev previews do. Fetch the whole file once and play that.
reel.addEventListener('error', async () => {
  const res = await fetch('media/wide.mp4');
  if (!res.ok) return;
  reel.src = URL.createObjectURL(await res.blob());
  start();
}, { once: true });

const wantsStill = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
if (wantsStill) label(); else start();

// Link groups: one open at a time, in the space the description otherwise fills.
const groups = [...document.querySelectorAll('.menu button')];
function open(group) {
  for (const b of groups) b.setAttribute('aria-expanded', b === group);
  document.querySelector('.slot > .is-open').classList.remove('is-open');
  document.getElementById(group ? group.getAttribute('aria-controls') : 'menu-none').classList.add('is-open');
}
const opened = () => groups.find((b) => b.getAttribute('aria-expanded') === 'true');
for (const b of groups) b.addEventListener('click', () => open(b === opened() ? null : b));
document.addEventListener('keydown', (e) => {
  const group = opened();
  if (e.key !== 'Escape' || !group) return;
  open(null);
  group.focus();
});

// Comparison for tall screens: /video/?framed aims the crop at each shot's subject.
// Without it the crop stays in the centre. Each row is [shot start in seconds,
// horizontal object-position in %]. Wide screens show the full width either way.
const SHOTS = [
  [0, 68], [3.67, 68], [6.92, 53], [10.76, 50], [16.81, 50], [19.94, 20],
  [24.61, 50], [28.95, 39], [33.78, 55], [38.54, 28], [43.04, 57], [46.84, 36],
];
if (new URLSearchParams(location.search).has('framed') && reel.requestVideoFrameCallback) {
  const aim = (now, { mediaTime }) => {
    // 0.02: half a frame, so a rounded start time still matches its first frame.
    const shot = SHOTS.findLast(([from]) => mediaTime + 0.02 >= from);
    reel.style.objectPosition = `${shot[1]}% 50%`;
    reel.requestVideoFrameCallback(aim);
  };
  reel.style.objectPosition = `${SHOTS[0][1]}% 50%`;
  reel.requestVideoFrameCallback(aim);
}
