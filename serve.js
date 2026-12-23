// Serving robot in a small restaurant. Tap a table: the robot loads the dish, plans a path around the furniture, drives there and serves.
import * as THREE from "./vendor/three.module.min.js";
import { RoomEnvironment } from "./vendor/RoomEnvironment.js";
import { light } from "./robot.js";

const box = document.getElementById("cafe"), cv = document.getElementById("floor"), say = document.getElementById("order");
const btn = document.getElementById("hold"), near = document.getElementById("near"), seats = [...document.querySelectorAll("[data-table]")];
const V = (x, y, z) => new THREE.Vector3(x, y, z), { PI, sin, cos, hypot, min, max, atan2, abs } = Math;
const clamp = (x, a, b) => max(a, min(b, x)), lerp = THREE.MathUtils.lerp, turn = a => atan2(sin(a), cos(a));
const ease = (u, a = 0, b = 1) => { u = clamp((u - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };

const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 2, .1, 40);
const { sun, floor: ground } = light(scene, renderer, new RoomEnvironment(), 3.4);
sun.position.set(-2.6, 5.2, 3.2); sun.shadow.camera.far = 14; sun.shadow.camera.updateProjectionMatrix(); ground.position.y = -.125;
if (innerWidth < 700) sun.shadow.mapSize.set(1024, 1024);

// ---------- Building blocks ----------
const mat = (color, roughness = .6, more = {}) => new THREE.MeshPhysicalMaterial({ color, roughness, ...more });
const glow = color => new THREE.MeshBasicMaterial({ color, toneMapped: false });
const M = {
  shell: mat(0xf4eee2, .28, { clearcoat: .8, clearcoatRoughness: .18 }), deep: mat(0x123f49, .32, { clearcoat: .8, clearcoatRoughness: .2 }),
  copper: mat(0xb7623a, .3, { metalness: .75 }), steel: mat(0xd9dcdc, .18, { metalness: .95 }), rubber: mat(0x1d2a2e, .8), glass: mat(0x07191e, .08, { clearcoat: 1 }),
  wood: mat(0xc99a68, .55), pale: mat(0xe0c39b, .6), floor: mat(0xc9ab82, .7), cloth: mat(0x2b4a55, .8), cream: mat(0xf6f0e4, .5), petrol: mat(0x1f6673, .55), leaf: mat(0x4f8064, .7), pot: mat(0xb0603a, .7),
};
const mesh = (geo, m, x = 0, y = 0, z = 0, up = scene) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; up.add(o); return o; };
const group = (x = 0, y = 0, z = 0, up = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); up.add(g); return g; };
const turned = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 56);
// A plate with round corners lying flat: w along x, d along z.
function slab(w, d, h, r, bevel = .012) {
  const s = new THREE.Shape(), a = w / 2 - bevel, b = d / 2 - bevel; r = max(.001, r - bevel);
  s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.absarc(a - r, -b + r, r, -PI / 2, 0); s.lineTo(a, b - r); s.absarc(a - r, b - r, r, 0, PI / 2);
  s.lineTo(-a + r, b); s.absarc(-a + r, b - r, r, PI / 2, PI); s.lineTo(-a, -b + r); s.absarc(-a + r, -b + r, r, PI, PI * 1.5);
  const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * bevel, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 18 });
  g.translate(0, 0, bevel); g.rotateX(-PI / 2); return g;
}
// A smooth body along a curve in the x-y plane. size(u) gives the width (z) and the thickness there.
function loft(points, size, n = 60, k = 48) {
  const c = new THREE.CatmullRomCurve3(points.map(p => V(p[0], p[1], 0))), pos = [], idx = [], q = .55;
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = c.getPointAt(u), t = c.getTangentAt(u), [w, d] = size(u), end = Math.sqrt(max(0, 1 - max(0, 1 - min(u, 1 - u) * n / 4) ** 2));
    for (let j = 0; j < k; j++) {
      const a = j / k * 2 * PI, x = Math.sign(cos(a)) * abs(cos(a)) ** q * d / 2 * max(.02, end), z = Math.sign(sin(a)) * abs(sin(a)) ** q * (w / 2 - d / 2 * (1 - end));
      pos.push(p.x - t.y * x, p.y + t.x * x, z);
      if (i < n) { const A = i * k + j, B = i * k + (j + 1) % k; idx.push(A, B, A + k, B, B + k, A + k); }
    }
  }
  const caps = [0, n].map(i => { const p = c.getPointAt(i / n); pos.push(p.x, p.y, 0); return pos.length / 3 - 1; });
  for (let j = 0; j < k; j++) { const B = (j + 1) % k; idx.push(caps[0], B, j, caps[1], n * k + j, n * k + B); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const picture = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return [c.getContext("2d"), t]; };

// ---------- The robot, facing +x ----------
const robot = group(), body = group(0, 0, 0, robot);
mesh(slab(.5, .46, .07, .19, .02), M.rubber, 0, .025, 0, body);
mesh(slab(.54, .5, .17, .21, .05), M.shell, 0, .11, 0, body);
const ring = mesh(slab(.532, .492, .018, .207, .004), glow(0x8fe3ea), 0, .094, 0, body); ring.castShadow = false;
mesh(slab(.44, .4, .02, .17, .008), M.deep, 0, .276, 0, body);
for (const s of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(.075, .075, .045, 40), M.rubber, 0, .075, s * .212, body); w.rotation.x = PI / 2; }
// Lidar on the nose, with a copper cap
const lidar = group(.17, .296, 0, body);
mesh(turned([[0, 0], [.056, 0], [.06, .006], [.06, .022], [.052, .026], [.052, .034]]), M.rubber, 0, 0, 0, lidar);
const spin = group(0, .034, 0, lidar); mesh(turned([[.05, 0], [.058, .004], [.058, .022], [.05, .03], [0, .032]]), M.copper, 0, 0, 0, spin); mesh(slab(.03, .012, .006, .004, .001), M.glass, .035, .031, 0, spin);
// Spine: one sweeping piece from the base up to the head
const spine = [[-.13, .2], [-.205, .4], [-.215, .66], [-.185, .92], [-.1, 1.1], [.0, 1.17]];
mesh(loft(spine, u => [lerp(.42, .24, ease(u)), lerp(.13, .066, ease(u, 0, .5))]), M.shell, 0, 0, 0, body);
mesh(loft(spine.map(([x, y]) => [x - .012, y]).slice(1, 5), u => [.1, lerp(.12, .08, u)]), M.deep, -.008, 0, 0, body);
// Trays with a light under each edge
const TRAY = [.9, .665, .43], trays = TRAY.map(y => {
  const g = group(0, y, 0, body), slide = group(.045, 0, 0, g);
  mesh(slab(.42, .43, .02, .1, .008), M.deep, 0, 0, 0, slide); mesh(slab(.425, .435, .007, .102, .002), glow(0xffc9a3), 0, -.006, 0, slide).castShadow = false;
  mesh(slab(.38, .39, .006, .085, .002), M.pale, 0, .018, 0, slide);
  mesh(slab(.14, .2, .03, .04, .012), M.shell, -.13, -.026, 0, g); return slide;
});
// Head: a glass face that shows the mood
const head = group(.035, 1.2, 0, body); head.rotation.z = .16;
const face = new THREE.Shape(); { const w = .165, h = .105, r = .07; face.moveTo(-w + r, -h); face.lineTo(w - r, -h); face.absarc(w - r, -h + r, r, -PI / 2, 0); face.lineTo(w, h - r); face.absarc(w - r, h - r, r, 0, PI / 2); face.lineTo(-w + r, h); face.absarc(-w + r, h - r, r, PI / 2, PI); face.lineTo(-w, -h + r); face.absarc(-w + r, -h + r, r, PI, PI * 1.5); }
const plate = (d, b, m, x, s = 1) => { const g = new THREE.ExtrudeGeometry(face, { depth: d, bevelThickness: b, bevelSize: b, bevelSegments: 8, curveSegments: 20 }); g.rotateY(PI / 2); const o = mesh(g, m, x, .06, 0, head); o.scale.set(1, s, s); return o; };
plate(.02, .024, M.shell, -.03); plate(.012, .006, M.glass, .012, .93);
const [fx, faceMap] = picture(384, 256), screen = mesh(new THREE.PlaneGeometry(.31, .2067), new THREE.MeshBasicMaterial({ map: faceMap, transparent: true, toneMapped: false }), .0315, .06, 0, head); screen.rotation.y = PI / 2; screen.castShadow = screen.receiveShadow = false;
for (const s of [-1, 1]) { const e = mesh(new THREE.CylinderGeometry(.034, .034, .016, 36), M.copper, -.018, .06, s * .194, head); e.rotation.x = PI / 2; }
let drawn = "";
function look(mood, side, lid) {
  const key = [mood, side.toFixed(1), lid.toFixed(1)].join(); if (key === drawn) return; drawn = key;
  fx.clearRect(0, 0, 384, 256); fx.fillStyle = fx.strokeStyle = mood === "happy" ? "#ffc9a3" : "#a9f0f4"; fx.lineCap = "round"; fx.shadowColor = fx.fillStyle; fx.shadowBlur = 16;
  for (const s of [-1, 1]) {
    const x = 192 + s * 72 + side * 26, y = 112;
    if (mood === "happy") { fx.lineWidth = 15; fx.beginPath(); fx.arc(x, y + 20, 32, PI * 1.12, PI * 1.88); fx.stroke(); }
    else { const h = max(7, 68 * lid); fx.beginPath(); fx.roundRect(x - 21, y - h / 2, 42, h, min(21, h / 2)); fx.fill(); }
  }
  fx.lineWidth = 9; fx.beginPath(); fx.arc(192 + side * 26, mood === "happy" ? 158 : 150, mood === "happy" ? 34 : 24, PI * .22, PI * .78); fx.stroke();
  faceMap.needsUpdate = true;
}

// ---------- The restaurant ----------
const X = 2.75, Z = 1.95, HOME = { x: -1.62, z: -.1, h: PI };
mesh(slab(X * 2 + .3, Z * 2 + .3, .12, .3, .03), M.floor, 0, -.12, 0).castShadow = false;
{ // fine floorboards
  const [g, t] = picture(1024, 720); g.fillStyle = "#a98a63"; g.fillRect(0, 0, 1024, 720);
  let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let y = 0; y < 18; y++) for (let x = -r() * 200; x < 1024;) { const w = 170 + r() * 150; g.fillStyle = `hsl(${31 + r() * 5} ${40 + r() * 10}% ${66 + r() * 7}%)`; g.fillRect(x, y * 40, w - 1.5, 38.5); x += w; }
  const f = mesh(new THREE.PlaneGeometry(X * 2 + .1, Z * 2 + .1), new THREE.MeshStandardMaterial({ map: t, roughness: .75 }), 0, .001, 0); f.rotation.x = -PI / 2; f.castShadow = false;
}
const blocks = []; // round obstacles for the planner and the lidar
const TABLE = .43, TOP = .74, tables = [
  { x: -.25, z: -1.08, seats: [-2.3, -.85], dock: 1.25 }, { x: 1.72, z: -1.08, seats: [-2.3, -.85], dock: 2.05 },
  { x: -.05, z: 1.1, seats: [PI, 0], dock: -1.45 }, { x: 1.85, z: 1.1, seats: [PI, 0], dock: -1.75 }];
const SKIN = [0xe3ac7f, 0x9c6644, 0xf0c7a2, 0xc68a5c], HAIR = [0x2a211d, 0x6b3f25, 0x1d1b1c, 0xa8703d], WEAR = [0xb7623a, 0x2f7885, 0xd8a24a, 0x5d8a72, 0x8b5a72, 0xe6dcc8, 0x3b5a73, 0xc77d55];
function person(up, skin, hair, wear, bun) {
  const g = group(0, 0, 0, up), cloth = mat(wear, .75), s = mat(skin, .55), arms = [];
  mesh(loft([[0, .4], [.01, .55], [0, .72], [0, .86]], u => [lerp(.25, .31, ease(u, 0, .7)) * lerp(1, .55, ease(u, .75, 1)), lerp(.19, .15, u)], 30, 32), cloth, 0, 0, 0, g);
  mesh(new THREE.CapsuleGeometry(.036, .05, 6, 16), s, 0, .87, 0, g);
  const h = group(.01, 1.0, 0, g); mesh(new THREE.SphereGeometry(.105, 36, 28), s, 0, 0, 0, h).scale.set(.96, 1.1, .92);
  mesh(new THREE.SphereGeometry(.113, 36, 28, 0, 2 * PI, 0, PI * .56), mat(hair, .6), -.012, .012, 0, h).rotation.z = .42;
  if (bun) mesh(new THREE.SphereGeometry(.05, 24, 18), mat(hair, .6), -.09, .1, 0, h);
  for (const k of [-1, 1]) mesh(new THREE.SphereGeometry(.0115, 12, 10), M.rubber, .096, .012, k * .037, h).castShadow = false;
  for (const k of [-1, 1]) { const a = group(0, .8, k * .145, g); mesh(new THREE.CapsuleGeometry(.036, .17, 6, 16).translate(0, -.1, 0), cloth, 0, 0, 0, a); const f = group(0, -.2, 0, a); mesh(new THREE.CapsuleGeometry(.027, .13, 6, 16).translate(0, -.08, 0), s, 0, 0, 0, f); a.rotation.z = .5; f.rotation.z = 1.05; arms.push([a, f]); }
  return { g, h, arms };
}
tables.forEach((t, i) => {
  t.n = i + 1; t.g = group(t.x, 0, t.z); blocks.push({ x: t.x, z: t.z, r: TABLE });
  t.top = mesh(turned([[0, 0], [TABLE - .03, 0], [TABLE - .004, .008], [TABLE, .02], [TABLE - .006, .032], [TABLE - .03, .036], [0, .036]]), M.wood, 0, TOP - .036, 0, t.g);
  mesh(turned([[0, 0], [.24, 0], [.25, .008], [.24, .02], [.05, .035], [.032, .08], [.028, .6], [.06, .7]]), M.deep, 0, 0, 0, t.g);
  t.halo = mesh(new THREE.RingGeometry(TABLE + .1, TABLE + .14, 72), new THREE.MeshBasicMaterial({ color: 0xab4f29, transparent: true, opacity: 0, depthWrite: false }), 0, .012, 0, t.g); t.halo.rotation.x = -PI / 2; t.halo.castShadow = false;
  // Number on a little stand
  const [g, tex] = picture(128, 128); g.fillStyle = "#123f49"; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = "#f8f2e6"; g.font = "900 84px 'Playfair Display',Georgia,serif"; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillText(t.n, 64, 92);
  mesh(new THREE.CylinderGeometry(.005, .005, .12, 10), M.copper, 0, TOP + .06, 0, t.g); mesh(new THREE.CylinderGeometry(.03, .034, .008, 24), M.copper, 0, TOP + .004, 0, t.g);
  t.sign = mesh(new THREE.CircleGeometry(.085, 40), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, toneMapped: false }), 0, TOP + .19, 0, t.g); t.sign.receiveShadow = false;
  t.guests = t.seats.map((a, k) => {
    const x = cos(a), z = sin(a), c = group(x * .66, 0, z * .66, t.g); c.rotation.y = PI - a; blocks.push({ x: t.x + x * .68, z: t.z + z * .68, r: .2 });
    mesh(slab(.36, .37, .035, .12, .014), M.petrol, 0, .4, 0, c);
    const back = loft([[-.17, .42], [-.2, .6], [-.215, .8]], () => [.34, .03], 24, 32); mesh(back, M.petrol, 0, 0, 0, c);
    for (const p of [-1, 1]) for (const q of [-1, 1]) { const l = mesh(new THREE.CylinderGeometry(.013, .009, .41, 12), M.wood, p * .135, .2, q * .135, c); l.rotation.set(q * .08, 0, -p * .08); }
    const n = i * 2 + k, p = person(c, SKIN[n % 4], HAIR[(n * 3 + i) % 4], WEAR[n], n % 3 === 1);
    // legs under the table
    for (const s of [-1, 1]) { const leg = mesh(new THREE.CapsuleGeometry(.05, .24, 6, 16), M.cloth, .13, .46, s * .075, p.g); leg.rotation.z = PI / 2; mesh(new THREE.CapsuleGeometry(.04, .3, 6, 16), M.cloth, .29, .25, s * .075, p.g); mesh(slab(.17, .075, .05, .035, .012), M.rubber, .32, 0, s * .075, p.g); }
    return { ...p, place: V(t.x + x * .22, TOP, t.z + z * .22), phase: n * 1.7, joy: 9 };
  });
  t.hit = mesh(new THREE.CylinderGeometry(.62, .62, 1.1, 16), new THREE.MeshBasicMaterial({ visible: false }), 0, .55, 0, t.g); t.hit.userData.table = i; t.hit.castShadow = t.hit.receiveShadow = false;
  t.turnsTo = 0; t.docked = { x: t.x + cos(t.dock) * .84, z: t.z + sin(t.dock) * .84, h: turn(t.dock + PI) };
});
// Kitchen counter with a cook, and plants in the corners
const BAR = { x0: -2.6, x1: -2.12, z0: -1.25, z1: 1.05 };
{
  const g = group((BAR.x0 + BAR.x1) / 2, 0, (BAR.z0 + BAR.z1) / 2), L = BAR.z1 - BAR.z0;
  mesh(slab(.42, L - .06, .84, .08, .02), M.petrol, 0, 0, 0, g); mesh(slab(.5, L, .045, .1, .014), M.cream, 0, .84, 0, g);
  for (let z = -L / 2 + .12; z < L / 2 - .08; z += .09) mesh(new THREE.CapsuleGeometry(.014, .62, 4, 10), M.deep, .212, .42, z, g);
  mesh(slab(.012, L - .1, .02, .004, .003), glow(0xffc9a3), .222, .812, 0, g).castShadow = false;
  for (const z of [-.85, .85]) { mesh(new THREE.CylinderGeometry(.012, .012, .62, 12), M.copper, -.12, 1.19, z, g); }
  mesh(slab(.24, 1.86, .03, .05, .01), M.wood, -.12, 1.5, 0, g);
  for (const [z, r, m] of [[-.6, .06, M.copper], [-.42, .05, M.cream], [-.25, .055, M.petrol], [.35, .055, M.cream], [.55, .065, M.copper]]) mesh(turned([[0, 0], [r * .8, 0], [r, r * .5], [r, r * 1.6], [r * .86, r * 1.6], [r * .82, r * .4], [0, r * .3]]), m, -.12, 1.53, z, g);
}
const cook = person(group(-2.62, .06, -.1), SKIN[0], HAIR[0], 0xf6f0e4); cook.g.position.y = .12;
mesh(turned([[0, 0], [.098, 0], [.1, .07], [.13, .11], [.125, .17], [.07, .2], [0, .205]]), M.cream, -.012, .085, 0, cook.h).rotation.z = .1;
for (const [x, z, s] of [[2.55, -1.72, 1], [-2.45, 1.62, .85], [.75, -1.78, .7]]) {
  const g = group(x, 0, z); g.scale.setScalar(s); blocks.push({ x, z, r: .2 * s });
  mesh(turned([[0, 0], [.12, 0], [.17, .26], [.18, .3], [.16, .3], [.14, .27], [0, .27]]), M.pot, 0, 0, 0, g);
  for (let i = 0; i < 13; i++) { const a = i * 2.4, l = .38 + (i % 4) * .09, leaf = mesh(new THREE.SphereGeometry(1, 16, 12), M.leaf, 0, 0, 0, group(0, .28, 0, g)); leaf.parent.rotation.set(0, a, .25 + (i % 5) * .14); leaf.scale.set(.012, l / 2, .062); leaf.position.y = l / 2 + .02; }
}

// ---------- Dishes ----------
const plateGeo = turned([[0, 0], [.07, 0], [.12, .014], [.122, .018], [.072, .007], [0, .007]]), domeGeo = turned([...Array.from({ length: 14 }, (_, i) => [.1 * cos(i / 13 * PI / 2), .006 + .086 * sin(i / 13 * PI / 2)])]);
const FOOD = [
  g => { mesh(turned([[0, 0], [.04, 0], [.075, .045], [.07, .046], [.036, .01]]), M.petrol, 0, .008, 0, g); for (let i = 0; i < 9; i++) mesh(new THREE.SphereGeometry(.018, 14, 10), [M.leaf, M.pot, M.pale][i % 3], .038 * cos(i * 2.4) * (i / 9 + .3), .05, .038 * sin(i * 2.4) * (i / 9 + .3), g); },
  g => { mesh(turned([[0, 0], [.055, 0], [.06, .018], [.054, .022], [0, .022]]), M.wood, 0, .008, 0, g); mesh(turned([[0, 0], [.063, 0], [.063, .008], [0, .008]]), M.leaf, 0, .03, 0, g); mesh(turned([[0, 0], [.057, 0], [.057, .014], [0, .014]]), mat(0x5d3423, .8), 0, .038, 0, g); mesh(turned([[.06, 0], [.058, .02], [.04, .036], [0, .042]]), M.wood, 0, .052, 0, g); },
  g => { mesh(turned([[0, 0], [.088, 0], [.09, .008], [.08, .012], [.076, .007], [0, .007]]), M.wood, 0, .01, 0, g); mesh(new THREE.CylinderGeometry(.076, .076, .004, 40), mat(0xe2a94f, .5), 0, .019, 0, g); for (let i = 0; i < 7; i++) mesh(new THREE.CylinderGeometry(.013, .013, .004, 16), M.pot, .05 * cos(i * .9) * (i ? 1 : 0), .022, .05 * sin(i * .9) * (i ? 1 : 0), g); },
  g => { mesh(new THREE.CylinderGeometry(.052, .055, .045, 40), mat(0x6a3d2a, .5), 0, .03, 0, g); mesh(new THREE.CylinderGeometry(.053, .053, .012, 40), M.cream, 0, .058, 0, g); mesh(new THREE.SphereGeometry(.015, 16, 12), M.pot, 0, .076, 0, g); }];
const [sg, steamMap] = picture(64, 64); { const r = sg.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "#fff"); r.addColorStop(1, "#fff0"); sg.fillStyle = r; sg.fillRect(0, 0, 64, 64); }
let served = 0;
function dish() {
  const g = group(); mesh(plateGeo, M.cream, 0, 0, 0, g); FOOD[served++ % 4](g);
  const lid = group(0, .008, 0, g); mesh(domeGeo, M.steel, 0, 0, 0, lid); mesh(new THREE.SphereGeometry(.013, 16, 12), M.copper, 0, .102, 0, lid);
  const steam = [0, 1, 2].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamMap, transparent: true, opacity: 0, depthWrite: false })); g.add(s); return s; });
  return { g, lid, steam, age: -1 };
}

// ---------- Planner: A* on a 10 cm grid, then shortcuts and rounding ----------
const R = .33, CELL = .1, NX = Math.round(2 * X / CELL), NZ = Math.round(2 * Z / CELL);
const free = (x, z) => abs(x) < X - .28 && abs(z) < Z - .28 && !(x < BAR.x1 + R && z > BAR.z0 - R && z < BAR.z1 + R) && blocks.every(b => hypot(x - b.x, z - b.z) > b.r + R);
const clear = (a, b) => { const n = Math.ceil(hypot(b.x - a.x, b.z - a.z) / .04); for (let i = 0; i <= n; i++) if (!free(lerp(a.x, b.x, i / n), lerp(a.z, b.z, i / n))) return false; return true; };
const grid = Array.from({ length: NX * NZ }, (_, i) => free((i % NX + .5) * CELL - X, (Math.floor(i / NX) + .5) * CELL - Z));
const at = i => ({ x: (i % NX + .5) * CELL - X, z: (Math.floor(i / NX) + .5) * CELL - Z });
const cell = p => { let best = 0, d = 1e9; grid.forEach((ok, i) => { if (ok) { const q = at(i), e = hypot(p.x - q.x, p.z - q.z); if (e < d) { d = e; best = i; } } }); return best; };
function plan(a, b) {
  const s = cell(a), e = cell(b), cost = new Map([[s, 0]]), from = new Map(), open = new Set([s]), goal = at(e), done = new Set();
  while (open.size) {
    let i, f = 1e9; for (const o of open) { const q = at(o), v = cost.get(o) + hypot(q.x - goal.x, q.z - goal.z); if (v < f) { f = v; i = o; } }
    if (i === e) break; open.delete(i); done.add(i);
    for (let dz = -1; dz < 2; dz++) for (let dx = -1; dx < 2; dx++) {
      const x = i % NX + dx, z = Math.floor(i / NX) + dz, k = z * NX + x; if (x < 0 || z < 0 || x >= NX || z >= NZ || !grid[k] || done.has(k)) continue;
      const c = cost.get(i) + hypot(dx, dz) * CELL; if (c < (cost.get(k) ?? 1e9)) { cost.set(k, c); from.set(k, i); open.add(k); }
    }
  }
  const raw = [b]; for (let i = e; i !== undefined; i = from.get(i)) raw.unshift(at(i)); raw.unshift(a);
  const out = [a]; for (let i = 0; i < raw.length - 1;) { let j = raw.length - 1; while (j > i + 1 && !clear(raw[i], raw[j])) j--; out.push(raw[j]); i = j; }
  let p = []; out.forEach((q, i) => { if (!i) return p.push(q); const o = out[i - 1], n = max(1, Math.round(hypot(q.x - o.x, q.z - o.z) / .04)); for (let k = 1; k <= n; k++) p.push({ x: lerp(o.x, q.x, k / n), z: lerp(o.z, q.z, k / n) }); });
  for (let r = 0; r < 30; r++) p = p.map((q, i) => { if (!i || i === p.length - 1) return q; const m = { x: (p[i - 1].x + q.x * 2 + p[i + 1].x) / 4, z: (p[i - 1].z + q.z * 2 + p[i + 1].z) / 4 }; return free(m.x, m.z) || !free(q.x, q.z) ? m : q; });
  return p;
}
// The path as copper dots, and what the lidar sees as a pale area with dots where it hits something
const dots = new THREE.InstancedMesh(new THREE.CircleGeometry(.02, 20).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0xab4f29 }), 90); dots.frustumCulled = false; scene.add(dots);
const goalRing = mesh(new THREE.RingGeometry(.07, .1, 40).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0xab4f29 }), 0, .008, 0); goalRing.castShadow = false;
const BEAMS = 150, REACH = 1.7, fan = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0x1f8494, transparent: true, opacity: .13, depthWrite: false, side: THREE.DoubleSide })); fan.frustumCulled = false; scene.add(fan);
fan.geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array((BEAMS + 1) * 3), 3)); fan.geometry.setIndex(Array.from({ length: BEAMS }, (_, i) => [0, i + 1, (i + 1) % BEAMS + 1]).flat());
const hits = new THREE.InstancedMesh(new THREE.SphereGeometry(.013, 8, 6), new THREE.MeshBasicMaterial({ color: 0xc75f33 }), BEAMS); hits.frustumCulled = false; scene.add(hits);
const mx = new THREE.Matrix4();
function scan() {
  const x = me.x + cos(me.h) * .17, z = me.z + sin(me.h) * .17, p = fan.geometry.attributes.position; p.setXYZ(0, x, .006, z); let n = 0;
  for (let i = 0; i < BEAMS; i++) {
    const a = i / BEAMS * 2 * PI, dx = cos(a), dz = sin(a); let d = REACH;
    for (const b of blocks) { const r = b.r > .4 ? .25 : b.r * .8, ox = b.x - x, oz = b.z - z, m = ox * dx + oz * dz, c = ox * ox + oz * oz - m * m; if (m > 0 && c < r * r) d = min(d, m - Math.sqrt(r * r - c)); }
    if (dx < 0) { const t = (BAR.x1 - x) / dx, q = z + dz * t; if (t > 0 && q > BAR.z0 && q < BAR.z1) d = min(d, t); }
    d = min(d, dx ? (Math.sign(dx) * X - x) / dx : 9, dz ? (Math.sign(dz) * Z - z) / dz : 9); d = max(0, d);
    p.setXYZ(i + 1, x + dx * d, .006, z + dz * d);
    if (d < REACH - .01 && abs(x + dx * d) < X - .02 && abs(z + dz * d) < Z - .02) hits.setMatrixAt(n++, mx.makeTranslation(x + dx * d, .1, z + dz * d));
  }
  p.needsUpdate = true; hits.count = n; hits.instanceMatrix.needsUpdate = true;
}

// ---------- What the robot does ----------
const me = { x: HOME.x, z: HOME.z, h: HOME.h, v: 0, w: 0, lean: 0 };
let queue = [], load = [], job = "idle", since = 0, now = 0, path = [], along = 0, target = null, moved = null, tableware = [], next = 0, calm = 0, touched = false, closest = 9;
const tell = (s, ...tables) => write(say, s, ...tables);
const go = (j, s, ...tables) => { job = j; since = now; if (s) tell(s, ...tables); };
function route(to) { target = to; path = plan({ x: me.x, z: me.z }, to); along = 0; }
function order(i, byHand) {
  if (queue.includes(i) || load.some(l => l.i === i)) return;
  queue.push(i); if (byHand) touched = true;
  if (job === "idle") calm = 9; else if (byHand) tell("Table {0} is on the list.", i + 1);
}
function drive(dt) {
  let best = along, d = 1e9;
  for (let i = along; i < min(path.length, along + 14); i++) { const e = hypot(path[i].x - me.x, path[i].z - me.z); if (e < d) { d = e; best = i; } }
  along = best;
  const end = path[path.length - 1], left = hypot(end.x - me.x, end.z - me.z) + max(0, path.length - 1 - along - 8) * .04, aim = path[min(path.length - 1, along + 7)];
  const e = turn(atan2(aim.z - me.z, aim.x - me.x) - me.h), arrived = left < .03 || (along >= path.length - 2 && left < .07);
  const v = arrived ? 0 : min(.95, Math.sqrt(1.5 * left) * .9) * max(0, cos(e)) ** 3, w = arrived ? 0 : clamp(4.2 * e, -2.6, 2.6);
  me.v += clamp(v - me.v, -2.2 * dt, 1.1 * dt); me.w += clamp(w - me.w, -14 * dt, 14 * dt);
  me.h = turn(me.h + me.w * dt); me.x += cos(me.h) * me.v * dt; me.z += sin(me.h) * me.v * dt;
  return arrived;
}
function settle(dt) { // turn on the spot and close the last centimetres
  me.v *= .8; const e = turn(target.h - me.h); me.w += clamp(clamp(5 * e, -2.4, 2.4) - me.w, -14 * dt, 14 * dt); me.h = turn(me.h + me.w * dt);
  me.x = lerp(me.x, target.x, min(1, 5 * dt)); me.z = lerp(me.z, target.z, min(1, 5 * dt));
  return abs(e) < .015 && abs(me.w) < .1;
}
const trayAt = k => { const p = V(.0, .024, 0); trays[k].updateWorldMatrix(true, false); return trays[k].localToWorld(p); };
const hop = (o, a, b, u, up) => { o.position.lerpVectors(a, b, ease(u)); o.position.y += sin(PI * clamp(u, 0, 1)) * up; };
const place = () => { robot.position.set(me.x, 0, me.z); robot.rotation.y = -me.h; };
function step(dt) {
  now += dt; const t = now - since;
  if (job === "idle") {
    calm += dt; if (!queue.length && calm > (touched ? 7 : 1.6)) order([2, 1, 3, 0][next++ % 4]);
    if (queue.length) { load = queue.splice(0, 3).map((i, k) => { const d = dish(); d.g.position.set(-2.3, .885, -.1 + (k - 1) * .3); return { i, d, k }; }); go("load", ["Table {0} ordered. Loading the tray.", "Tables {0} and {1} ordered. Loading the trays.", "Tables {0}, {1} and {2} ordered. Loading the trays."][load.length - 1], ...load.map(l => l.i + 1)); }
  } else if (job === "load") {
    for (const l of load) { const u = (t - .5 - l.k * .45) / .7; l.from ??= l.d.g.position.clone(); hop(l.d.g, l.from, trayAt(l.k), u, .28); }
    if (t > 1.4 + load.length * .45) { route(tables[load[0].i].docked); go("drive", "Driving to table {0}.", load[0].i + 1); }
  } else if (job === "drive") { if (drive(dt)) go("dock"); }
  else if (job === "dock") { if (settle(dt)) { me.w = me.v = 0; go("serve", "Table {0}, your order is here.", load[0].i + 1); } }
  else if (job === "serve") {
    const { i, d, k } = load[0], T = tables[i], guest = T.guests[T.turnsTo % 2];
    trays[k].position.x = .045 + .17 * (ease(t, 0, .45) - ease(t, 1.15, 1.6));
    if (t > .5) { d.from2 ??= trayAt(k); hop(d.g, d.from2, guest.place, (t - .5) / .75, .12); }
    if (t > 1.3 && d.age < 0) { d.age = 0; tableware.push(d); guest.joy = 0; T.wants = false; }
    if (t > 2.6) { T.turnsTo++; load.shift(); if (load.length) { route(tables[load[0].i].docked); go("drive", "Next stop, table {0}.", load[0].i + 1); } else { route(HOME); go("back", "Back to the kitchen."); } }
  } else if (job === "back") { if (drive(dt)) go("park"); }
  else if (job === "park" && settle(dt)) { me.v = me.w = 0; calm = 0; go("idle", "Tap a table to order."); }
  place();
  for (const l of load) if (job !== "load" && !(l === load[0] && job === "serve" && t > .5)) { l.d.g.position.copy(trayAt(l.k)); l.d.g.rotation.y = -me.h; }
  for (const d of tableware) { d.age += dt; if (d.age > 14) scene.remove(d.g); }
  tableware = tableware.filter(d => d.age <= 14);
  for (const b of blocks) closest = min(closest, hypot(me.x - b.x, me.z - b.z) - b.r);
}
function pose() {
  place();
  me.lean = lerp(me.lean, clamp(me.v * .03, 0, .03), .08); body.rotation.z = -me.lean; body.rotation.x = me.w * me.v * .012; body.position.y = sin(now * 2.1) * .002;
  spin.rotation.y = -now * 9; const blink = now % 3.7, happy = job === "serve" && now - since > .4 || job === "idle" && now % 9 > 7.4;
  look(happy ? "happy" : "calm", clamp(me.w * .5, -1, 1), blink < .16 ? abs(blink - .08) / .08 : 1);
  head.rotation.y = clamp(-me.w * .16, -.4, .4); head.position.y = 1.2 + (job === "serve" ? sin(clamp((now - since - .4) / .9, 0, 1) * PI * 2) ** 2 * .012 : 0);
  ring.material.color.set(job === "serve" ? 0xffb27d : job === "load" || job === "dock" ? 0xffe0b0 : 0x8fe3ea);
  const moving = job === "drive" || job === "back"; dots.count = 0; goalRing.visible = moving;
  if (moving) { for (let i = along + 9; i < path.length - 2 && dots.count < 90; i++) if (i % 3 === 0) { const p = path[i]; dots.count++; dots.setMatrixAt(dots.count - 1, mx.makeTranslation(p.x, .008, p.z)); } dots.instanceMatrix.needsUpdate = true; goalRing.position.set(target.x, .008, target.z); }
  scan();
  tables.forEach((T, i) => {
    const wants = queue.includes(i) || load.some(l => l.i === i), hot = i === over;
    T.halo.material.opacity = lerp(T.halo.material.opacity, wants ? .55 + .25 * sin(now * 5) : hot ? .5 : 0, .2);
    seats[i].setAttribute("aria-pressed", wants);
    T.sign.rotation.y = atan2(cam.position.x - T.x, cam.position.z - T.z);
    T.guests.forEach((g, k) => {
      g.joy += FRAME; const waves = wants && k === T.turnsTo % 2, b = now * 1.6 + g.phase, j = max(0, 1 - g.joy / 1.6), [a, f] = g.arms[1], [a2, f2] = g.arms[0];
      g.g.position.y = abs(sin(g.joy * 9)) * .035 * j + sin(b) * .002; g.h.rotation.y = sin(b * .6) * .25; g.h.rotation.z = waves ? .12 : -.06 + sin(b * .8) * .04;
      g.up = lerp(g.up ?? 0, waves || j > 0 ? 1 : 0, .1); a.rotation.set(.75 * g.up, 0, lerp(.55, 2.7, g.up)); f.rotation.set(g.up * sin(now * 9) * .4, 0, lerp(1.05, .25, g.up));
      const eats = !waves && tableware.some(d => d.g.position.distanceTo(g.place) < .05 && d.age > 1.5); a2.rotation.z = .55 + (eats ? .3 + .3 * sin(now * 4) : 0); f2.rotation.z = 1.05 + (eats ? .5 + .5 * sin(now * 4) : 0);
    });
  });
  for (const d of tableware) {
    const u = ease(d.age, 0, .5); d.lid.position.y = .008 + u * .2; d.lid.scale.setScalar(max(.001, 1 - ease(d.age, .35, .7))); d.g.scale.setScalar(max(.001, 1 - ease(d.age, 13.3, 14)));
    d.steam.forEach((s, i) => { const q = (d.age * .45 + i / 3) % 1; s.position.set(sin(q * 5 + i) * .012, .08 + q * .2, 0); s.scale.setScalar(.05 + q * .08); s.material.opacity = d.age > .4 && d.age < 8 ? .3 * sin(q * PI) : 0; });
  }
  const c = job === "load" ? 1 : 0; cook.up = lerp(cook.up ?? 0, c, .1); cook.g.parent.position.z = lerp(cook.g.parent.position.z, me.x < -1.2 ? me.z : -.1 + sin(now * .4) * .5, .03); cook.h.rotation.y = sin(now * .7) * .3 * (1 - cook.up);
  cook.arms.forEach(([a, f], k) => { a.rotation.z = lerp(.5 + sin(now * 3 + k * 2) * .08, 1.35, cook.up); f.rotation.z = lerp(1.2 + sin(now * 5 + k) * .2, .3, cook.up); });
}

// ---------- Camera, input and loop ----------
let over = -1, close = 0, wantClose = false; const eye = V(0, 0, 0), aim = V(0, 0, 0), follow = V(HOME.x, 0, HOME.z), FRAME = 1 / 60;
function view(snap) {
  follow.lerp(V(me.x, 0, me.z), snap ? 1 : .05); close = snap ? +wantClose : lerp(close, +wantClose, .05);
  const wide = max(1, 1.82 / cam.aspect); // step back when the picture is narrow
  eye.set(lerp(.35 + follow.x * .08, follow.x + 1.25, close), lerp(4.1 * wide, 2.35, close), lerp(7.5 * wide, follow.z + 3.6 * max(1, 1.3 / cam.aspect), close));
  aim.set(lerp(follow.x * .06, follow.x, close), lerp(.3, .62, close), lerp(.02, follow.z, close));
  cam.position.copy(eye); cam.lookAt(aim);
}
function draw() { pose(); view(); renderer.render(scene, cam); }
function fit() { if (!box.clientWidth) return; renderer.setPixelRatio(min(devicePixelRatio || 1, 2)); renderer.setSize(box.clientWidth, box.clientHeight, false); cam.aspect = box.clientWidth / box.clientHeight; cam.updateProjectionMatrix(); draw(); }
let last = 0, owed = 0, raf = 0, seen = false, on = !matchMedia("(prefers-reduced-motion: reduce)").matches;
function tick(t) { owed += min(.1, (t - last) / 1000); last = t; let n = 0; while (owed >= FRAME) { step(FRAME); owed -= FRAME; n++; } if (n) draw(); raf = requestAnimationFrame(tick); }
function run() { cancelAnimationFrame(raf); raf = 0; write(btn, on ? "Pause" : "Play"); if (on && seen) { last = performance.now(); raf = requestAnimationFrame(tick); } }
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
const pick = e => { const r = cv.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(ptr, cam); return ray.intersectObjects(tables.map(t => t.hit))[0]?.object.userData.table ?? -1; };
const ask = i => { if (i < 0) return; if (!on) { on = true; run(); } order(i, true); };
cv.addEventListener("pointermove", e => { over = e.pointerType === "touch" ? -1 : pick(e); cv.style.cursor = over < 0 ? "" : "pointer"; });
cv.addEventListener("pointerleave", () => over = -1);
cv.addEventListener("click", e => ask(pick(e)));
seats.forEach((b, i) => b.addEventListener("click", () => ask(i)));
near.addEventListener("click", () => { wantClose = !wantClose; near.setAttribute("aria-pressed", wantClose); if (!on) { view(true); draw(); } });
btn.addEventListener("click", () => { on = !on; run(); });
document.fonts?.load("900 84px 'Playfair Display'").catch(() => {});
fit(); view(true); draw(); box.classList.add("ready"); document.getElementById("service").hidden = false; run();
// In the dark theme the restaurant has its evening light.
function mood() { const night = document.documentElement.dataset.look === "dark"; sun.intensity = night ? 1.2 : 1.75; sun.color.set(night ? 0xffe0bd : 0xffffff); scene.environmentIntensity = night ? .4 : .62; }
mood(); draw(); addEventListener("look", () => { mood(); if (!raf) draw(); });
new ResizeObserver(fit).observe(box);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(box);
// For tests: run ahead by some seconds and report where everything is.
cv.seek = (s, calls = [], zoom) => { on = false; run(); calls.forEach(i => order(i, true)); for (let i = 0; i < s * 60; i++) step(FRAME); if (zoom !== undefined) wantClose = zoom; for (let i = 0; i < 40; i++) pose(); view(true); renderer.render(scene, cam); return { job, x: me.x, z: me.z, h: me.h, closest, say: say.textContent, queue: queue.length }; };
