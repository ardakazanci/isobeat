import { Scene, TOP, PITCH as P, bar, link, phone, place, tile } from "../scripts/kit.mjs";

export const about = "What survives when the screen is recreated?";
export const text = {
  en: {
    title: "What survives a rotation", platform: "Android",
    saved: "Saved state", screen: "Activity", owner: "ViewModel",
    beats: [
      "Three values: remember (r), rememberSaveable (s) and ViewModel (v).",
      "The screen rotates. s is saved, then the Activity is destroyed.",
      "r is gone with it. v never moved.",
      "The new Activity gets s back and reads v again. r starts over.",
    ],
  },
  tr: {
    title: "Ekran dönünce ne yaşar", platform: "Android",
    saved: "Kayıtlı state", screen: "Activity", owner: "ViewModel",
    beats: [
      "Üç değer var: remember (r), rememberSaveable (s) ve ViewModel (v).",
      "Ekran döner. s kaydedilir, ardından Activity yok edilir.",
      "r onunla birlikte gider. v hiç yerinden oynamadı.",
      "Yeni Activity s’yi geri alır, v’yi yeniden okur. r baştan başlar.",
    ],
  },
};

export function scene(t, { id }) {
  const [SAVE, DIE, NEW, END] = [3, 3.9, 7.6, 12];
  const s = new Scene({ id, title: t.title, platform: t.platform, seconds: END, still: 5.8, height: 308, origin: 150, beats: [0, 2.8, 5, NEW - 0.2].map((at, i) => [at, t.beats[i]]) });
  const ui = (w, h) => bar(10, 20, w - 20, 5) + bar(10, 31, w - 32, 5) + bar(10, h - 36, w - 20, 18, "#c5d6f7");
  const activity = (w, h) => tile([0, 0], t.screen) + phone([0, -22, TOP], ui(w, h), w, h);
  const spot = { r: [-20, 34, TOP], s: [20, 34, TOP], saved: [0, P, TOP], v: [P, 0, TOP] };

  s.draw(link([0, P - 60], [0, 60]), link([60, 0], [P - 60, 0]), place([0, 0], "", 112));
  // The link to the screen is dead while there is no screen.
  s.draw(s.fade(`<g style="--running:var(--track)">${link([0, P - 60], [0, 60])}${link([60, 0], [P - 60, 0])}</g>`, [[0, 0], [DIE, 1], [NEW, 0]]));
  s.draw(s.signal([P - 60, 0], [60, 0], [0.8, 1.9, NEW + 0.7, NEW + 2]));
  s.draw(s.fade(s.move(activity(60, 102), [[0, [0, 0, 0]], [DIE, [0, 0, -18], 0, 0.6]]), [[0, 1], [DIE, 0]], 0.6));
  s.draw(s.fade(s.move(activity(96, 68), [[0, [0, 0, 46]], [NEW - 0.3, [0, 0, 0], 0, 0.6]]), [[0, 0], [NEW - 0.3, 1], [END - 0.4, 0]], 0.4));
  s.draw(s.actor("r", { path: [[0, spot.r], [DIE, [-20, 34, -4], 0, 0.6]], status: [[0, "running"], [DIE - 0.1, "dropped"]], show: [[0, 1], [DIE + 0.4, 0]] }));
  s.draw(s.actor("r", { path: [[0, spot.r]], status: [[0, "waiting"]], show: [[0, 0], [NEW + 0.5, 1], [END - 0.4, 0]] }));
  s.draw(tile([P, 0], t.owner), s.actor("v", { path: [[0, spot.v]], status: [[0, "running"]] }));
  s.draw(tile([0, P], t.saved));
  s.draw(s.actor("s", { path: [[0, spot.s], [SAVE, spot.saved, 40, 0.7], [NEW + 0.4, spot.s, 40, 0.7]], status: [[0, "running"], [SAVE + 0.6, "waiting"], [NEW + 1, "running"]], show: [[0, 1], [END - 0.3, 1]] }));
  return s;
}
