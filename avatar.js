// Aaditya as a small 3D character: walks, crouches, carries something in both hands and waves. Faces +x.
// The shapes are sculpted by avatar-source/bake.mjs; this file gives them a skeleton, materials and movement.
import * as THREE from "./vendor/three.module.min.js";
import DATA from "./avatar-mesh.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), { lerp, clamp } = THREE.MathUtils;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const paint = (color, roughness, more = {}) => new THREE.MeshPhysicalMaterial({ color, roughness, ...more });
const cotton = c => ({ sheen: .6, sheenRoughness: .6, sheenColor: new THREE.Color(c) });
const skin = paint(0xffffff, .52, { vertexColors: true, sheen: .25, sheenRoughness: .5, sheenColor: new THREE.Color(0xff9a70) }), hair = paint(0x17130f, .46, { side: THREE.DoubleSide }), beard = paint(0x120e0b, .8, { side: THREE.DoubleSide }), fleece = paint(0xc9bfac, .95, { sheen: .35, sheenRoughness: .6, sheenColor: new THREE.Color(0xfff6e6), side: THREE.DoubleSide }), cloth = paint(0x964c2a, .92, cotton(0xe8a27c)),
  frame = paint(0x2f2b29, .28, { clearcoat: .6 }), glass = paint(0xffffff, .04, { transparent: true, opacity: .07, depthWrite: false }), steel = paint(0xb9bcc0, .3, { metalness: .9 }), leather = paint(0xffffff, .5, { vertexColors: true }), rubber = paint(0xe9e6dd, .65);

// ---- Unpack the sculpted meshes
const parts = {};
for (const [name, d] of Object.entries(DATA)) {
  const bin = atob(d.data), raw = new Uint8Array(bin.length); for (let i = 0; i < raw.length; i++) raw[i] = bin.charCodeAt(i);
  let at = 0; const take = (T, n) => { const a = new T(raw.buffer, at, n); at += n * T.BYTES_PER_ELEMENT; return a; }, g = new THREE.BufferGeometry(), n = d.nv * 3;
  const place = () => new THREE.BufferAttribute(Float32Array.from(take(Uint16Array, n), (v, i) => d.lo[i % 3] + v / 65535 * d.size), 3), normal = () => new THREE.BufferAttribute(Float32Array.from(take(Int8Array, n), v => v / 127), 3);
  g.setAttribute("position", place()); if (d.morph) g.morphAttributes.position = [place()];
  g.setIndex(new THREE.BufferAttribute(take(Uint16Array, d.ni), 1));
  g.setAttribute("normal", normal()); if (d.morph) g.morphAttributes.normal = [normal()];
  if (d.color) { const c = new THREE.Color(); const a = new Float32Array(n), b = take(Uint8Array, n); for (let i = 0; i < n; i += 3) c.setRGB(b[i] / 255, b[i + 1] / 255, b[i + 2] / 255, THREE.SRGBColorSpace).toArray(a, i); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); }
  if (d.skin) { g.setAttribute("skinIndex", new THREE.BufferAttribute(take(Uint8Array, d.nv * 4), 4)); g.setAttribute("skinWeight", new THREE.BufferAttribute(take(Uint8Array, d.nv * 4), 4, true)); }
  parts[name] = g;
}
const tube = (pts, r, mat, closed = false) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), pts.length * 6, r, 12, closed), mat);

// ---- Head
function eyeball() { // white, iris and pupil painted by the angle from the direction of gaze, under a glossy cornea
  const g = new THREE.SphereGeometry(.0148, 64, 96); g.rotateZ(-Math.PI / 2); const p = g.attributes.position, c = new Float32Array(p.count * 3), k = new THREE.Color(), dark = new THREE.Color(0x1a0f0a), brown = new THREE.Color(0x34190c), ring = new THREE.Color(0x140c08), white = new THREE.Color(0xf3efe9);
  for (let i = 0; i < p.count; i++) { const a = Math.acos(clamp(p.getX(i) / .0148, -1, 1)); k.copy(dark).lerp(brown, smooth(.20, .27, a)).lerp(ring, smooth(.40, .47, a)).lerp(white, smooth(.48, .53, a)); k.toArray(c, i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3)); return new THREE.Mesh(g, paint(0xffffff, .22, { vertexColors: true, clearcoat: 1, clearcoatRoughness: .05 }));
}
function head() {
  const g = new THREE.Group(), add = m => (g.add(m), m), glint = new THREE.MeshBasicMaterial({ color: 0xffffff });
  add(new THREE.Mesh(parts.head, skin)); add(new THREE.Mesh(parts.hair, hair)); add(new THREE.Mesh(parts.beard, beard)); add(new THREE.Mesh(parts.brow, hair));
  for (const s of [-1, 1]) {
    const eye = add(eyeball()); eye.position.set(.0485, .001, s * .0272); eye.rotation.set(0, s * -.07, -.02);
    const spark = add(new THREE.Mesh(new THREE.SphereGeometry(.0011, 12, 8), glint)); spark.position.set(.0485 + .0141, .0047, s * .0272 + .0026);
    // Glasses: rounded rims, clear lenses and arms back to the ears
    const c = V(.0800, -.0015, s * .0288), rim = [], flat = new THREE.Shape(); for (let i = 0; i < 36; i++) { const t = i / 36 * Math.PI * 2, u = Math.cos(t), v = Math.sin(t), k = (Math.abs(u) ** 2.35 + Math.abs(v) ** 2.35) ** (-1 / 2.35), z = u * k * .0205 * (1 + .05 * v), y = v * k * (v > 0 ? .0165 : .0185); rim.push(V(c.x - Math.abs(c.z + z) ** 2 * 2.6, c.y + y, c.z + z)); flat[i ? "lineTo" : "moveTo"](z, y); }
    add(tube(rim, .0016, frame, true));
    const pane = new THREE.ShapeGeometry(flat, 1); { const q = pane.attributes.position; for (let i = 0; i < q.count; i++) { const z = q.getX(i), y = q.getY(i); q.setXYZ(i, c.x - Math.abs(c.z + z) ** 2 * 2.6, c.y + y, c.z + z); } pane.computeVertexNormals(); } const m = add(new THREE.Mesh(pane, glass)); m.userData.clear = true; glass.side = THREE.DoubleSide;
    add(tube([V(.0735, .0085, s * .0492), V(.0705, .0100, s * .0560), V(.062, .0100, s * .0635), V(.03, .0085, s * .0700), V(.006, .0070, s * .0690)], .0013, frame));
  }
  add(tube([V(.0788, .0050, -.0090), V(.0806, .0076, -.004), V(.0806, .0076, .004), V(.0788, .0050, .0090)], .0016, frame));
  const stud = add(new THREE.Mesh(new THREE.SphereGeometry(.0017, 20, 14), steel)); stud.position.set(-.003, -.0165, .0735);
  return g;
}

// ---- Skeleton: the same joints the meshes were sculpted around
const SHOULDER = V(0, .124, .066), HIP = V(0, -.006, .037), ARM = V(0, -Math.SQRT1_2, Math.SQRT1_2), LEG = V(0, -Math.cos(.06), Math.sin(.06)), THIGH = .135, FORE = .125, side = (v, s) => V(v.x, v.y, v.z * s);
function rig(geo, mat, joint, dir, len) {
  const mesh = new THREE.SkinnedMesh(geo, mat), bones = [new THREE.Bone()], inv = [new THREE.Matrix4()];
  for (const s of [-1, 1]) { const a = side(joint, s), b = side(dir, s).multiplyScalar(len).add(a); for (const p of [a, a, b, b]) { bones.push(new THREE.Bone()); inv.push(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z)); } }
  mesh.bind(new THREE.Skeleton(bones, inv), new THREE.Matrix4()); mesh.frustumCulled = false; return mesh;
}
const turn = new THREE.Quaternion();
function bend(mesh, s, root, rest, a, b, c) { // place one arm or leg through the joints a, b, c
  const B = mesh.skeleton.bones, n = s < 0 ? 1 : 5, d1 = b.clone().sub(a).normalize(), d2 = c.clone().sub(b).normalize(), from = side(rest, s).applyQuaternion(root);
  const q1 = turn.setFromUnitVectors(from, d1).clone().multiply(root), q2 = turn.setFromUnitVectors(d1, d2).clone().multiply(q1);
  B[n].position.copy(a); B[n].quaternion.slerpQuaternions(root, q1, .5); B[n + 1].position.copy(a); B[n + 1].quaternion.copy(q1);
  B[n + 2].position.copy(b); B[n + 2].quaternion.slerpQuaternions(q1, q2, .5); B[n + 3].position.copy(b); B[n + 3].quaternion.copy(q2);
}
function joint(a, b, len, pole) { // knee or elbow for two equal bones from a to b
  const d = b.clone().sub(a), l = Math.min(d.length(), len * 1.995); d.normalize();
  return a.clone().addScaledVector(d, l / 2).addScaledVector(pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), Math.sqrt(len * len - l * l / 4));
}

export class Avatar extends THREE.Group {
  constructor() {
    super();
    const b = this.body = new THREE.Group(); this.add(b);
    this.top = rig(parts.hoodie, fleece, SHOULDER, ARM, FORE); this.pants = rig(parts.trousers, cloth, HIP, LEG, THIGH);
    for (const m of [this.top, this.pants]) this.add(m, ...m.skeleton.bones);
    b.add(new THREE.Mesh(parts.throat, skin));
    const pull = tube([V(.0500, .1285, 0), V(.0518, .1200, .0004), V(.0532, .1145, 0)], .0011, steel); b.add(pull);
    this.neck = new THREE.Group(); this.neck.position.set(-.010, .165, 0); b.add(this.neck);
    this.head = head(); this.head.position.set(.016, .1, 0); this.neck.add(this.head);
    this.shoes = [-1, 1].map(s => { const g = new THREE.Group(); g.add(new THREE.Mesh(parts.shoe, leather), new THREE.Mesh(parts.sole, rubber)); this.add(g); return g; });
    this.hands = [-1, 1].map(s => { const m = new THREE.Mesh(parts.hand, s < 0 ? Object.assign(skin.clone(), { side: THREE.BackSide }) : skin); m.scale.set(s, 1, 1).multiplyScalar(.98); m.material = skin; this.add(m); return m; });
    this.traverse(o => { if (o.isMesh && !o.userData.clear) o.castShadow = o.receiveShadow = true; });
  }
  // walked: distance covered; stride: 0 standing, 1 walking; crouch 0 to 1; hold: point between the hands, or null; grip: how far the hands follow it; look: 1 looks up; wave: 0 to 1
  pose({ walked = 0, stride = 0, crouch = 0, hold = null, grip = 1, look = 0, wave = 0, t = 0 }) {
    const STEP = .13, cycle = walked / (STEP * 2), Z = V(0, 0, 1);
    const hip = V(-.065 * crouch, lerp(lerp(.308, .298, stride), .185, crouch) + Math.cos(cycle * Math.PI * 4) * .005 * stride, 0), lean = .01 + .05 * stride + .6 * crouch;
    const trunk = new THREE.Quaternion().setFromAxisAngle(Z, -lean), pelvis = new THREE.Quaternion().setFromAxisAngle(Z, -lean * .92);
    this.body.position.copy(hip); this.body.quaternion.copy(trunk);
    this.neck.rotation.set(-Math.sin(t * 4.5) * .05 * wave - .05 * wave, 0, lean * .55 - .16 * crouch - .1 * stride + .3 * look);
    this.top.skeleton.bones[0].position.copy(hip); this.top.skeleton.bones[0].quaternion.copy(trunk);
    this.pants.skeleton.bones[0].position.copy(hip); this.pants.skeleton.bones[0].quaternion.copy(pelvis);
    [-1, 1].forEach((s, i) => { // legs
      const p = ((cycle + (s > 0 ? .5 : 0)) % 1 + 1) % 1, down = p < .5, u = down ? p * 2 : p * 2 - 1;
      const foot = V((down ? STEP / 2 - STEP * u : -STEP / 2 + STEP * smooth(0, 1, u)) * stride, .036 + (down ? 0 : Math.sin(u * Math.PI) * .032) * stride, s * .045), h = side(HIP, s).applyQuaternion(pelvis).add(hip), front = V(1, 0, s * .14);
      bend(this.pants, s, pelvis, LEG, h, joint(h, foot, THIGH, front), foot);
      this.shoes[i].position.set(foot.x + .004, foot.y - .036, s * .046); this.shoes[i].rotation.set(0, -s * .16, down ? 0 : -Math.sin(u * Math.PI * 2) * .25 * stride);
    });
    [-1, 1].forEach((s, i) => { // arms
      const a = side(SHOULDER, s).applyQuaternion(trunk).add(hip), swing = Math.sin(cycle * Math.PI * 2 + (s > 0 ? 0 : Math.PI)) * .05 * stride, up = wave && s > 0 ? wave : 0;
      const wrist = V(a.x + .030 + swing, a.y - .235, s * .094), pole = V(-1, 0, s * .45), palm = V(-.25, 0, -s);
      if (hold) { wrist.lerp(V(hold.x - .035, hold.y + .012, s * .034), grip); pole.lerp(V(-.3, -1, s * .7), grip).normalize(); palm.lerp(V(0, 0, -s), grip); }
      if (up) { wrist.lerp(V(a.x + .045, a.y + .083, .172 + Math.sin(t * 9) * .022), up); pole.lerp(V(-.1, -.8, .7), up).normalize(); palm.lerp(V(1, 0, 0), up).normalize(); }
      const d = wrist.clone().sub(a); if (d.length() > FORE * 1.98) wrist.copy(a).addScaledVector(d.normalize(), FORE * 1.98);
      const elbow = joint(a, wrist, FORE, pole); bend(this.top, s, trunk, ARM, a, elbow, wrist);
      const y = wrist.clone().sub(elbow).normalize(), z = V(), x = V(), m = this.hands[i], along = y.clone();
      if (up) y.lerp(V(0, 1, Math.sin(t * 9 + .5) * .3), up).normalize(); if (hold) y.lerp(V(1, -.1, 0), .5 * grip).normalize();
      z.copy(palm).addScaledVector(y, -palm.dot(y)).normalize(); x.copy(y).cross(z);
      m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); m.position.copy(wrist).addScaledVector(along, .006);
      m.morphTargetInfluences[0] = lerp(1, .3, hold ? grip : 0) * (1 - up);
    });
  }
}
