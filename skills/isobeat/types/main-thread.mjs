import { LANE, Scene, TOP, block, cell, label, lane, laneName } from "../scripts/kit.mjs";

export const about = "What is blocking the UI?";
export const text = {
  en: {
    title: "Work on the main thread",
    main: "Main thread", back: "Background", job: "JSON",
    beats: [
      "Each square is a frame. JSON parsing sits on the main thread.",
      "While it runs, no frame can be drawn. The app freezes.",
      "Move the job to a background thread.",
      "The job takes just as long, but every frame is on time.",
    ],
  },
  tr: {
    title: "Ana iş parçacığındaki iş",
    main: "Ana iş parçacığı", back: "Arka plan", job: "JSON",
    beats: [
      "Her kutucuk bir kare. JSON işleme ana iş parçacığında.",
      "İş sürerken hiçbir kare çizilemez. Uygulama donar.",
      "İşi arka plandaki bir iş parçacığına taşı.",
      "İş aynı süreyi alır ama her kare zamanında çizilir.",
    ],
  },
};

export function scene(t, { id }) {
  const [RUN1, MOVE, RUN2, END] = [0.8, 5.2, 6.8, 12.4];
  const TICK = 0.45;
  const s = new Scene({ id, title: t.title, seconds: END, still: 9, height: 338, origin: 178, beats: [0, RUN1 + 2 * TICK, MOVE - 0.2, RUN2 - 0.2].map((at, i) => [at, t.beats[i]]) });
  const [A, B] = [-52, 58];
  s.draw(lane(A), lane(B, 60), laneName.back(A, 84, t.main), laneName.front(B, 60, t.back));
  for (let i = 0; i < LANE.cells; i++) {
    const late = i >= 2 && i < 6;
    s.draw(
      cell(i, A + 22, "var(--track)"),
      s.fade(cell(i, A + 22, `var(--${late ? "failed" : "done"})`), [[0, 0], [RUN1 + (i + 1) * TICK, 1], [MOVE + 0.4, 0]], 0.12),
      s.fade(cell(i, A + 22, "var(--done)"), [[0, 0], [RUN2 + (i + 1) * TICK, 1], [END - 0.4, 0]], 0.12),
    );
  }
  s.draw(s.sweep(A, 78, RUN1, TICK), s.sweep(A, 78, RUN2, TICK));

  const size = [LANE.step * 4 - 6, 30, 18];
  const job = (status, ink) => block([0, 0, 0], size, status) + label([0, 0, 18], t.job, { dy: 5, cls: "mark", fill: ink });
  const looks =
    job("waiting", "#1e1f22") +
    s.fade(job("running", "#fff"), [[0, 0], [RUN1 + 2 * TICK, 1], [RUN1 + 6 * TICK, 0], [RUN2 + 2 * TICK, 1]], 0.15) +
    s.fade(job("done", "#fff"), [[0, 0], [RUN2 + 6 * TICK, 1]], 0.15);
  s.draw(s.fade(s.move(looks, [[0, [0, A - 20, TOP]], [MOVE, [0, B, TOP], 40, 0.9]]), [[0, 1], [END - 0.35, 0]]));
  return s;
}
