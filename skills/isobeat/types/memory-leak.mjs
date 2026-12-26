import { PAIR, Scene, TOP, join, onTop, recolor, sheet, tile } from "../scripts/kit.mjs";

export const about = "Why is a closed screen still in memory?";
export const text = {
  en: {
    title: "A leaked screen",
    memory: "Memory", holder: "Long-lived object",
    beats: [
      "A long-lived object holds a reference to the open screen.",
      "The screen closes, but the reference keeps it in memory.",
      "Open and close it again: every visit leaves a copy behind.",
      "Drop the reference on close. Now the memory can be freed.",
    ],
  },
  tr: {
    title: "Sızan ekran",
    memory: "Bellek", holder: "Uzun ömürlü nesne",
    beats: [
      "Uzun ömürlü bir nesne, açık ekrana referans tutuyor.",
      "Ekran kapanır ama referans onu bellekte tutar.",
      "Yeniden aç ve kapat: her ziyaret geride bir kopya bırakır.",
      "Kapanırken referansı bırak. Artık bellek boşaltılabilir.",
    ],
  },
};

export function scene(t, { id }) {
  const visits = [{ open: 0.4, close: 2.4 }, { open: 4.4, close: 5.4 }, { open: 6.2, close: 7.2 }];
  const [FREE, END] = [8.8, 12];
  const s = new Scene({ id, title: t.title, seconds: END, still: 7.8, height: 296, origin: 142, beats: [0, 2.3, 4.2, FREE - 0.2].map((at, i) => [at, t.beats[i]]) });
  const { near, far } = PAIR;
  const hold = join(far, near);
  s.draw(recolor(hold.svg, "track"));
  s.draw(s.fade(hold.svg, [[0, 0], [visits[0].open + 0.3, 1], [visits[0].close, 0]]));
  s.draw(s.fade(recolor(hold.svg, "failed"), [[0, 0], [visits[0].close, 1], [FREE, 0]]));
  s.draw(tile(far, t.holder), s.actor("∞", { path: [[0, onTop(far)]], status: [[0, "running"]] }));
  s.draw(tile(near, t.memory));
  visits.forEach((v, i) => {
    const at = onTop(near, 0, 0, i * 30);
    const gone = FREE + 0.4 + (2 - i) * 0.3;
    const look = sheet("running") + s.fade(sheet("failed"), [[0, 0], [v.close, 1]]) + s.fade(sheet("dropped"), [[0, 0], [FREE, 1]]);
    s.draw(s.fade(s.move(look, [[0, [at[0], at[1], at[2] + 36]], [v.open, at]]), [[0, 0], [v.open, 1], [gone, 0]], 0.3));
  });
  return s;
}
