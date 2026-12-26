import { LANE, Scene, TOP, cell, cellX, label, lane, laneName, mark } from "../scripts/kit.mjs";

export const about = "Does the work finish when the user leaves?";
export const text = {
  en: {
    title: "Work that outlives the app",
    app: "Inside the app", system: "System scheduler", closed: "app closed",
    beats: [
      "Both lanes upload the same file in eight steps.",
      "The user closes the app. Work inside the app stops halfway.",
      "Scheduled work belongs to the system, so it can carry on.",
      "Must it finish? Schedule it. Only for this screen? Keep it in the app.",
    ],
  },
  tr: {
    title: "Uygulamadan uzun yaşayan iş",
    app: "Uygulama içinde", system: "Sistem zamanlayıcısı", closed: "uygulama kapandı",
    beats: [
      "İki şerit de aynı dosyayı sekiz adımda yüklüyor.",
      "Kullanıcı uygulamayı kapatır. İçerideki iş yarıda kalır.",
      "Zamanlanmış iş sisteme aittir, bu yüzden devam edebilir.",
      "Mutlaka bitmeli mi? Zamanla. Yalnızca bu ekran için mi? Uygulamada tut.",
    ],
  },
};

export function scene(t, { id }) {
  const [FROM, TICK, CUT, END] = [0.6, 0.8, 4, 11.6];
  const close = FROM + CUT * TICK;
  const s = new Scene({ id, title: t.title, seconds: END, still: 6.4, height: 334, origin: 164, beats: [0, close - 0.1, close + 1.7, FROM + 8 * TICK + 0.7].map((at, i) => [at, t.beats[i]]) });
  const [A, B, D] = [-46, 46, 62];
  const x = cellX(CUT) - LANE.step / 2;
  s.draw(lane(A, D), lane(B, D), laneName.back(A, D, t.app), laneName.front(B, D, t.system));
  for (let i = 0; i < LANE.cells; i++) {
    const on = [[0, 0], [FROM + (i + 1) * TICK - 0.1, 1], [END - 0.4, 0]];
    s.draw(cell(i, A, "var(--track)"), cell(i, B, "var(--track)"));
    s.draw(i < CUT ? s.fade(cell(i, A, "var(--done)"), on, 0.12) : s.fade(cell(i, A, "var(--dropped)") + label([cellX(i), A, TOP], "×", { dy: 5, cls: "mark", fill: "var(--soft)" }), [[0, 0], [close + 0.1, 1], [END - 0.4, 0]]));
    s.draw(s.fade(cell(i, B, "var(--done)"), on, 0.12));
  }
  s.draw(s.fade(mark([x, A - 44, TOP], [x, B + 40, TOP]) + label([x, A - 44, TOP], t.closed, { dx: 6, dy: -4, anchor: "start", cls: "note" }), [[0, 0], [close - 0.1, 1], [END - 0.4, 0]]));
  s.draw(s.sweep(A, D - 6, FROM, TICK, { ...LANE, run: CUT }), s.sweep(B, D - 6, FROM, TICK));
  return s;
}
