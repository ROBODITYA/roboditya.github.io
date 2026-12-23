// Guide robot on a slow turntable, built from its CAD files. Drag it to turn it by hand.
import * as THREE from "./vendor/three.module.min.js";
import { RoomEnvironment } from "./vendor/RoomEnvironment.js";
import { light } from "./robot.js";

const box = document.getElementById("guide"), cv = document.getElementById("turn"), btn = document.getElementById("rest");
const LAP = 32; // seconds for one full turn

async function start() {
  const { lo, hi, size, parts } = await import("./guide-mesh.js");
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, 1.4, .1, 20), tall = hi[2] - lo[2];
  const { sun } = light(scene, renderer, new RoomEnvironment(), 1);
  sun.position.set(-1.3, 2.4, 1.9); sun.target.position.set(0, tall / 2, 0); scene.add(sun.target);
  if (innerWidth < 700) sun.shadow.mapSize.set(1024, 1024);
  cam.position.set(0, tall * .5 + .95, 3.55); cam.lookAt(0, tall * .485, 0);

  const mat = (color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const M = { shell: mat(0xf1ebdf, .42), rubber: mat(0x22282c, .8), metal: mat(0xbfc4c6, .32, .7), lidar: mat(0x1f7482, .35), copper: mat(0xb7623a, .45), board: mat(0x2f7a5a, .6), tablet: mat(0x12343b, .16, .2) };
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer, robot = new THREE.Group(), table = new THREE.Group();
  for (const [name, p] of Object.entries(parts)) {
    const g = new THREE.BufferGeometry(), pos = Float32Array.from(new Uint16Array(bytes(p.pos)), (v, i) => v / 65535 * size + lo[i % 3]);
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(bytes(p.nor)), 3, true));
    g.setIndex(new THREE.BufferAttribute(new (p.big ? Uint32Array : Uint16Array)(bytes(p.idx)), 1));
    const m = new THREE.Mesh(g, M[name]); m.castShadow = m.receiveShadow = true; robot.add(m);
  }
  robot.rotation.x = -Math.PI / 2; robot.position.set(-(lo[0] + hi[0]) / 2, -lo[2], (lo[1] + hi[1]) / 2); table.add(robot); scene.add(table);

  let on = !matchMedia("(prefers-reduced-motion: reduce)").matches, seen = false, raf = 0, last = 0, speed = on ? 1 : 0, held = null;
  table.rotation.y = -.75;
  const draw = () => renderer.render(scene, cam);
  function tick(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    speed += ((on && held === null ? 1 : 0) - speed) * Math.min(1, dt * 3); // eases in and out
    table.rotation.y += speed * dt * 2 * Math.PI / LAP; draw();
    raf = seen && (on || held !== null || speed > .01) ? requestAnimationFrame(tick) : 0;
  }
  const run = () => { btn.textContent = on ? "Pause" : "Play"; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const mood = () => { const night = document.documentElement.dataset.look === "dark"; M.tablet.color.set(night ? 0x35606b : 0x12343b); draw(); }; // keeps the tablet visible on dark
  const fit = () => { if (!box.clientWidth) return; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(box.clientWidth, box.clientHeight, false); cam.aspect = box.clientWidth / box.clientHeight; cam.updateProjectionMatrix(); draw(); };
  cv.addEventListener("pointerdown", e => { held = e.clientX; cv.setPointerCapture(e.pointerId); run(); });
  cv.addEventListener("pointermove", e => { if (held === null) return; table.rotation.y += (e.clientX - held) * .011; held = e.clientX; });
  for (const e of ["pointerup", "pointercancel"]) cv.addEventListener(e, () => { held = null; });
  btn.addEventListener("click", () => { on = !on; run(); });
  addEventListener("look", mood);
  fit(); mood(); box.classList.add("ready"); btn.hidden = false;
  new ResizeObserver(fit).observe(box);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(); }).observe(box);
  cv.turn = a => { on = false; speed = 0; table.rotation.y = a; run(); draw(); }; // for tests
  cv.angle = () => table.rotation.y;
}
// Load the model only when the visitor gets close to it.
const wait = new IntersectionObserver(([e]) => { if (e.isIntersecting) { wait.disconnect(); start(); } }, { rootMargin: "800px" });
wait.observe(box);
