import { PAIR, Scene, TOP, bar, join, onTop, phone, tile } from "../scripts/kit.mjs";

export const about = "When is the next page loaded?";
export const text = {
  en: {
    title: "Loading a list in pages",
    list: "List", server: "Server",
    beats: [
      "The list is long. Only page 1 is loaded at first.",
      "As the user nears the end, page 2 is requested early.",
      "Page 2 joins the list before the user runs out of rows.",
      "Page 3 is loaded the same way. Nobody waits for the whole list.",
    ],
  },
  tr: {
    title: "Listeyi sayfa sayfa yüklemek",
    list: "Liste", server: "Sunucu",
    beats: [
      "Liste uzun. İlk başta yalnızca 1. sayfa yüklenir.",
      "Kullanıcı sona yaklaşırken 2. sayfa erkenden istenir.",
      "2. sayfa, satırlar bitmeden listeye eklenir.",
      "3. sayfa da aynı şekilde gelir. Kimse bütün listeyi beklemez.",
    ],
  },
};

export function scene(t, { id }) {
  const END = 12;
  const LOAD = [0.5, 3.1, 7.3];
  const s = new Scene({ id, title: t.title, seconds: END, still: 3.6, height: 296, origin: 142, beats: [0, 2.8, 4.6, 7].map((at, i) => [at, t.beats[i]]) });
  const { near, far } = PAIR;
  const PAGE = 91;
  const rows = (page, icon, line) => Array.from({ length: 7 }, (_, i) => bar(6, page * PAGE + i * 13 + 2, 9, 9, icon) + bar(20, page * PAGE + i * 13 + 4, 38, 5, line)).join("");
  const content = LOAD.map((at, i) => rows(i, "#eceff3", "#eceff3") + s.fade(rows(i, "#a9c2f2", "#cbd2db"), [[0, 0], [at + 0.7, 1], [END - 0.35, 0]])).join("");
  const scroll = s.animate(content, [[2.9, [0]], [5.6, [-84]], [7.1, [-84]], [9.8, [-172]], [END - 0.05, [-172]], [END, [0]]], ([y]) => `transform:translateY(${y.toFixed(1)}px)`);
  const ui = `<svg x="4" y="17" width="64" height="92" overflow="hidden">${scroll}</svg>`;
  const road = join(near, far);
  s.draw(road.svg, tile(far, t.server), s.signal(road.from, road.to, LOAD.map(at => at - 0.4), 0.4));
  LOAD.forEach((at, i) => {
    const home = onTop(far, -36 + i * 36, 36 - i * 36);
    s.draw(s.actor(i + 1, { path: [[0, home]], status: [[0, "waiting"]] }));
    s.draw(s.actor(i + 1, { path: [[0, home], [at, onTop(near, 0, -14, 44), 20, 0.7]], status: [[0, "running"]], show: [[0, 0], [at, 1], [at + 0.6, 0]] }));
  });
  s.draw(tile(near, t.list), phone([near[0], near[1] - 6, TOP], ui, 72, 122));
  return s;
}
