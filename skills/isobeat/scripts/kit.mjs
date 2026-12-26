/**
 * isobeat drawing kit. Turns a scene description into one self-contained,
 * self-playing SVG: no JavaScript, no fonts to load, no dependencies.
 *
 * World axes: x runs down-right, y runs down-left, z runs up. Unit: SVG px.
 */
export const WIDTH = 560;
const BAND = 92; // narration strip under the scene
const COS = Math.cos(Math.PI / 6);
const r2 = v => +v.toFixed(2);

export const project = ([x, y, z = 0]) => [(x - y) * COS, (x + y) / 2 - z];
const pt = v => project(v).map(c => +c.toFixed(1)).join(" ");
const poly = pts => `M${pts.map(pt).join("L")}Z`;
const add = (a, b) => [0, 1, 2].map(i => (a[i] ?? 0) + (b[i] ?? 0));
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------- shapes ---------- */

/** Outline with soft corners. `n` = 2 is a circle arc, higher is squarer, like an app icon. */
function outline([x, y], w, d, r, n = 2.7) {
  const bend = v => Math.sign(v) * Math.abs(v) ** (2 / n);
  return [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]].flatMap(([sx, sy, from]) =>
    Array.from({ length: 9 }, (_, i) => {
      const a = ((from + i * 11.25) * Math.PI) / 180;
      return [x + sx * (w / 2 - r) + r * bend(Math.cos(a)), y + sy * (d / 2 - r) + r * bend(Math.sin(a))];
    }),
  );
}

const shade = (color, pct) => `color-mix(in srgb,${color},#0f1a2e ${pct}%)`;
const paint = color => ({ top: color, left: shade(color, 13), right: shade(color, 24), edge: shade(color, 30) });
const METAL = { top: "var(--top)", left: "var(--left)", right: "var(--right)", edge: "var(--edge)" };

/** Solid with soft corners. `at` is the centre of its base. */
export function slab(at, [w, d, h], { r = 12, n, faces = METAL } = {}) {
  const [x, y, z = 0] = at;
  const ring = outline([x, y], w, d, r, n);
  const best = f => ring.reduce((b, p, i) => (f(p) > f(ring[b]) ? i : b), 0);
  const west = best(p => p[1] - p[0]);
  const east = best(p => p[0] - p[1]);
  const south = best(p => p[0] + p[1]);
  const wall = (from, to) => {
    const edge = [];
    for (let i = from; ; i = (i + 1) % ring.length) {
      edge.push(ring[i]);
      if (i === to) break;
    }
    return poly([...edge.map(p => [...p, z + h]), ...edge.reverse().map(p => [...p, z])]);
  };
  return (
    `<path d="${wall(east, west)}" fill="${faces.left}"/><path d="${wall(east, south)}" fill="${faces.right}"/>` +
    `<path d="${wall(east, west)}" class="line" stroke="${faces.edge}"/>` +
    `<path d="${poly(ring.map(p => [...p, z + h]))}" fill="${faces.top}"/>` +
    `<path d="${poly(outline([x, y], w - 2, d - 2, r - 1, n).map(p => [...p, z + h]))}" class="line rim"/>`
  );
}

export const flat = ([x, y, z = 0], w, d, r, attrs, n) =>
  `<path d="${poly(outline([x, y], w, d, r, n).map(p => [...p, z]))}" ${attrs}/>`;

/** Text always faces the reader. It is never tilted onto a surface. */
export function label(at, value, { dx = 0, dy = 0, anchor = "middle", cls = "name", fill } = {}) {
  const [x, y] = project(at);
  return `<text x="${r2(x + dx)}" y="${r2(y + dy)}" text-anchor="${anchor}" class="${cls}"${fill ? ` style="fill:${fill}"` : ""}>${esc(value)}</text>`;
}

export const TILE = 120;
export const PITCH = 172;
export const TOP = 14; // height of a tile's surface

/** App-icon shaped tile: an owner. What stands on it is what it holds. */
export function tile(at, name, { w = TILE, d = TILE, r = 38 } = {}) {
  const [x, y] = at;
  return (
    flat([x + 16, y + 16], w - 6, d - 6, r, 'class="shadow"') +
    flat([x + 6, y + 6], w, d, r, 'class="shadow"') +
    slab([x, y], [w, d, TOP], { r }) +
    (name ? label([x + w / 2, y + d / 2], name, { dy: r > 20 ? 9 : 20 }) : "")
  );
}

/** Two tiles with room between them, or four around a hub. */
export const PAIR = { near: [0, 122], far: [0, -122] };
export const AROUND = { left: [0, PITCH], hub: [0, 0], right: [PITCH, 0], up: [0, -PITCH] };
/** Middle of a surface, moved by dx and dy. */
export const onTop = ([x, y], dx = 0, dy = 0, dz = 0) => [x + dx, y + dy, TOP + dz];

/** Parent with three children, for trees. */
const SMALL = 88;
export const TREE = { parent: [-52, -52], children: [[-28, 158], [66, 66], [158, -28]] };
export const branch = i => link(TREE.parent, TREE.children[i]);
export const small = (at, name) => tile(at, name, { w: SMALL, d: SMALL, r: 28 });
/** The parent carries its name on the right, clear of its links. */
export const root = name => small(TREE.parent, "") + label(onTop(TREE.parent), name, { dx: 78, dy: 5, anchor: "start" });

/** Marked, empty place on the floor. */
export const place = (at, name, size = 100) =>
  flat(at, size, size, 32, 'class="dash"') + (name ? label(at, name, { dy: size / 2 + 12, cls: "note" }) : "");

export const slot = (at, first) => flat(at, 34, 34, 17, first ? 'fill="var(--slot)"' : 'class="dash"', 2);

export const STATUS = {
  waiting: ["var(--waiting)", "#1e1f22"],
  running: ["var(--running)", "#fff"],
  done: ["var(--done)", "#fff"],
  dropped: ["var(--dropped)", "var(--soft)"],
  failed: ["var(--failed)", "#fff"],
};

/** Unit of work or data: a puck with a short upright mark. */
export const puck = (mark, status) => {
  const [color, ink] = STATUS[status];
  return slab([0, 0], [31, 31, 9], { r: 15.5, n: 2, faces: { ...paint(color), right: shade(color, 13) } }) +
    `<text y="-4" text-anchor="middle" class="mark" style="fill:${ink}">${esc(mark)}</text>`;
};

export const block = (at, size, status, r = 9) => slab(at, size, { r, faces: paint(STATUS[status][0]) });

/** Screen in a stack: a thin sheet with its name beside it. */
export const sheet = status => block([0, 0, 0], [66, 92, 6], status, 14);
export const sheetName = (name, fill) => label([33, -46, 0], name, { dx: 28, dy: 5, anchor: "start", fill });

/** Track for work over time, cut into equal cells. */
export const LANE = { length: 324, cells: 8, step: 38 };
export const lane = (y, d = 84) => tile([0, y], "", { w: LANE.length, d, r: 20 });
export const cellX = (i, { cells, step } = LANE) => (i - (cells - 1) / 2) * step;
export const cell = (i, y, fill) => flat([cellX(i), y, TOP], 28, 28, 9, `fill="${fill}"`);
export const laneName = {
  back: (y, d, name) => label([-LANE.length / 2, y - d / 2, TOP], name, { dx: 26, dy: -10, anchor: "start" }),
  front: (y, d, name) => label([0, y + d / 2], name, { dx: -14, dy: 24, anchor: "end" }),
};

export const disk = ([x, y]) =>
  [0, 1, 2].map(i => slab([x - 14, y - 14, TOP + i * 13], [54, 54, 11], { r: 27, n: 2 })).join("");

/** Flat sign that faces the reader. `d` is a path centred on 0,0. */
export function sign(at, d, extra = "") {
  const [x, y] = project(onTop(at));
  return `<g transform="translate(${r2(x)} ${r2(y - 26)})"><path d="${d}" fill="var(--right)" transform="translate(3 4)"/><path d="${d}" fill="var(--top)" stroke="var(--edge)"/>${extra}</g>`;
}
export const cloud = at => sign(at, "M-26 16a14 14 0 0 1-1-28 20 20 0 0 1 37-7 16 16 0 0 1 15 35z");

export function link(from, to) {
  return `<path d="M${pt([...from, 1])}L${pt([...to, 1])}" class="link"/>`;
}

/** Dashed line on a surface: a deadline or a moment in time. */
export const mark = (from, to) => `<path d="M${pt(from)}L${pt(to)}" class="dash" style="stroke:var(--soft)"/>`;

/** Link between two neighbouring tiles, edge to edge. */
export function join(a, b, size = TILE) {
  const along = a[0] === b[0] ? 1 : 0;
  const dir = Math.sign(b[along] - a[along]);
  const [from, to] = [[...a], [...b]];
  from[along] += (dir * size) / 2;
  to[along] -= (dir * size) / 2;
  return { from, to, svg: link(from, to) };
}
/** Same drawing with the blue replaced by another status colour. */
export const recolor = (content, name) => `<g style="--running:var(--${name})">${content}</g>`;

/** Phone standing on a surface. `screen` is drawn flat, in screen coordinates. */
export function phone([x, y, z = 0], screen, w = 60, h = 102) {
  const [l, r, top] = [x - w / 2, x + w / 2, z + h];
  const [ox, oy] = project([l, y, top]);
  return (
    flat([x + 7, y - 1, z], w + 6, 18, 8, 'class="shadow"') +
    `<path d="${poly([[l + 9, y, top], [l + 9, y - 7, top], [r - 6, y - 7, top], [r, y - 7, top - 9], [r, y, top - 9]])}" fill="#5c6066"/>` +
    `<path d="${poly([[r, y, top - 9], [r, y - 7, top - 9], [r, y - 7, z + 7], [r, y, z + 7]])}" fill="#232528"/>` +
    `<g transform="matrix(${r2(COS)} .5 0 1 ${r2(ox)} ${r2(oy)})"><rect width="${w}" height="${h}" rx="11" fill="#2f3236"/>` +
    `<rect x="3.5" y="3.5" width="${w - 7}" height="${h - 7}" rx="8" fill="#fff"/>${screen}` +
    `<circle cx="${w / 2}" cy="9.5" r="2.2" fill="#2f3236"/><rect x="${w / 2 - 10}" y="${h - 9}" width="20" height="2" rx="1" fill="#9aa0a8"/></g>`
  );
}
export const bar = (x, y, w, h = 5, fill = "#d5dae1") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(h / 2, 5)}" fill="${fill}"/>`;

/** Ready-made phone screens, 60 by 102. */
export const screens = {
  home: bar(10, 20, 40, 22, "#c5d6f7") + bar(10, 48, 18, 18) + bar(32, 48, 18, 18) + bar(10, 71, 18, 18) + bar(32, 71, 18, 18),
  list: [20, 34, 48, 62, 76].map(y => bar(10, y, 9, 9, "#c5d6f7") + bar(23, y + 2, 27)).join(""),
  detail: bar(10, 20, 40, 34, "#2f6be0") + bar(10, 61, 40) + bar(10, 72, 40) + bar(10, 83, 26),
};
/** Covers the whole phone screen, to switch from one screen to another. */
export const cover = (fill = "#fff") => `<rect x="3.5" y="3.5" width="53" height="95" rx="8" fill="${fill}"/>`;
export const words = (x, y, value, fill = "#1e1f22", size = 14) =>
  `<text x="${x}" y="${y}" text-anchor="middle" class="mark" style="fill:${fill};font-size:${size}px">${esc(value)}</text>`;

/* ---------- time ---------- */

const ease = k => (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2);

export class Scene {
  /**
   * @param {{id:string,title:string,seconds:number,still:number,height?:number,origin?:number,beats:[number,string][]}} o
   * `still` is the moment shown when the reader prefers reduced motion.
   */
  constructor(o) {
    Object.assign(this, { height: 330, origin: 120, ...o });
    this.body = "";
    this.css = "";
    this.count = 0;
  }

  draw(...parts) {
    this.body += parts.join("");
    return this;
  }

  /** frames: [time, numbers[]] in time order. */
  animate(content, frames, format) {
    const f = [...frames];
    if (f[0][0] > 0) f.unshift([0, f[0][1]]);
    if (f.at(-1)[0] < this.seconds) f.push([this.seconds, f.at(-1)[1]]);
    for (let i = 1; i < f.length; i++)
      if (f[i][0] < f[i - 1][0]) throw new Error(`${this.id}: keyframes overlap at ${f[i][0].toFixed(2)}s`);
    const i = Math.max(1, f.findIndex(([t]) => t >= this.still));
    const [[t0, a], [t1, b]] = [f[i - 1], f[i]];
    const k = t1 === t0 ? 1 : (this.still - t0) / (t1 - t0);
    const still = a.map((v, j) => v + (b[j] - v) * k);
    const name = `${this.id}-${this.count++}`;
    const steps = f.map(([t, v]) => `${+((t / this.seconds) * 100).toFixed(3)}%{${format(v)}}`).join("");
    this.css += `@keyframes ${name}{${steps}}#${this.id} .${name}{${format(still)};animation:${name} ${this.seconds}s linear infinite}`;
    return `<g class="${name}">${content}</g>`;
  }

  /** stops: [time, opacity]; each change starts at its time. */
  fade(content, stops, over = 0.25) {
    const f = stops.flatMap(([t, v], i) => (i ? [[t, [stops[i - 1][1]]], [t + over, [v]]] : [[t, [v]]]));
    return this.animate(content, f, ([v]) => `opacity:${r2(v)}`);
  }

  /** stops: [start, position, lift, seconds]; the first one is where it begins. */
  move(content, stops) {
    const f = stops.flatMap(([t, to, lift = 0, over = 0.5], i) => {
      if (!i) return [[t, project(to)]];
      const from = stops[i - 1][1];
      return Array.from({ length: 9 }, (_, s) => {
        const k = s / 8;
        const e = ease(k);
        const p = [0, 1, 2].map(j => (from[j] ?? 0) + ((to[j] ?? 0) - (from[j] ?? 0)) * e);
        p[2] += lift * 4 * e * (1 - e);
        return [t + over * k, project(p)];
      });
    });
    return this.animate(content, f, ([x, y]) => `transform:translate(${r2(x)}px,${r2(y)}px)`);
  }

  /** Runs 0 to `reach` inside each span and snaps back at its end. */
  progress(content, spans, format) {
    const f = spans.flatMap(({ from, to, reach = 1 }) => [[from, [0]], [to - 0.01, [reach]], [to, [0]]]);
    return this.animate(content, f, ([k]) => format(k));
  }

  /** A puck that moves, changes status and appears or leaves. */
  actor(mark, { path, status, show = [[0, 1]] }) {
    const looks = status.map(([t, s], i) => (i ? this.fade(puck(mark, s), [[0, 0], [t, 1]], 0.2) : puck(mark, s)));
    return this.fade(this.move(looks.join(""), path), show);
  }

  /** Colours a whole tile while something is true of it. */
  lit(at, status, stops, { w = TILE, d = TILE, r = 38, h = TOP } = {}) {
    return this.fade(slab([at[0], at[1], at[2] ?? 0], [w, d, h], { r, faces: paint(STATUS[status][0]) }), stops);
  }

  /** Line that sweeps over the lane cells from left to right. */
  sweep(y, d, from, tick, lane = LANE) {
    const start = cellX(0, lane) - lane.step / 2;
    const steps = Array.from({ length: lane.run ?? lane.cells }, (_, i) => [from + i * tick, [start + (i + 1) * lane.step, 0, 0], 0, tick - 0.001]);
    const line = flat([0, y, TOP], 3, d, 1.5, 'fill="var(--running)"');
    return this.fade(this.move(line, [[0, [start, 0, 0]], ...steps]), [[0, 0], [from - 0.2, 1], [from + (lane.run ?? lane.cells) * tick, 0]], 0.15);
  }

  /** Call or event: a dot that runs along a link. */
  signal(from, to, times, over = 0.6) {
    return times
      .map(t => this.fade(this.move('<circle r="5.5" class="dot"/>', [[0, [...from, 1]], [t, [...to, 1], 0, over]]), [[0, 0], [t, 1], [t + over, 0]], 0.05))
      .join("");
  }

  /** Progress ring lying on a surface. */
  ring(at, spans, r = 24) {
    const c = attrs => `<circle r="${r}" fill="none" stroke-width="8" ${attrs}/>`;
    const [x, y] = project(at);
    return `<g transform="matrix(${r2(COS)} .5 ${-r2(COS)} .5 ${r2(x)} ${r2(y)})">${c('stroke="var(--track)"')}${this.progress(
      c('stroke="var(--running)" pathLength="100" stroke-dasharray="100" transform="rotate(-90)"'),
      spans,
      k => `stroke-dashoffset:${r2(100 - k * 100)}`,
    )}</g>`;
  }

  /** Story-style segments that fill as the narration moves on. */
  narration() {
    const y = this.height;
    const gap = 6;
    const w = (WIDTH - 40 - gap * (this.beats.length - 1)) / this.beats.length;
    return this.beats
      .map(([from, text], i) => {
        const to = this.beats[i + 1]?.[0] ?? this.seconds;
        const x = 20 + i * (w + gap);
        const fill = this.animate(`<rect width="${r2(w)}" height="4" rx="2" fill="var(--running)"/>`, [[from, [0]], [to, [1]]], ([k]) => `transform:scaleX(${k.toFixed(3)})`);
        const lines = wrap(text, this.id);
        const words = `<text x="20" class="say">${lines.map((l, j) => `<tspan x="20" y="${y + 44 + j * 24}">${esc(l)}</tspan>`).join("")}</text>`;
        const last = to >= this.seconds;
        const stops = i ? [[0, 0], [from, 1]] : [[0, 1]];
        return (
          `<rect x="${r2(x)}" y="${y + 10}" width="${r2(w)}" height="4" rx="2" fill="var(--track)"/><g transform="translate(${r2(x)} ${y + 10})">${fill}</g>` +
          this.fade(words, last ? stops : [...stops, [to - 0.15, 0]], 0.15)
        );
      })
      .join("");
  }

  toSVG({ theme = "auto" } = {}) {
    const id = `#${this.id}`;
    const talk = this.narration();
    const H = this.height + BAND;
    const dark = `${id}{${DARK}}`;
    const colors = theme === "dark" ? dark : `${id}{${LIGHT}}${theme === "auto" ? `@media(prefers-color-scheme:dark){${dark}}` : ""}`;
    const css = colors + RULES.replaceAll("&", id) + this.css + `@media(prefers-reduced-motion:reduce){${id} *{animation:none!important}}`;
    const platform = this.platform ? `<text x="20" y="30" class="note">${esc(this.platform)}</text>` : "";
    const story = this.beats.map(b => b[1]).join(" ");
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" id="${this.id}" viewBox="0 0 ${WIDTH} ${H}" data-beats="${[...this.beats.map(b => r2(b[0])), this.seconds].join(" ")}" role="img" aria-labelledby="${this.id}-t ${this.id}-d">` +
      `<title id="${this.id}-t">${esc(this.title)}</title><desc id="${this.id}-d">${esc(story)}</desc><style>${css}</style>` +
      `<rect width="${WIDTH}" height="${H}" rx="18" fill="var(--floor)"/>` +
      `<g transform="translate(${WIDTH / 2} ${this.origin})">${this.body}</g>${platform}${talk}</svg>\n`
    );
  }
}

const MAX = 62;
/** One line if it fits, otherwise two lines of similar length. */
function wrap(text, id) {
  if (text.length <= MAX) return [text];
  const words = text.split(" ");
  const splits = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")]);
  const best = splits.filter(l => l.every(v => v.length <= MAX)).sort((a, b) => Math.abs(a[0].length - a[1].length) - Math.abs(b[0].length - b[1].length))[0];
  if (!best) throw new Error(`${id}: narration does not fit two lines of ${MAX} characters: "${text}"`);
  return best;
}

const LIGHT =
  "--floor:#ebeff4;--top:#fbfcfd;--left:#dce1e7;--right:#c8cfd8;--edge:#a3adba;--dash:#a3adba;--rim:#fff;--shade:#24344d12;--ink:#1e1f22;--soft:#565b66;--track:#d3dae3;--slot:#dfe8fb;--waiting:#c5d6f7;--running:#2f6be0;--done:#2e8547;--dropped:#d9dde3;--failed:#cf3f3f";
const DARK =
  "--floor:#1a1b1e;--top:#454950;--left:#35383e;--right:#2a2d32;--edge:#1a1b1e;--dash:#6a6f78;--rim:#6a6f78;--shade:#0004;--ink:#e6e8ec;--soft:#c3c7ce;--track:#34383f;--slot:#394a6b;--waiting:#a9c2f2;--running:#3f78ea;--done:#34894d;--dropped:#565a62;--failed:#d95050";
const RULES =
  '& text{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;fill:var(--ink)}& .name{font-size:15.5px;font-weight:600}& .note{font-size:14.5px;fill:var(--soft)}& .mark{font-size:14.5px;font-weight:700}& .say{font-size:17.5px}' +
  "& .line{fill:none;stroke-width:1;stroke-linejoin:round}& .rim{stroke:var(--rim);opacity:.55}& .dash{fill:none;stroke:var(--dash);stroke-width:1.4;stroke-dasharray:4 5;stroke-linecap:round}& .shadow{fill:var(--shade)}& .link{fill:none;stroke:var(--running);stroke-width:4;stroke-linecap:round}& .dot{fill:#fff;stroke:var(--running);stroke-width:3}";
export { add };
