// Flocking demo with the rules and numbers of the MATLAB project: 50 agents, a slightly faster predator, no leader.
{
const cv = document.getElementById("flock"), btn = document.getElementById("still"), g = cv.getContext("2d");
const W = 140, H = 100, N = 50, SIGHT = 15, SPACE = 4, FAST = 2, STEP = 100; // world size, agents, how far they see, personal space, top speed, ms per step
const rnd = k => Math.random() * k, mod = (a, n) => ((a % n) + n) % n;
let flock = Array.from({ length: N }, () => ({ x: rnd(W), y: rnd(H), vx: rnd(2) - 1, vy: rnd(2) - 1 }));
const hunter = { x: W / 2, y: H / 2, vx: 1.12, vy: 2.24 };

function step() {
  flock = flock.map(a => {
    let sx = 0, sy = 0, ax = 0, ay = 0, cx = 0, cy = 0, n = 0;
    for (const b of flock) {
      if (b === a) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6;
      if (d > SIGHT) continue;
      n++; ax += b.vx; ay += b.vy; cx += dx; cy += dy;
      if (d < SPACE) { sx -= dx / d; sy -= dy / d; }
    }
    let vx = a.vx + .5 * sx, vy = a.vy + .5 * sy;                                              // separation
    if (n) { vx += .15 * (ax / n - a.vx) + .05 * cx / n; vy += .15 * (ay / n - a.vy) + .05 * cy / n; } // alignment and cohesion
    const px = a.x - hunter.x, py = a.y - hunter.y, p = Math.hypot(px, py) || 1e-6;
    if (p < SIGHT * 1.5) { vx += 5 * px / p; vy += 5 * py / p; }                               // flee
    const s = Math.hypot(vx, vy); if (s > FAST) { vx *= FAST / s; vy *= FAST / s; }
    return { x: mod(a.x + vx, W), y: mod(a.y + vy, H), vx, vy };
  });
  hunter.x = mod(hunter.x + hunter.vx, W); hunter.y = mod(hunter.y + hunter.vy, H);
}

let C; // colours come from the page's theme
const paint = () => { const css = getComputedStyle(document.documentElement), v = n => css.getPropertyValue(n).trim(); C = { trace: v("--trace"), copper: v("--copper") }; };
paint();

// Between two steps everything glides along its own speed, so the motion looks smooth.
function draw(part) {
  const w = Math.round(cv.clientWidth * Math.min(devicePixelRatio, 2)), h = Math.round(w * H / W);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  g.setTransform(w / W, 0, 0, w / W, 0, 0); g.clearRect(0, 0, W, H);
  const arrow = (o, r, colour) => {
    g.save(); g.translate(o.x + o.vx * part, o.y + o.vy * part); g.rotate(Math.atan2(o.vy, o.vx));
    g.beginPath(); g.moveTo(r, 0); g.lineTo(-r * .8, r * .62); g.lineTo(-r * .45, 0); g.lineTo(-r * .8, -r * .62); g.closePath(); g.fillStyle = colour; g.fill(); g.restore();
  };
  g.beginPath(); g.arc(hunter.x + hunter.vx * part, hunter.y + hunter.vy * part, SIGHT, 0, 7); g.strokeStyle = C.copper + "88"; g.lineWidth = .3; g.setLineDash([1.4, 1.4]); g.stroke(); g.setLineDash([]);
  for (const a of flock) arrow(a, 1.9, C.trace);
  arrow(hunter, 3, C.copper);
}

let on = !matchMedia("(prefers-reduced-motion: reduce)").matches, seen = false, last = 0, due = 0, raf = 0;
function frame(t) {
  raf = on && seen ? requestAnimationFrame(frame) : 0;
  due += Math.min(t - last, 200); last = t;
  while (due >= STEP) { step(); due -= STEP; }
  draw(due / STEP);
}
const go = () => { btn.textContent = on ? "Pause" : "Play"; if (on && seen && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
for (let i = 0; i < 60; i++) step(); // start with groups already formed
draw(0); go(); btn.hidden = false;
btn.addEventListener("click", () => { on = !on; go(); });
new IntersectionObserver(e => { seen = e[0].isIntersecting; go(); }).observe(cv);
addEventListener("look", () => { paint(); draw(due / STEP); });
addEventListener("resize", () => draw(due / STEP));
}
