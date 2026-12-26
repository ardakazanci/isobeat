import { Scene, TREE, branch, onTop, puck, root, small } from "../scripts/kit.mjs";

export const about = "Which parts of the UI run again?";
export const text = {
  en: {
    title: "What recomposes", platform: "Compose",
    parent: "Screen", children: ["Header", "Counter", "List"],
    beats: [
      "Each tile is a composable. Only Counter reads the state.",
      "The state changes. Only Counter runs again.",
      "Now Screen reads the state and passes it down.",
      "Screen runs again, and so does Counter: its input changed.",
      "Header and List are skipped. Their inputs are the same.",
    ],
  },
  tr: {
    title: "Ne yeniden çalışır", platform: "Compose",
    parent: "Ekran", children: ["Başlık", "Sayaç", "Liste"],
    beats: [
      "Her kutu bir composable. State’i yalnızca Sayaç okuyor.",
      "State değişir. Yalnızca Sayaç yeniden çalışır.",
      "Şimdi state’i Ekran okuyor ve aşağıya aktarıyor.",
      "Ekran yeniden çalışır. Girdisi değişen Sayaç da çalışır.",
      "Başlık ve Liste atlanır. Girdileri aynı kaldı.",
    ],
  },
};

export function scene(t, { id }) {
  const [SET1, LIFT, SET2, END] = [2.2, 4.8, 6.6, 12];
  const s = new Scene({ id, title: t.title, platform: t.platform, seconds: END, still: 8, height: 284, origin: 126, beats: [0, SET1 - 0.1, LIFT - 0.1, SET2 - 0.1, 8.9].map((at, i) => [at, t.beats[i]]) });
  const { parent, children } = TREE;
  const size = { w: 88, d: 88, r: 28 };
  s.draw(...children.map((_, i) => branch(i)));
  s.draw(root(t.parent), s.lit(parent, "running", [[0, 0], [SET2, 1], [SET2 + 1.8, 0]], size));
  s.draw(s.signal(parent, children[1], [LIFT + 0.9, SET2 + 0.4], 0.5));
  children.forEach((at, i) => s.draw(small(at, t.children[i])));
  s.draw(s.lit(children[1], "running", [[0, 0], [SET1, 1], [SET1 + 1.6, 0], [SET2 + 0.8, 1], [SET2 + 2.6, 0]], size));
  const value = puck(1, "waiting") + s.fade(puck(2, "waiting"), [[0, 0], [SET1, 1]], 0.15) + s.fade(puck(3, "waiting"), [[0, 0], [SET2, 1]], 0.15);
  s.draw(s.fade(s.move(value, [[0, onTop(children[1])], [LIFT, onTop(parent), 30, 0.8]]), [[0, 1], [END - 0.35, 0]]));
  return s;
}
