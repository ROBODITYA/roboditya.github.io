// Sorting cell: parcels ride a moving belt, and two UR5 arms each pick one colour and drop it in a bin.
import * as THREE from "./vendor/three.module.min.js";
import { RoomEnvironment } from "./vendor/RoomEnvironment.js";
import { Arm, UR5, DOWN, light, mats } from "./robot.js";

const box = document.getElementById("sort"), cv = document.getElementById("line"), btn = document.getElementById("pause");
const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1400 / 760, .1, 30);
const { sun } = light(scene, renderer, new RoomEnvironment(), 1.5);
if (innerWidth < 700) sun.shadow.mapSize.set(1024, 1024); // lighter on phones
cam.position.set(-.55, 1.28, 3.1); cam.lookAt(0, .36, -.14);

const TOP = .2, SPEED = .17, STEP = .31, SIZE = .13;   // belt height, belt speed (m/s), parcel spacing and size
const END = 1.02, PERIOD = STEP * 3 / SPEED;            // half the belt's length; seconds between parcels of one colour
const COLOURS = [0x5b9bc8, 0xcfa76c, 0xe6e8ea];         // left arm, right arm, passes through

const mat = (color, roughness = .5) => new THREE.MeshStandardMaterial({ color, roughness, metalness: .08 });
const block = (w, h, d, m, x, y, z, up = scene) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; up.add(o); return o; };
const picture = (w, h, paint) => { const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

// Belt with fine cross ribs, so its movement can be seen.
const ribs = picture(128, 8, g => { g.fillStyle = "#3b3e42"; g.fillRect(0, 0, 128, 8); g.fillStyle = "#6b7076"; g.fillRect(0, 0, 7, 8); });
ribs.wrapS = THREE.RepeatWrapping; const RIB = .1; ribs.repeat.x = END * 2 / RIB;
block(END * 2, .014, .3, mats.dark, 0, TOP - .009, 0);
const top = new THREE.Mesh(new THREE.PlaneGeometry(END * 2, .3), new THREE.MeshStandardMaterial({ map: ribs, roughness: .75 }));
top.rotation.x = -Math.PI / 2; top.position.y = TOP; top.receiveShadow = true; scene.add(top);
for (const z of [-1, 1]) {
  block(END * 2, .04, .016, mats.metal, 0, TOP - .014, z * .16);
  for (const x of [-.95, -.32, .32, .95]) block(.025, TOP - .03, .025, mats.metal, x, (TOP - .03) / 2, z * .15);
}
// Hoods at both ends: the camera gate where parcels come in, and the way out.
for (const s of [-1, 1]) {
  const shell = mats.joint, x = s * (END - .03);
  block(.2, .02, .36, shell, x, TOP + .2, 0);
  for (const z of [-1, 1]) block(.2, .24, .02, shell, x, TOP + .09, z * .17);
  block(.012, .2, .32, mats.dark, x + s * .09, TOP + .1, 0);
  block(.2, .012, .362, mats.cap, x, TOP + .168, 0).scale.set(1.004, 1, 1.004);
}

// Parcels with a QR style label
const label = mat(0xffffff, .6);
label.map = picture(210, 210, g => {
  g.fillStyle = "#fff"; g.fillRect(0, 0, 210, 210);
  let v = 7; const dark = () => (v = v * 16807 % 2147483647) % 2; g.fillStyle = "#17181a";
  for (let i = 1; i < 20; i++) for (let j = 1; j < 20; j++) if (dark()) g.fillRect(i * 10, j * 10, 10, 10);
  for (const [x, y] of [[10, 10], [130, 10], [10, 130]]) for (const [o, s, c] of [[-10, 90, "#fff"], [0, 70, "#17181a"], [10, 50, "#fff"], [20, 30, "#17181a"]]) { g.fillStyle = c; g.fillRect(x + o, y + o, s, s); }
});
const skins = COLOURS.map(c => mat(c, .55)), COUNT = Math.ceil((END * 2 + .3) / STEP / 3) + 2;
const pool = skins.map(m => Array.from({ length: COUNT }, () => {
  const g = new THREE.Group(); block(SIZE * .8, SIZE, .045, m, 0, SIZE / 2, 0, g);
  const l = new THREE.Mesh(new THREE.PlaneGeometry(.072, .072), label); l.position.set(0, SIZE * .48, .0232); g.add(l); scene.add(g); return g;
}));

// Arms and their bins
const cells = [-1, 1].map((s, kind) => {
  const arm = new Arm(UR5); arm.position.set(s * .62, 0, -.42); scene.add(arm);
  const bin = new THREE.Vector3(s * .2, 0, -.47), H = .31, w = .2, d = .17;
  for (const k of [-1, 1]) { block(w, H, .01, mats.joint, bin.x, H / 2, bin.z + k * d / 2); block(.01, H, d, mats.joint, bin.x + k * w / 2, H / 2, bin.z); }
  block(w - .01, .01, d - .01, mats.dark, bin.x, .01, bin.z);
  for (const k of [-1, 1]) block(w + .004, .045, .012, skins[kind], bin.x, H - .035, bin.z + k * d / 2);
  // x where the gripper meets the parcel, and the time the first parcel of this colour gets there
  const meet = s * .62 - .06;
  return { arm, bin, kind, meet, rim: H };
});

const ease = (u, a = 0, b = 1) => { u = Math.max(0, Math.min(1, (u - a) / (b - a))); return u * u * (3 - 2 * u); };
const START = -END - .02;
// Parcel n of a colour enters at this time; the scene has always been running, so n can be negative.
const enters = (kind, n) => (n * 3 + kind) * STEP / SPEED;
const GRIP = SIZE - .012, HIGH = TOP + .2 + GRIP;
// One cycle, in seconds after the gripper starts down: down, close, up, over to the bin, down, open, up, back.
const T = { down: .4, shut: .55, up: .95, over: 2.05, low: 2.4, open: 2.52, clear: 2.8 };

// Blend two points by turning around the arm's base, the way the real joints move.
function swing(base, a, b, u) {
  const ax = a.x - base.x, az = a.z - base.z, bx = b.x - base.x, bz = b.z - base.z;
  const r = THREE.MathUtils.lerp(Math.hypot(ax, az), Math.hypot(bx, bz), u), A = Math.atan2(az, ax);
  let d = Math.atan2(bz, bx) - A; d = Math.atan2(Math.sin(d), Math.cos(d));
  return new THREE.Vector3(base.x + r * Math.cos(A + d * u), 0, base.z + r * Math.sin(A + d * u));
}

function pose(t, settle = 6) {
  ribs.offset.x = -(t * SPEED / RIB) % 1;
  let worst = 0;
  const taken = [];
  for (const c of cells) {
    const wait = (c.meet - START) / SPEED, n = Math.floor((t - wait - c.kind * STEP / SPEED) / PERIOD), s = t - wait - enters(c.kind, n);
    const target = k => new THREE.Vector3(START + (t - enters(c.kind, k)) * SPEED, 0, 0); // parcel k on the belt
    const low = TOP + GRIP, drop = c.rim + .02 + GRIP * .55;
    let p;
    if (s < T.up) { p = target(n); p.y = s < T.down ? THREE.MathUtils.lerp(HIGH, low, ease(s / T.down)) : THREE.MathUtils.lerp(low, HIGH, ease(s, T.shut, T.up)); }
    else if (s < T.over) { p = swing(c.arm.position, target(n), c.bin, ease(s, T.up, T.over)); p.y = HIGH; }
    else if (s < T.clear) { p = c.bin.clone(); p.y = s < T.low ? THREE.MathUtils.lerp(HIGH, drop, ease(s, T.over, T.low)) : THREE.MathUtils.lerp(drop, HIGH, ease(s, T.open, T.clear)); }
    else { p = swing(c.arm.position, c.bin, target(n + 1), ease(s, T.clear, PERIOD)); p.y = HIGH; }
    c.arm.open(s < T.down ? .075 : s < T.shut ? THREE.MathUtils.lerp(.075, .047, ease(s, T.down, T.shut)) : s < T.low ? .047 : THREE.MathUtils.lerp(.047, .075, ease(s, T.low, T.open)));
    worst = Math.max(worst, c.arm.reach(p, DOWN, settle));
    taken[c.kind] = { n, s, p };
  }
  pool.forEach((list, kind) => {
    const newest = Math.floor((t - enters(kind, 0)) / PERIOD);
    list.forEach((g, i) => {
      const n = newest - i, x = START + (t - enters(kind, n)) * SPEED, h = taken[kind];
      g.position.set(x, TOP, 0); g.visible = x < END - .04;
      if (!h || n > h.n) return;
      if (n < h.n) { g.visible = false; return; }
      if (h.s >= T.low) { // let go: fall into the bin
        const f = h.s - T.low - .06, y0 = cells[kind].rim + .02 - GRIP * .45, y = y0 - (f > 0 ? 4.9 * f * f : 0);
        g.position.set(cells[kind].bin.x, Math.max(.015, y), cells[kind].bin.z); g.visible = y > .015;
      } else if (h.s >= T.down) g.position.set(h.p.x, h.p.y - GRIP, h.p.z);
    });
  });
  return worst;
}

const draw = () => renderer.render(scene, cam);
function fit() {
  if (!box.clientWidth) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(box.clientWidth, box.clientHeight, false);
  cam.aspect = box.clientWidth / box.clientHeight; cam.updateProjectionMatrix(); draw();
}

let now = 9, last = 0, raf = 0, seen = false, on = !matchMedia("(prefers-reduced-motion: reduce)").matches;
function tick(t) { now += Math.min(.05, (t - last) / 1000); last = t; pose(now); draw(); raf = requestAnimationFrame(tick); }
function run() {
  cancelAnimationFrame(raf); raf = 0; btn.textContent = on ? "Pause" : "Play";
  if (on && seen) { last = performance.now(); raf = requestAnimationFrame(tick); }
}
// Find a first pose for each arm: try a few directions until the solver lands on one.
for (let k = 0; k < 12 && pose(now, 200) > 1e-3; k++) for (const c of cells) c.arm.set([-1.6 + (k % 6) * .5 - 1.2, -1.6, 1.9, -1.9, -1.57, k < 6 ? 0 : 1.5]);
fit(); box.classList.add("ready"); btn.hidden = false; run();
btn.addEventListener("click", () => { on = !on; run(); });
new ResizeObserver(fit).observe(box);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(box);
// For tests: run to a time in seconds and report the inverse kinematics error and the fastest joint.
cv.seek = t => {
  on = false; run(); let worst = 0, fast = 0;
  for (; now < t; now += 1 / 60) { const q = cells.map(c => c.arm.q); worst = Math.max(worst, pose(now)); cells.forEach((c, i) => c.arm.q.forEach((v, k) => { fast = Math.max(fast, Math.abs(v - q[i][k]) * 60); })); }
  draw(); return { worst, fast };
};
