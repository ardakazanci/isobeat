import { Scene, TOP, block, flat, label, lane, laneName, mark } from "../scripts/kit.mjs";

export const about = "Why does scrolling stutter?";
export const text = {
  en: {
    title: "The budget of one frame",
    main: "Main thread", screen: "Screen", limit: "16 ms", marks: ["C", "L", "D"],
    beats: [
      "At 60 Hz a frame has 16 ms to compose (C), lay out (L) and draw (D).",
      "Frame 1 fits, so it reaches the screen on time.",
      "Frame 2 composes too much and misses its deadline.",
      "The screen repeats frame 1. The eye sees a stutter.",
    ],
  },
  tr: {
    title: "Bir karenin bütçesi",
    main: "Ana iş parçacığı", screen: "Ekran", limit: "16 ms", marks: ["C", "L", "D"],
    beats: [
      "60 Hz’de compose (C), yerleşim (L) ve çizim (D) için 16 ms vardır.",
      "1. kare sığar, bu yüzden ekrana zamanında ulaşır.",
      "2. karede compose uzun sürer ve son anı kaçırır.",
      "Ekran 1. kareyi tekrar gösterir. Göz bunu takılma olarak görür.",
    ],
  },
};

export function scene(t, { id }) {
  const [FROM, TICK, STEP, END] = [1, 2.4, 108, 12.4];
  const at = px => FROM + (px / STEP) * TICK;
  const s = new Scene({ id, title: t.title, seconds: END, still: 9, height: 342, origin: 174, beats: [0, at(STEP), at(STEP) + 1.5, at(2 * STEP) + 0.6].map((v, i) => [v, t.beats[i]]) });
  const [A, B, D] = [-46, 46, 62];
  const x = px => px - 1.5 * STEP;
  s.draw(lane(A, D), lane(B, D), laneName.back(A, D + 16, t.main), laneName.front(B, D, t.screen));

  for (const i of [1, 2]) s.draw(mark([x(i * STEP), A - 44, TOP], [x(i * STEP), B + 40, TOP]), label([x(i * STEP), A - 44, TOP], t.limit, { dx: 6, dy: -4, anchor: "start", cls: "note" }));

  // What the user sees during each interval: the last finished frame.
  [[0, "done"], [1, "done"], [1, "failed"]].forEach(([frame, status], i) => {
    const box = fill => flat([x((i + 0.5) * STEP), B, TOP], 90, 38, 11, `fill="${fill}"`);
    s.draw(box("var(--track)"), s.fade(box(`var(--${status})`) + label([x((i + 0.5) * STEP), B, TOP], frame, { dy: 5, cls: "mark", fill: "#fff" }), [[0, 0], [at(i * STEP), 1], [END - 0.4, 0]], 0.15));
  });
  const work = [[6, 28, 0], [38, 28, 1], [70, 28, 2], [112, 94, 0], [220, 28, 1], [252, 28, 2]];
  for (const [start, length, kind] of work) {
    const late = start >= 2 * STEP;
    const box = status => block([x(start + length / 2), A, TOP], [length, 36, 16], status, 8) + label([x(start + length / 2), A, TOP + 16], t.marks[kind], { dy: 5, cls: "mark", fill: "#fff" });
    s.draw(s.fade(box("running") + s.fade(box(late ? "failed" : "done"), [[0, 0], [at(start + length), 1]], 0.15), [[0, 0], [at(start), 1], [END - 0.4, 0]], 0.15));
  }
  s.draw(s.sweep(A, D - 6, FROM, TICK, { cells: 3, step: STEP }), s.sweep(B, D - 6, FROM, TICK, { cells: 3, step: STEP }));
  return s;
}
