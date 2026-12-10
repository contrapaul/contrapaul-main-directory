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

// Link groups: one open at a time, all in the same space under the menu.
const groups = [...document.querySelectorAll('.menu button')];
function open(group) {
  for (const b of groups) {
    b.setAttribute('aria-expanded', b === group);
    document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-open', b === group);
  }
}
const opened = () => groups.find((b) => b.getAttribute('aria-expanded') === 'true');
for (const b of groups) b.addEventListener('click', () => open(b === opened() ? null : b));
document.addEventListener('keydown', (e) => {
  const group = opened();
  if (e.key !== 'Escape' || !group) return;
  open(null);
  group.focus();
});
