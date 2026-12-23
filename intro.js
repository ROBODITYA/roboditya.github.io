// Intro. In the dark, Aaditya takes letters out of a crate and hands them to a UR10, which sets them on
// two shelves in random order. He jumps to put up the last one himself. Only then do the lights come up.
import * as THREE from "./vendor/three.module.min.js";
import { RoomEnvironment } from "./vendor/RoomEnvironment.js";
import { Arm, UR10, DOWN, light, mats } from "./robot.js";
import { Avatar } from "./avatar.js";
import LETTERS from "./letters.js";

const box = document.getElementById("cell"), cv = document.getElementById("arm"), stage = document.getElementById("stage");
const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, .1, 30);
const { floor, sun } = light(scene, renderer, new RoomEnvironment(), 1.8);
if (innerWidth < 700) sun.shadow.mapSize.set(1024, 1024); // lighter on phones

const V = (x, y, z) => new THREE.Vector3(x, y, z), { lerp, degToRad: rad } = THREE.MathUtils;
const clamp = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), ease = t => t * t * (3 - 2 * t);
const add = (up, geo, mat, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; up.add(o); return o; };
const CAP = .14, DEEP = .036, GAP = .009;        // letter height, thickness and spacing in metres
const EYE = .5, MID = .575, TALL = .735;          // camera height, and the middle and half height of the picture
const LEFT = -.62, WIDE = 1.12;                  // the upper shelf's left end and width
const ROWS = [{ y: .58, z: 0, max: WIDE }, { y: .345, z: .15, max: .84 }]; // the lower shelf stands in front, so the gripper can reach it from above

// Everything that stands behind the name is petrol, so the ivory letters stay easy to read.
const frame = new THREE.MeshStandardMaterial({ color: 0x1f5f6a, roughness: .55, metalness: .2 });

// The arm stands on a pedestal on the right.
const STAND = .5, arm = new Arm(UR10); arm.position.set(.69, STAND, -.37); scene.add(arm);
add(scene, new THREE.CylinderGeometry(.075, .075, STAND - .02, 48), frame, .69, STAND / 2, -.37);
for (const y of [.01, STAND - .008]) add(scene, new THREE.CylinderGeometry(.12, .12, y > .1 ? .016 : .02, 48), frame, .69, y, -.37);
const HOME = V(.27, .93, 0);

// Two shelves for the name.
const board = (w, h, d, x, y, z) => add(scene, new THREE.BoxGeometry(w, h, d), frame, x, y, z), MIDX = LEFT + WIDE / 2;
board(WIDE + .02, .014, .1, MIDX, ROWS[0].y - .007, ROWS[0].z);
const lower = [board(WIDE + .02, .014, .17, MIDX, ROWS[1].y - .007, .125)];
for (const x of [LEFT + .03, LEFT + WIDE - .03]) board(.014, ROWS[0].y - .014, .014, x, (ROWS[0].y - .014) / 2, .033);

// The crate with the letters, and where Aaditya stands to hand them over.
const SPOT = V(-.36, 0, .38), GIVE = V(-.1, .31, .38), CRATE = { w: .29, h: .125, d: .17 }, wood = new THREE.MeshStandardMaterial({ color: 0xc9b794, roughness: .8 });
for (const s of [-1, 1]) for (const y of [.032, .094]) {
  add(scene, new THREE.BoxGeometry(CRATE.w, .054, .01), wood, GIVE.x, y, GIVE.z + s * CRATE.d / 2); add(scene, new THREE.BoxGeometry(.01, .054, CRATE.d), wood, GIVE.x + s * CRATE.w / 2, y, GIVE.z);
}
for (const s of [-1, 1]) for (const q of [-1, 1]) add(scene, new THREE.BoxGeometry(.016, CRATE.h, .016), wood, GIVE.x + s * (CRATE.w / 2 - .008), CRATE.h / 2, GIVE.z + q * (CRATE.d / 2 - .003));

const walker = new Avatar(); scene.add(walker);

// Stage light: spots with pools on the floor, one on the gripper and one on Aaditya.
const pool = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, "#ffffffb0"); r.addColorStop(.5, "#ffffff48"); r.addColorStop(1, "#ffffff00"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const spots = [.62, .46].map(size => {
  const l = new THREE.SpotLight(0xfff3e0, 0, 0, .2, .8, 0); scene.add(l, l.target);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(size * 2, size * 2), new THREE.MeshBasicMaterial({ map: pool, color: 0x9ccbd0, transparent: true, depthWrite: false }));
  p.rotation.x = -Math.PI / 2; p.position.y = .001; scene.add(p);
  return { aim(at, power) { l.position.set(at.x - .3, 3, at.z + 1.6); l.target.position.copy(at); l.intensity = 5 * power; p.position.set(at.x, .001, at.z); p.material.opacity = .42 * power; p.visible = power > 0; } };
});

const ink = new THREE.MeshStandardMaterial({ color: 0xf8efdf, roughness: .42, metalness: .05 });
const edge = new THREE.MeshStandardMaterial({ color: 0xa04a26, roughness: .5, metalness: .15 }); // copper sides
const shapes = {};
function letter(c) {
  if (!shapes[c]) {
    // Every capital has one outer outline, the largest; the others are its holes.
    const paths = [], s = CAP * .985;
    for (const [k, ...n] of LETTERS[c].d) { if (k === "M") paths.push(new THREE.Shape().moveTo(...n)); else paths.at(-1)[k === "L" ? "lineTo" : "quadraticCurveTo"](...n); }
    const area = p => Math.abs(THREE.ShapeUtils.area(p.getPoints(6)));
    const [outer, ...holes] = paths.sort((a, b) => area(b) - area(a)); outer.holes = holes;
    shapes[c] = new THREE.ExtrudeGeometry(outer, { depth: DEEP / s, bevelEnabled: true, bevelSize: .004, bevelThickness: .004, bevelSegments: 2, curveSegments: 10 })
      .translate(-LETTERS[c].g, .006, -DEEP / s / 2).scale(s, s, s);
  }
  return add(scene, shapes[c], [ink, edge]);
}

let items = [], order = [], moves = [], given = [], now = 0, size = CAP, first, act, reveal = 0, finish = 0;
function write(text) {
  for (const i of items) scene.remove(i.mesh);
  items = []; moves = []; given = []; now = 0;
  // Split the name over two rows, as evenly as its words allow.
  const words = text.split(" "); let rows = [text];
  for (let i = 1; i < words.length; i++) { const two = [words.slice(0, i).join(" "), words.slice(i).join(" ")]; if (i === 1 || Math.max(...two.map(v => v.length)) < Math.max(...rows.map(v => v.length))) rows = two; }
  for (const o of lower) o.visible = rows.length > 1;
  // Long names get smaller letters, so every one stays on the shelf and within the arm's reach.
  const len = (row, s) => [...row].reduce((x, c) => x + (c === " " ? s * .34 : LETTERS[c].w * s + GAP), -GAP);
  size = Math.min(.185, ...rows.map((row, n) => (ROWS[n].max + GAP - row.length * GAP) / (len(row, 1) + GAP - row.length * GAP)));
  // The upper row starts at the left end, where he jumps, unless its second letter would be too far for the arm.
  // The lower row is centred under it.
  const two = rows[0].replace(" ", "")[1], from = two ? Math.max(LEFT, -.44 - LETTERS[rows[0][0]].w * size - GAP - LETTERS[two].g * size) : LEFT;
  rows.forEach((row, n) => {
    let x = n ? Math.max(MIDX - ROWS[1].max / 2, from + (len(rows[0], size) - len(row, size)) / 2) : from;
    for (const c of row) { if (c === " ") { x += size * .34; continue; } const w = LETTERS[c].w * size, g = LETTERS[c].g * size; items.push({ c, w, g, n, to: V(x + g, ROWS[n].y, ROWS[n].z) }); x += w + GAP; }
  });
  for (const it of items) { it.mesh = letter(it.c); it.mesh.scale.set(size / CAP, size / CAP, 1); }
  // Aaditya puts up the first letter himself; the arm gets the rest in random order.
  first = items[0]; order = items.slice(1);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [order[i], order[j]] = [order[j], order[i]]; }
  order.push(first);

  const top = size - .012, high = ROWS[0].y + top + .035; let at = HOME, t = .4;
  const step = (kind, dur, i, ...via) => { moves.push({ kind, t0: t, t1: t + dur, i, path: via.length ? new THREE.CatmullRomCurve3([at, ...via], false, "centripetal") : null, at: at = via.at(-1) || at }); t += dur; };
  order.slice(0, -1).forEach((it, i) => {
    const take = V(GIVE.x + it.g - it.w / 2, GIVE.y + top, GIVE.z), put = it.to.clone().setY(it.to.y + top), lift = V(at.x, Math.max(at.y, high) + .05, at.z);
    step("go", i ? .42 : 1, i, ...(i ? [lift] : []), V(take.x + .03, take.y + .22, take.z - .04), take); step("close", .05, i); given.push(t);
    step("carry", .5, i, V(take.x, take.y + .2, take.z - .03), V(put.x, it.n ? put.y + size + .03 : high, .16), ...(it.n ? [] : [V(put.x, high, .02)]), put); step("open", .05, i);
  });
  step("go", 1, -1, V(at.x, Math.max(at.y, high) + .05, at.z), HOME);

  // Aaditya's own part: take the letter, walk round to the left end, try once, then jump high enough.
  const got = (given.at(-1) ?? .3) + .95, walk = got + 1.5, up = walk + .3;
  act = { got, walk, up, try0: up + .6, try1: up + .98, jump0: up + 1.65, jump1: up + 2.2 };
  reveal = act.jump1 + .15; finish = reveal + 4.2;
  fit(); arm.set([-2.6, -1.4, 1.6, -1.8, -1.57, -1]); arm.reach(HOME, DOWN, 80); pose(0); draw();
}

// Aaditya's walk from the crate to the left end of the shelves.
const route = new THREE.QuadraticBezierCurve(new THREE.Vector2(SPOT.x, SPOT.z), new THREE.Vector2(LEFT - .3, .44), new THREE.Vector2(LEFT - .2, 0)), LONG = route.getLength();
const hop = (t, a, b, h) => { const s = clamp(t, a, b); return 4 * h * s * (1 - s); }, dip = (t, a, b, c) => ease(clamp(t, a, b)) - ease(clamp(t, b, c));

function pose(t) {
  const m = moves.find(v => t < v.t1) || moves.at(-1), u = clamp(t, m.t0, m.t1), p = m.path ? m.path.getPointAt(ease(clamp(u, .03, .97))) : m.at.clone();
  const wide = .07, tight = .038, top = size - .012;
  arm.open(m.kind === "close" ? lerp(wide, tight, u) : m.kind === "open" ? lerp(tight, wide, u) : m.kind === "carry" ? tight : wide);
  const miss = arm.reach(p, DOWN);

  // How far Aaditya is: letter n is being taken out of the crate, f runs from 0 to 1.
  const last = order.length - 1; let n = given.findIndex(v => t < v); if (n < 0) n = last;
  const a = n ? given[n - 1] + .03 : 0, b = n < last ? given[n] - .12 : act.got, f = clamp(t, a, b), it = order[n], half = size / 2;
  const slot = i => V(GIVE.x, .02, GIVE.z + (i % 3 - 1) * .045), rise = ease(clamp(f, .5, 1)), off = o => o.g - o.w / 2;
  let crouch = ease(clamp(f, 0, .42)) - rise, low = slot(n), held = low.clone().lerp(GIVE, rise);
  let hands = f < .5 ? GIVE.clone().lerp(low, n || f > .42 ? ease(clamp(f, 0, .42)) : ease(f / .42)) : held.clone(), grip = n ? 1 : ease(clamp(f, 0, .3));

  order.forEach((o, i) => {
    const g = o.mesh, m1 = moves[i * 4 + 1]; g.rotation.y = 0; g.visible = i - n < (f > .45 ? 3 : 2);
    if (i > n) g.position.copy(slot(i)).add(V(off(o), 0, 0));
    else if (o === first || (i === n && t < m1.t0 + .04)) g.position.copy(held).add(V(off(o), 0, 0));
    else if (t < moves[i * 4 + 3].t0 + .035) g.position.set(p.x, p.y - top, p.z);
    else g.position.copy(o.to);
  });

  // Walk, turn, a first try that is too low, then the jump that works.
  const w = ease(clamp(t, act.got, act.walk)) * .5 + clamp(t, act.got, act.walk) * .5, walking = clamp(t, act.got, act.got + .3) - clamp(t, act.walk - .3, act.walk);
  const turn = ease(clamp(t, act.jump1 + .3, act.jump1 + .9)), end = V(first.to.x - off(first) - .2, 0, 0), fly = clamp(t, act.jump0, act.jump1), air = hop(t, act.try0, act.try1, .055) + hop(t, act.jump0, act.jump1, .165);
  const q = route.getPointAt(w), d = route.getTangentAt(w), way = (Math.atan2(d.y, d.x) + Math.PI * 2) % (Math.PI * 2);
  walker.position.set(lerp(q.x, end.x, ease(fly)), air, q.y);
  walker.rotation.y = -(way * ease(clamp(t, act.got - .15, act.got + .3)) + (Math.PI * 2 - way) * ease(clamp(t, act.walk - .1, act.up))) - Math.PI / 2 * turn; walker.position.x -= .035 * turn;
  if (t > act.got) {
    crouch = .5 * dip(t, act.try0 - .28, act.try0 - .02, act.try0 + .1) + .4 * dip(t, act.try1 - .06, act.try1 + .1, act.try1 + .3) + .75 * dip(t, act.jump0 - .32, act.jump0 - .02, act.jump0 + .1) + .5 * dip(t, act.jump1 - .06, act.jump1 + .12, act.jump1 + .35);
    const raise = ease(clamp(t, act.walk - .75, act.walk + .05)), near = V(.26, GIVE.y + half, 0).lerp(V(.115, .6 - .16 * crouch, 0), raise);
    held = near.applyAxisAngle(V(0, 1, 0), walker.rotation.y).add(walker.position); held.y -= half;
    const goal = V(first.to.x - off(first), first.to.y, 0), over = ease(clamp(fly, .28, .56)), set = ease(clamp(fly, .56, .66));
    held.lerp(goal.clone().setY(goal.y + .02 * (1 - set)), over);
    first.mesh.position.copy(held).add(V(off(first), 0, 0).applyAxisAngle(V(0, 1, 0), walker.rotation.y * (1 - over))); first.mesh.rotation.y = fly > .56 ? 0 : walker.rotation.y;
    hands = held.clone(); grip = 1 - ease(clamp(fly, .68, .95));
  }
  hands.y += half; hands.sub(walker.position).applyAxisAngle(V(0, 1, 0), -walker.rotation.y);
  walker.pose({ walked: w * LONG, stride: walking, crouch, t, look: ease(clamp(t, act.up, act.up + .3)) * (1 - turn), hold: grip > 0 ? hands : null, grip,
    wave: ease(clamp(t, act.jump1 + .7, act.jump1 + 1.1)) * (1 - ease(clamp(t, finish - .7, finish - .1))) });

  // Lights
  const L = ease(clamp(t, reveal, reveal + 1.3));
  sun.intensity = lerp(.16, 2.1, L); scene.environmentIntensity = lerp(.09, .75, L);
  floor.material.opacity = lerp(.35, .3, L);
  spots[0].aim(V(p.x, .1, p.z), (1 - L) * clamp(t, 0, .8)); spots[1].aim(V(walker.position.x + .12, .2, walker.position.z), (1 - L) * clamp(t, 0, .8));
  stage.classList.toggle("lit", t >= reveal);
  return miss;
}

function fit() {
  const w = box.clientWidth, h = box.clientHeight; if (!w) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
  cam.aspect = w / h;
  // Straight front view: the camera looks level from EYE height, and the picture is shifted up instead of tilting the camera.
  const half = Math.tan(cam.fov * Math.PI / 360), tall = TALL, d = Math.max(tall / half, 1.1 / (half * cam.aspect)), x = d * half > tall + .01 ? -.03 : 0;
  cam.position.set(x, EYE, d - .2); cam.rotation.set(0, 0, 0); cam.setViewOffset(w, h, 0, -(MID - EYE) / (d * half) * h / 2, w, h); cam.updateProjectionMatrix();
}
const draw = () => renderer.render(scene, cam);


const still = matchMedia("(prefers-reduced-motion: reduce)");
let raf = 0, last = 0, seen = true;
function tick(t) {
  now += Math.min(.05, (t - last) / 1000 || .016); last = t;
  pose(now); draw();
  raf = now < finish && seen ? requestAnimationFrame(tick) : 0;
}
function resume() { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick); }
write("AADITYA AUTI"); box.classList.add("ready");
if (still.matches) { for (now = moves.at(-1).t0; now < finish; now += .05) pose(now); draw(); } else resume();
new ResizeObserver(() => { fit(); draw(); }).observe(box);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf && now < finish && !still.matches) resume(); }).observe(box);

// For tests: run to a time in seconds and report the inverse kinematics error and the fastest joint.
cv.seek = t => {
  cancelAnimationFrame(raf); raf = 0; let worst = 0, at = 0, fast = 0;
  for (; now < t; now += 1 / 60) { const q = arm.q, e = pose(now); if (e > worst) { worst = e; at = now; } arm.q.forEach((v, i) => { fast = Math.max(fast, Math.abs(v - q[i]) * 60); }); }
  draw(); return { worst, at, fast, act, reveal, finish };
};
