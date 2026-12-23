// Path planner demo on the lab's occupancy grid, plus the "Copy" button.
{
// Grid: 244 x 170 cells of 5 cm, run-length encoded. A = free, B = wall, C = unknown.
const RLE = "A6C1A1C3A1C2A9B1AdB1A1cB1A15B1A8C1A4C2A1C1A2C1A1C1A1C6A2CdA1B1A1oB1C4A7C1A1C1A1C4A1C1A1C1A1zB1C1A4B2AbB1AeB1A2B1A1B1A6B1A8B1C3A1C1A3C1A1C6A3CcB2A1nB2C4B1A4B1C1A1C1A1C4A1C2A1C1A1C1A9B1AeB1A1B1AgB1A1B2A1B2A1B1A3B1A1B4A1BmA1B1A2B1A2B2A1BaA1B5A4B1A2B1A1B5A1B1C3B1C1B1A3C6A3CcA1B1A1oB2C3B1A4B1A1C1A1B1C1B4C1BiA1B2oA1B2A1B1C1B3A2B1C1B2A1C5A1C1A1B1C7A3CbA1B1A1oB3C2B1A4B3C1B2A1BdC1BvA1B5A8B1A7B1A8B1A9B1A4B2A6B1AhB7C1B2C1B2C4B1C5A1C1A1C8B3CcB1A1oB1A1B1C3A3B2C1A1B3A1B2AaB3AvB2C2AyB2AvB2CkA1C2A1CnB1A1qB1C2A4B2A1B2AfB3AtB1A2C1B1C1A1wB1CkB1C1A1CoB2A1pB1C2A5B2A1B1AgB1AuC1A4C1A1bC1AjB2CmB1CnB2A1qB1C2A1B1A3B1A1eC1A1B1A1zB1C1aA1B1A1pB2C2A1B1A3B1A1dC1A1C1A1cC1AmB2C1aA1B1A1pB2C2A1C1A3B1C1A1cC1A4C2A17B1AnB2C1aA1B1A1pB1C3B1C1B1A2B1A1iC1B1A18C1AmB2C1aA1B1A1pB2C4B1A2B1AjB1AvB1A1B1A1xB2C1aB2A1pB2C5A2B2C1AhB2A8B1ApC1A1vB2C1aB2A1pB2C5A2B2AiB2AsC1B1A3B1A17C1A1C1AmB2C1aA1B1A1pB1A1C5A3B1A1bB1A2B1A2B1A10B1A1C1A3C2A1C1AmB2C1aA1B1A1pB2C5A3B1ArB2AmB1A2C1AzB1C2A3C1ApB2C1bB2A1oB1C6A3B1C1A1bB2A4B1AyB2A4C2ApB2C1bB1A1pB1C6A3B1AsB1AhB3A4B2AkB1AfB2A2C1AqB2C1bB1A1pB1A1C5A2B2AsB1A16B1AmC2AqB2C1bB2A1oB2C4A3B2A1gB1AiB1AhB1A4C2ArB1C1bB1A1pB2C4A3B3A8B1AiB1AhB1A2B1A2B1A11B1A1B1A1C1ArB2C1aB2A1pB2C4A3B1A1B1A7B2AiB2AfB3A1B1A1B2AzB1A4C1A1B1AqB2C1aA1B1A1pB1C5A3B4A6B2A10B3A1B1AiB1AhB2A4B1A1B1AqB2C1aB2A1pB1C5A3B1A1fB1AlB1AdB5A1C1AiB1AaB2C1aA1B1A1pB1A1C4A3B1A1fB2A10B2A1B1AjB2A9B2C1aA1B1A1pB1A1C4B1A2B1A2hB1A3B1AtB2C1bB2A1pB1A1C3A3B1A2gB5A2B1AnB6C1bB1A1qB2C3A3B1A2hB5AqB1A2B1C1cB1A1qB1A1C3A3B1A3cB1A2B2C1bA1B1A1mB1A2B2C3A3B1A3cB1A3B1C1bB2A1nB1A1B1A1C3A3B1A3cB1A3B1C1bB1A1oB4C3B1A2B1A3cB2A2B1C1bB1A1oB3C5A2B1A3cB3A1B1C1A1B1C3B1C6A1B1CvB3A1nB2C6A2B2A3bB2A2B5C1A1C3A1B1A2B2CvA1B1A1oB1A1C6A3B1AgB1A2uB2A1B1A2B1A1C1A1C1A8B1C1A3B1CqA1B2A1nB1A1C6A3B1A3cB1A5B2A8B1A1B1A3B1CrA1B1A1oB2C6A3B1AeB1A2wB2AiB1CvB1A1oB1A1C6A3B1A3pB2A1CzB2A1nB2C6A3B1A3pB1C11B2A1qC5A3B1A3pB1C11B1A1oB3C5A3B1AgB1A1B1A36B2CzB2A1oB1C7B1A2B2AgB6A32B1C10B3A1nB1A1C6A4B1A35B1AiB2CzA1B1A1oB2C6A4B1AhB1A2mB2AiB2CzA1B2A1nB1A1C6B1A3B1A3oB1C11B1A1oB2A1C6A3B1A3oB2C10B1A1oB1A1B1C6A3B1A3oB2C10B1A1oB1A1C7A3B1A3oB1C11B1A1oB1A2C6A3B1A3oB1C10B2A1oB1A1B1C6A3B1A3oB1C10A1B1A1oB2C7A3B1A31B3A2B4A2B1AbB1C10A1B1A1oB1A1C7A3B2A30B2ChA4B1C11B1A1oB2C7A4B1A30B2CiA2C1A1C11B1A1oB1A1C7A4B1A30B2CiA3C12A1B1A1nB1A1C7A4B1A30B2ChA2C1A1C11B2A1oB1A2C6A4B1A30B2ChA3C1B1C10A1B2A1nB3C6A4B1A30B2ChA1C1A1C1A1C10A2B1A1nB1C1A1C6A4B1A9B3A2oB2CgA3C1B1C12B1A1oB1A1B1C6A3B3A9B3A2nB2CgA5B1C11B2A1oB1A1C6A3B2AbB1A2oB2CfA2C1A2B1A1C10B1A1B1A1nB1C1B1C6A2B3A30B2CfA6C11A2B1A1nB1A1C7A3B1A31B2CfA1C1A4B1C10A1B2A1nB1A1C7A3B1A31B2CeA6B1A1C11B2A1nB1A1C7A2B2A31B2CeA4C1A2B1C10B2A1oB2C7A2B1A32B2CdA7B2C10A1B1A1oB1A2C6A2B1A32B2CdA8B1C10A1B2A1nB1A1B1C6A2B1A32B2C2B1CaA8C11B3A1nB1A1B1C6A2B1A32B6C8A3C1A4B2C10A1B1A1oB1A1C7A2B1A33B4C9A9B1C11B2A1nB2A1C6A2B1AcB1A2sB2C8A3C1A6B1CjA1B2CfB1A1oB1C1A1C6A2B1A36B2C7AaB1CdB1C1A1B1A1B1A2B1CeB3A1nB1C1B1C6A2B1A36B2C6AbB1C2A1B1C4A1B1C1B5A1B1A2B3CdA2B1A1nB1A1B1C6A2B1AeB3A2B1A2mB2C6AbB2A1B3A1B1A1B3A9B1A1B3CcB2A1nB1A1C7A2B1A36B2C1B4AcB4A2B4AeB2CbB2A1oB1A1C7A2B1A36B6AhB1A2B2AeB3CbA1qB1A1C7A2B1A38B1A1B1A12B2CbB1A1B1A1nB1A2C6A2B1A4dB2CbA1B2A1dB1A1B1A5B1A1B1A1B1C6A2B1A4dB2CbB1A1B1A1cB6A1B6A1C6A2B1A4dB2CbA1B2A1dB1A1B6A1B1C2B1C6A2B1A4dB2CbB1A1B1A1dB1A1C3B1C1B2CaA2B1A4eB1CbA2B1A1cB2A1ChA2B1A4dB2CbB2A1eB1A1B1CgA2B1A4dB2CbA1B1A1eB2ChA2B1A4dB2CbB3A1dB1C1A1CgA2B1A4bB2C1A1B1CaA1B1A1dB2A2CgA2B1A4dB1CcB2A1dB2A2CgA2B1A4cC1A1B1A1B1C9B1A1fB2A1C2A1B1C3B1C8A2B2A4cB1A1B1A1B1C8B2A1eB1A4C2A1B2A1C8A3B1A4fB1A2B1C6A1B1A1eB5A1B1A1C1B1A1C8A3B1A4dC1B3C1A3B1C3B2A1cBaA1B1C9A3B1A4iB1A1C4B3A1kB2A1B1C9A3B1A42C1AaC1A4B9A1nB1C2A1B1C5A3B1A3wB1A2B1A1B1A1B5A1B1A1B2A1B5A1B7A1qC7A3B1AbB1A1B1AhB1A2yBlA1B2A3B1A3B2A1nB6C4A2B4A9B4AfB2AcB1A2mB2A1B1A1B1AkB1A1B3A1sB2C4A2B3AbB1AfC1A2B1AcB2A2nB1A1B7AbB1A1B1A1B4A1tB2C4A2B1AsB5A3eB1A1B1A1B1A1B4A1yB1C5A2B1AtB1A1B3A5mB1C4A2B1AhB1AbB2A1B1A5mB3C3A2B1AiB3A8B1A5pB1A1B1C3A2B1AiB1C1B1A8B1A5pB3C3A2B1AiC2B1A8B2A5pB2C3A2B1AiC2B1A5zB2C3A2B1AhB1C2B1A5zB2C3A2B1AiC2B1A5zB2C3A2B1AiB3A5yB3C3A2B1AhB4A5zB2C3A2B1AhB4A5zB2C3A2B1AiB1A61B2C3A2B5AbB1AmB8A5aB2C3A6B10A6B3A59B1C3A6nB2C3A6iB1A1B5C3A6iB1C1A1B1A1B1C4A6jB1C8A6iB2C8A6iB2C8A6iB2C8A4nB3A1sB2C8A4nB3A1sB2C8A4nB4A1sB1C8A4nB4A1rB2C8A4nB4A1sB1C8A4oB3A1rB2C8A4oB3A1sB1C8A4nB4A1sB1C8A4oB3A1sB1C8A4oB3A1rB2C8A4nB4A1rB2C8A4nB4A1sB1C8A4oB3A1rB2C8A4nB4A1sB1C8A4nB4A1rB2C8A4oB3A1rB2C8A4oB3A1rB2C8A4nB4A1rB2C8A4oB3A1rB2A1C7A4nB4A1rB1A1B1C7A4oB3A1rB2A1C7A4oB3A1rB1C1A1C7A4oB3A1rB3C7A4oB3A1rB1A1B1C7A4oB3A1rB2C8A37B1A1BcA13B3A1rB1A1C8A2pBwAwB1A5B1A1B4A1pB2C8A1vB18A1C1B1A2B1A1B1A1B1C1B1C3B1C1B1AwB5A3B6A1mB3A1B2A1B1C3A11B5A1B14A1B1A1C1B1A2C1B2A2B1A1B2A1C1B2A1C1B1C2B2C2B2C2B1A1C1B1C8B2AvB1A1B4A1B2C1B1C1B2A1nB8C2A11BqA1C1B1A1C2B1A1B2C4B2A1C3B1C1B1A1C4B1A1CzB2AwB4C1B1A1B2C2B2A1vB2A11B2C4B1A1C6B1A1C5B1A1C1wB1AxB2A1B2A1B3C2B2A2yB2C2hB1AxB2A3B1A1B1A1C2B2A2yB2C2hB2AvB2A6B2C2B2A2yB2C2hB2AwB2A5B2C2B2A2yB2C2hB2A13B1C3B2A2yB2C2iB1A11B3A1C2B2A2yB2C2gB1C1B1A13B1A1B1C1B2A2yB2C2gA1C1B1A11B1A1B6A26B1ArB2C2gA1C1B1A13B3A1B2A25B2AqB3C2gB3A13B1C2A1B2A2xB3C2fB4A13B2C2B2A2xB3C23B1C2B1C1B1C1B2C1B1C1B4AsBcC1B1C1B2A2xB3C1xB1C1B1C1B1C1B1C1B1A1B1A1BaAqB3A4B2A2B4C2B2A2xB3C1nB2C2B1C1B1A1B3C1BkAqB9C1B3C4B2A2xB3C14B1C1B1C1B5C1B1C2B2C1BqAzB3CeB2A2xB3CoB1C3B1C1B2C2B1C1B1C1BtA1B1A1cB1A2CeB1A2zB2C3B1C9B1C1B1A1BtA2B2A1vB3A1CdB1A1oB3A18ByA2dB5CbB2A1nB8A14BbA30B3C2A1B6C1B1C2A1B1A1nB4C1B2C1A3B2A3B1A47B6C1A4B1C3B3A1nB1A1B1C4A4B5A4cB1A5B3C1A1B1A1oB2C6A2";
const W = 244, H = 170, CELL = 0.05, ROBOT = 4; // ROBOT: clearance in cells
const grid = new Uint8Array(W * H);
{ let i = 0; for (const [, k, n] of RLE.matchAll(/([ABC])([0-9a-z]+)/g)) { const len = parseInt(n, 36); grid.fill("ABC".indexOf(k), i, i + len); i += len; } }

// Cells the robot's centre may not enter: walls and unknown space, grown by the robot's radius.
const blocked = new Uint8Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  if (x < ROBOT || y < ROBOT || x >= W - ROBOT || y >= H - ROBOT) blocked[y * W + x] = 1;
  if (!grid[y * W + x]) continue;
  for (let b = -ROBOT; b <= ROBOT; b++) for (let a = -ROBOT; a <= ROBOT; a++) {
    const p = x + a, q = y + b;
    if (a * a + b * b <= ROBOT * ROBOT && p >= 0 && q >= 0 && p < W && q < H) blocked[q * W + p] = 1;
  }
}
const isBlocked = (x, y) => blocked[(y | 0) * W + (x | 0)] !== 0;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clear = (a, b) => {
  const n = Math.ceil(dist(a, b) * 2) || 1;
  for (let i = 0; i <= n; i++) if (isBlocked(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n)) return false;
  return true;
};
const nearestFree = (p, ok) => {
  let best = null, bd = Infinity;
  for (let i = 0; i < W * H; i++) if (ok[i]) { const q = { x: i % W + .5, y: (i / W | 0) + .5 }, d = dist(p, q); if (d < bd) { bd = d; best = q; } }
  return best;
};
const free = blocked.map(v => 1 - v);
const start = nearestFree({ x: 40, y: 58 }, free);
// Everywhere the robot can actually drive to.
const reach = new Uint8Array(W * H);
{ const todo = [(start.y | 0) * W + (start.x | 0)]; reach[todo[0]] = 1;
  while (todo.length) { const c = todo.pop(); for (const n of [c - 1, c + 1, c - W, c + W]) if (free[n] && !reach[n]) { reach[n] = 1; todo.push(n); } } }

const randomPoint = () => ({ x: Math.random() * W, y: Math.random() * H });

// Rapidly-exploring random tree, stepping 0.3 m at a time.
function rrt(from, to) {
  const nodes = [{ ...from, up: -1 }], edges = [];
  for (let i = 0; i < 30000; i++) {
    const s = Math.random() < .06 ? to : randomPoint();
    let near = 0, nd = Infinity;
    for (let k = 0; k < nodes.length; k++) { const d = (nodes[k].x - s.x) ** 2 + (nodes[k].y - s.y) ** 2; if (d < nd) { nd = d; near = k; } }
    const n = nodes[near], d = Math.sqrt(nd) || 1, f = Math.min(1, 6 / d);
    const p = { x: n.x + (s.x - n.x) * f, y: n.y + (s.y - n.y) * f, up: near };
    if (!clear(n, p)) continue;
    nodes.push(p); edges.push([n, p]);
    if (dist(p, to) < 6 && clear(p, to)) {
      const path = [to]; for (let k = nodes.length - 1; k >= 0; k = nodes[k].up) path.unshift(nodes[k]);
      return { nodes, edges, path };
    }
  }
  return { nodes, edges, path: null };
}

// Probabilistic roadmap: scatter points, join close ones, then search the graph with Dijkstra.
function prm(from, to) {
  const nodes = [from, to], links = [[], []], edges = [];
  for (let goal = 200; goal <= 1600; goal *= 2) {
    while (nodes.length < goal) {
      const p = randomPoint(); if (isBlocked(p.x, p.y)) continue;
      nodes.push(p); links.push([]);
    }
    edges.length = 0; links.forEach(l => l.length = 0);
    for (let a = 0; a < nodes.length; a++) for (let b = 0; b < a; b++) {
      const d = dist(nodes[a], nodes[b]);
      if (d < 24 && clear(nodes[a], nodes[b])) { links[a].push([b, d]); links[b].push([a, d]); edges.push([nodes[a], nodes[b]]); }
    }
    const cost = nodes.map(() => Infinity), up = nodes.map(() => -1), open = new Set(nodes.keys()); cost[0] = 0;
    while (open.size) {
      let c = -1; for (const k of open) if (c < 0 || cost[k] < cost[c]) c = k;
      if (c === 1 || cost[c] === Infinity) break;
      open.delete(c);
      for (const [k, d] of links[c]) if (cost[c] + d < cost[k]) { cost[k] = cost[c] + d; up[k] = c; }
    }
    if (cost[1] < Infinity) { const path = []; for (let k = 1; k >= 0; k = up[k]) path.unshift(nodes[k]); return { nodes, edges, path }; }
  }
  return { nodes, edges, path: null };
}

// Cut corners where the straight line is clear, then round what is left.
function smooth(path) {
  let p = path.slice();
  for (let i = 0; i < 250 && p.length > 2; i++) {
    const a = Math.random() * (p.length - 2) | 0, b = a + 2 + (Math.random() * (p.length - a - 2) | 0);
    if (clear(p[a], p[b])) p.splice(a + 1, b - a - 1);
  }
  for (let r = 0; r < 3; r++) {
    const q = [p[0]];
    for (let i = 1; i < p.length - 1; i++) {
      const mix = (a, b) => ({ x: a.x * .75 + b.x * .25, y: a.y * .75 + b.y * .25 });
      const a = mix(p[i], p[i - 1]), b = mix(p[i], p[i + 1]);
      if (clear(a, b)) q.push(a, b); else q.push(p[i]);
    }
    q.push(p[p.length - 1]); p = q;
  }
  return p;
}
const lengthOf = p => p.reduce((s, v, i) => i ? s + dist(v, p[i - 1]) : 0, 0);

// Drawing
const cv = document.getElementById("map"), g = cv.getContext("2d"), stat = document.getElementById("stat");
const layer = (kind, colour) => {
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d"); x.fillStyle = colour;
  for (let i = 0; i < W * H; i++) if (grid[i] === kind) x.fillRect(i % W, i / W | 0, 1, 1);
  return c;
};
let C, unknown, shade, top; // colours come from the page's theme
function paint() {
  const css = getComputedStyle(document.documentElement), v = n => css.getPropertyValue("--" + n).trim();
  C = { map: v("map"), wall: v("wall"), trace: v("trace"), copper: v("copper"), ink: v("ink"), bg: v("bg") };
  unknown = layer(2, v("unknown")); shade = layer(1, v("wallside")); top = layer(1, C.wall);
}
paint();
const still = matchMedia("(prefers-reduced-motion: reduce)");
let mode = "rrt", robot = { ...start, a: 0 }, goal, plan, route, shown = 0, gone = 0, scale = 1, raf = 0, last = 0;

const line = pts => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.stroke(); };
function scan() { // simulated lidar: 90 rays, up to 3 m
  g.beginPath();
  for (let i = 0; i < 90; i++) {
    const a = i / 90 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); let r = 0;
    while (r < 60) { const x = robot.x + c * r, y = robot.y + s * r; if (x < 0 || y < 0 || x >= W || y >= H || grid[(y | 0) * W + (x | 0)]) break; r++; }
    g.lineTo(robot.x + c * r, robot.y + s * r);
  }
  g.closePath(); g.fillStyle = C.trace + "24"; g.fill();
}
function draw() {
  g.setTransform(scale, 0, 0, scale, 0, 0);
  g.fillStyle = C.map; g.fillRect(0, 0, W, H);
  g.imageSmoothingEnabled = false; g.drawImage(unknown, 0, 0);
  scan();
  g.lineCap = g.lineJoin = "round";
  if (plan) {
    g.strokeStyle = mode === "rrt" ? C.trace + "77" : C.trace + "3c"; g.lineWidth = .5; g.beginPath();
    for (const [a, b] of plan.edges.slice(0, shown)) { g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); }
    g.stroke();
  }
  for (let i = 3; i > 0; i--) g.drawImage(shade, i * .35, i * .35);
  g.drawImage(top, 0, 0);
  if (route && shown >= plan.edges.length) { g.strokeStyle = C.copper; g.lineWidth = 2.2; line(route); }
  if (goal) {
    g.fillStyle = C.copper; g.beginPath(); g.arc(goal.x, goal.y, 4.6, 0, 7); g.fill();
    g.fillStyle = C.map; g.beginPath(); g.arc(goal.x, goal.y, 2.2, 0, 7); g.fill();
  }
  g.save(); g.translate(robot.x, robot.y); g.rotate(robot.a);
  g.fillStyle = "#12343b33"; g.beginPath(); g.arc(1, 1.4, 6, 0, 7); g.fill();
  g.fillStyle = "#12343b"; g.fillRect(-2.6, -6.6, 5.2, 13.2);
  g.fillStyle = "#ffffff"; g.strokeStyle = "#12343b"; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#12343b"; g.beginPath(); g.arc(-.6, 0, 2.2, 0, 7); g.fill();
  g.fillStyle = C.copper; g.fillRect(2.4, -1, 1.7, 2);
  g.restore();
}
function place(d) { // put the robot d cells along the route
  for (let i = 1; i < route.length; i++) {
    const s = dist(route[i - 1], route[i]);
    if (d <= s || i === route.length - 1) {
      const f = s ? Math.min(1, d / s) : 1, a = route[i - 1], b = route[i];
      let turn = Math.atan2(b.y - a.y, b.x - a.x) - robot.a; turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      robot = { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, a: robot.a + (still.matches ? turn : turn * .25) };
      return;
    }
    d -= s;
  }
}
function say(done) {
  const n = plan.nodes.length, m = lengthOf(route) * CELL;
  write(stat, (done ? "Goal reached." : "Path found.") + " {0} used {1} nodes for a {2} m path.", mode.toUpperCase(), l => n.toLocaleString(l), l => m.toLocaleString(l, { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
}
function tick(t) {
  const dt = Math.min(50, t - last || 16); last = t;
  if (shown < plan.edges.length) {
    shown += Math.ceil(plan.edges.length * dt / 900);
    if (shown >= plan.edges.length) say(false);
  } else {
    gone += dt * .036; place(gone);
    if (gone >= lengthOf(route)) { place(1e9); draw(); say(true); raf = 0; return; }
  }
  draw(); raf = requestAnimationFrame(tick);
}
function go(to, instant) {
  cancelAnimationFrame(raf); raf = 0;
  goal = nearestFree(to, reach);
  const from = { x: robot.x, y: robot.y };
  plan = (mode === "rrt" ? rrt : prm)(from, goal);
  if (!plan.path) { route = null; shown = 1e9; write(stat, "No path found this time. Try another goal."); draw(); return; }
  route = smooth(plan.path); shown = 0; gone = 0; last = 0;
  if (still.matches) { shown = 1e9; place(1e9); say(true); draw(); return; }
  if (instant) { shown = 1e9; say(false); } else write(stat, "Planning a path…");
  draw(); raf = requestAnimationFrame(tick);
}
const size = new ResizeObserver(() => { cv.width = Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 2)); cv.height = Math.round(cv.width * H / W); scale = cv.width / W; draw(); });
size.observe(cv);
addEventListener("look", () => { paint(); draw(); });

const anyGoal = () => { let p; do p = randomPoint(); while (!reach[(p.y | 0) * W + (p.x | 0)] || dist(p, robot) < 70); return p; };
cv.addEventListener("click", e => { const r = cv.getBoundingClientRect(); go({ x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }); });
document.getElementById("rand").addEventListener("click", () => go(anyGoal()));
for (const m of ["rrt", "prm"]) document.getElementById(m).addEventListener("click", () => {
  mode = m; for (const k of ["rrt", "prm"]) document.getElementById(k).setAttribute("aria-pressed", k === m);
  go(dist(goal, robot) < 70 ? anyGoal() : goal);
});
go({ x: 216, y: 52 }, true);

const copy = document.getElementById("copy");
copy.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("aadityaauti@gmail.com"); write(copy, "Copied"); }
  catch { write(copy, "Select and copy"); }
  setTimeout(() => write(copy, "Copy"), 2000);
});
}
