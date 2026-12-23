// A Universal Robots style arm: link lengths, joint layout and inverse kinematics.
import * as THREE from "./vendor/three.module.min.js";

// Lengths in metres, from the published UR kinematics.
export const UR10 = { base: .1273, shoulder: .2209, upper: .612, elbow: -.1719, fore: .5723, w1: .1149, w2: .1157, w3: .0922, r: 1 };
export const UR5 = { base: .0892, shoulder: .1359, upper: .425, elbow: -.1197, fore: .3923, w1: .093, w2: .0947, w3: .0823, r: .78 };

const metal = new THREE.MeshStandardMaterial({ color: 0xd3d6d8, metalness: .55, roughness: .34 });
const joint = new THREE.MeshStandardMaterial({ color: 0xe6e8ea, metalness: .35, roughness: .4 });
const cap = new THREE.MeshStandardMaterial({ color: 0x5b9bc8, metalness: .1, roughness: .45 });
const dark = new THREE.MeshStandardMaterial({ color: 0x26282b, metalness: .4, roughness: .5 });
export const mats = { metal, joint, cap, dark };

const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; return m; };
// Rounded cylinder along y from a to b.
function can(r, a, b, mat, e = r * .16) {
  const p = [[0, a], [r - e, a], [r - e * .3, a + e * .3], [r, a + e], [r, b - e], [r - e * .3, b - e * .3], [r - e, b], [0, b]].map(v => new THREE.Vector2(...v));
  return mesh(new THREE.LatheGeometry(p, 48), mat);
}
const alongZ = m => { m.rotation.x = Math.PI / 2; return m; };

export class Arm extends THREE.Group {
  constructor(k = UR10) {
    super();
    const r = k.r, root = new THREE.Group();
    root.rotation.x = -Math.PI / 2; // the robot's z axis points up
    this.add(root);
    // Each joint: offset from the last one, a fixed tilt about y, and the axis it turns around.
    const spec = [
      [[0, 0, k.base], 0, "z"], [[0, k.shoulder, 0], Math.PI / 2, "y"], [[0, k.elbow, k.upper], 0, "y"],
      [[0, 0, k.fore], Math.PI / 2, "y"], [[0, k.w1, 0], 0, "z"], [[0, 0, k.w2], 0, "y"]];
    let up = root;
    this.joints = spec.map(([o, tilt, axis]) => {
      const f = new THREE.Group(), j = new THREE.Group();
      f.position.set(...o); f.rotation.y = tilt; f.add(j); up.add(f); up = j; j.userData.axis = axis;
      return j;
    });
    this.tip = new THREE.Group(); this.tip.position.y = k.w3; up.add(this.tip);
    const [pan, lift, elbow, wr1, wr2, wr3] = this.joints;
    const R = .076 * r, E = .062 * r, F = .046 * r;
    root.add(alongZ(can(.098 * r, 0, .03 * r, dark)), alongZ(can(R, .02 * r, k.base - R * .9, joint)));
    pan.add(alongZ(can(R, -R * .85, R * 1.02, joint)), can(R * .98, -R * 1.02, k.shoulder - R * 1.02, joint), can(R * .9, -R * 1.24, -R * .98, cap));
    lift.add(can(R, -R, R, joint), can(R * .9, R * .98, R * 1.24, cap), alongZ(can(R * .74, R * .6, k.upper - E * .6, metal)));
    // Elbow: the joint spans from the upper arm's plane to the forearm's.
    const jog = new THREE.Group(); jog.position.set(0, 0, k.upper); lift.add(jog);
    jog.add(can(E, -E * 1.02, E, joint), can(E * .9, E * .98, E * 1.24, cap));
    elbow.add(can(E, -E, -k.elbow - E * 1.02, joint), can(E * .9, -E * 1.24, -E * .98, cap), alongZ(can(E * .72, E * .6, k.fore - F * .6, metal)));
    wr1.add(can(F, -F, k.w1 - F, joint), can(F * .9, -F * 1.25, -F * .98, cap));
    wr2.add(alongZ(can(F, -F, k.w2 - F, joint)), alongZ(can(F * .9, -F * 1.25, -F * .98, cap)));
    wr3.add(can(F, -F, k.w3 - .012 * r, joint), can(F * .8, k.w3 - .014 * r, k.w3, dark), can(F * .9, -F * 1.25, -F * .98, cap));

    // Two-finger gripper. `this.grab` is the point between the fingertips.
    const box = (x, y, z, m) => mesh(new THREE.BoxGeometry(x, y, z), m), h = .062 * r;
    const palm = can(.036 * r, 0, h, dark); this.tip.add(palm);
    const bar = box(.034 * r, .026 * r, .13 * r, dark); bar.position.y = h + .01 * r; this.tip.add(bar);
    this.fingers = [-1, 1].map(s => {
      const g = new THREE.Group(), a = box(.024 * r, .085 * r, .012 * r, metal), b = box(.026 * r, .03 * r, .004 * r, dark);
      a.position.set(0, .042 * r, s * .006 * r); b.position.set(0, .07 * r, -s * .001 * r);
      g.add(a, b); g.position.y = h + .02 * r; g.userData.s = s; this.tip.add(g); return g;
    });
    this.grab = new THREE.Group(); this.grab.position.y = h + .09 * r; this.tip.add(this.grab);
    this.open(.05);
    this.set([-1.6, -1.6, 1.9, -1.9, -1.57, 0]);
  }
  open(gap) { for (const f of this.fingers) f.position.z = f.userData.s * (gap / 2 + .003); }
  set(q) { this.q = q.slice(); this.joints.forEach((j, i) => { j.rotation[j.userData.axis] = q[i]; }); this.updateMatrixWorld(true); }

  // Damped least squares inverse kinematics: move the grab point to `pos` with orientation `rot`.
  reach(pos, rot, steps = 6) {
    const p = new THREE.Vector3(), o = new THREE.Vector3(), a = new THREE.Vector3(), r = new THREE.Quaternion();
    let miss = 0;
    for (let n = 0; n <= steps; n++) {
      this.grab.getWorldPosition(p); this.grab.getWorldQuaternion(r);
      const d = rot.clone().multiply(r.invert()); if (d.w < 0) d.set(-d.x, -d.y, -d.z, -d.w);
      const e = [pos.x - p.x, pos.y - p.y, pos.z - p.z, 2 * d.x, 2 * d.y, 2 * d.z];
      miss = Math.hypot(...e);
      if (n === steps || miss < 1e-5) break;
      const cols = this.joints.map(j => {
        j.getWorldPosition(o); a.set(0, 0, 0); a[j.userData.axis] = 1; a.transformDirection(j.matrixWorld);
        const v = a.clone().cross(p.clone().sub(o)); return [v.x, v.y, v.z, a.x, a.y, a.z];
      });
      // (J Jt + damping) x = e, then dq = Jt x
      const M = e.map((v, i) => [...e.map((_, k) => cols.reduce((s, c) => s + c[i] * c[k], 0) + (i === k ? 2e-4 : 0)), v]);
      for (let i = 0; i < 6; i++) {
        let m = i; for (let k = i + 1; k < 6; k++) if (Math.abs(M[k][i]) > Math.abs(M[m][i])) m = k;
        [M[i], M[m]] = [M[m], M[i]];
        for (let k = 0; k < 6; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let c = i; c < 7; c++) M[k][c] -= f * M[i][c]; }
      }
      const x = M.map((row, i) => row[6] / row[i]);
      this.set(this.q.map((q, i) => q + Math.max(-.35, Math.min(.35, cols[i].reduce((s, c, k) => s + c * x[k], 0)))));
    }
    return miss;
  }
}
// Gripper pointing straight down, fingers opening front to back.
export const DOWN = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 1)));

// Soft studio lighting shared by the intro and the project pictures.
export function light(scene, renderer, env, size = 1.6) {
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, .04).texture; scene.environmentIntensity = .75; pm.dispose();
  const sun = new THREE.DirectionalLight(0xffffff, 2.1); sun.position.set(-1.6, 3.4, 2.2); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 7; sun.shadow.blurSamples = 16; sun.shadow.bias = -.0004; sun.shadow.normalBias = .01;
  Object.assign(sun.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: .5, far: 8 });
  scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: .2 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  return { sun, floor };
}
