import { Scene, TREE, branch, onTop, recolor, root, small } from "../scripts/kit.mjs";

export const about = "What stops when the screen closes?";
export const text = {
  en: {
    title: "Cancel the parent, stop the children",
    parent: "Screen scope", children: ["Image", "Profile", "Feed"],
    beats: [
      "The screen starts three jobs inside its own scope.",
      "Profile finishes. The other two are still loading.",
      "The screen closes. Its scope is cancelled, and so are its jobs.",
      "Nothing keeps working for a screen nobody sees.",
    ],
  },
  tr: {
    title: "Üst iptal olunca alt işler durur",
    parent: "Ekran kapsamı", children: ["Görsel", "Profil", "Akış"],
    beats: [
      "Ekran, kendi kapsamında üç iş başlatır.",
      "Profil biter. Diğer ikisi hâlâ yükleniyor.",
      "Ekran kapanır. Kapsamı iptal olur, işleri de onunla durur.",
      "Kimsenin görmediği bir ekran için hiçbir iş çalışmaz.",
    ],
  },
};

export function scene(t, { id }) {
  const [START, DONE, CLOSE, END] = [0.8, 3.4, 5.8, 11];
  const s = new Scene({ id, title: t.title, seconds: END, still: 6.6, height: 284, origin: 126, beats: [0, DONE, CLOSE - 0.1, 8].map((at, i) => [at, t.beats[i]]) });
  const { parent, children } = TREE;
  const size = { w: 88, d: 88, r: 28 };
  const lines = children.map((_, i) => branch(i)).join("");
  s.draw(lines, s.fade(recolor(lines, "track"), [[0, 0], [CLOSE, 1], [END - 0.4, 0]]));
  s.draw(root(t.parent), s.lit(parent, "running", [[0, 0], [0.4, 1], [CLOSE + 0.1, 0]], size), s.lit(parent, "dropped", [[0, 0], [CLOSE, 1], [END - 0.4, 0]], size));
  children.forEach((at, i) => {
    const mid = i === 1;
    const end = mid ? DONE : CLOSE + 0.4;
    s.draw(small(at, t.children[i]), s.ring(onTop(at), [{ from: START, to: end, reach: mid ? 1 : i ? 0.55 : 0.75 }], 19));
    s.draw(s.lit(at, mid ? "done" : "dropped", [[0, 0], [end - 0.2, 1], [END - 0.4, 0]], size));
    s.draw(s.actor(mid ? "✓" : "×", { path: [[0, onTop(at)]], status: [[0, mid ? "done" : "dropped"]], show: [[0, 0], [end, 1], [END - 0.4, 0]] }));
  });
  s.draw(...children.map((at, i) => (i === 1 ? "" : s.signal(parent, at, [CLOSE], 0.4))));
  return s;
}
