import { AROUND, Scene, TOP, bar, cover, disk, join, onTop, phone, place, recolor, screens, tile } from "../scripts/kit.mjs";

export const about = "What comes back after the system ends the app?";
export const text = {
  en: {
    title: "Process death", platform: "Android",
    saved: "Saved state", process: "Process", storage: "Storage",
    beats: [
      "The user leaves the app. Saved state (s) moves out of the process.",
      "Memory runs low, so the system ends the process. The ViewModel (v) is gone.",
      "s and the stored data (d) live outside the process. Both survive.",
      "The user returns. A new process restores s and reads d. v starts over.",
    ],
  },
  tr: {
    title: "Sürecin sonlanması", platform: "Android",
    saved: "Kayıtlı state", process: "Süreç", storage: "Depolama",
    beats: [
      "Kullanıcı uygulamadan çıkar. Kayıtlı state (s) süreçten dışarı taşınır.",
      "Bellek azalır, sistem süreci sonlandırır. ViewModel (v) gider.",
      "s ve depodaki veri (d) sürecin dışında durur. İkisi de yaşar.",
      "Kullanıcı döner. Yeni süreç s’yi geri alır, d’yi okur. v baştan başlar.",
    ],
  },
};

export function scene(t, { id }) {
  const [LEAVE, DIE, BACK, END] = [1.2, 3.8, 8.4, 13];
  const s = new Scene({ id, title: t.title, platform: t.platform, seconds: END, still: 6.6, height: 308, origin: 150, beats: [0, DIE - 0.3, 5.9, BACK - 0.3].map((at, i) => [at, t.beats[i]]) });
  const { left, hub, right } = AROUND;
  const [a, b] = [join(hub, left), join(hub, right)];
  const ui = screens.detail + s.fade(cover("#dbe5fa") + [22, 40, 58].map(y => [10, 25, 40].map(x => bar(x, y, 10, 10, "#fff")).join("")).join(""), [[0, 0], [LEAVE, 1], [BACK + 0.4, 0]]);

  s.draw(place(hub, "", 112), a.svg, b.svg);
  s.draw(s.fade(recolor(a.svg + b.svg, "track"), [[0, 0], [DIE, 1], [BACK, 0]]));
  s.draw(s.fade(tile(hub, t.process), [[0, 1], [DIE, 0], [BACK, 1]], 0.5));
  s.draw(s.actor("v", { path: [[0, onTop(hub, 22, 34)]], status: [[0, "running"], [DIE - 0.2, "dropped"]], show: [[0, 1], [DIE + 0.3, 0]] }));
  s.draw(s.actor("v", { path: [[0, onTop(hub, 22, 34)]], status: [[0, "waiting"]], show: [[0, 0], [BACK + 0.6, 1], [END - 0.3, 0]] }));
  s.draw(phone([0, -22, TOP], ui));
  s.draw(tile(right, t.storage), disk(right), s.signal(b.to, b.from, [BACK + 1.5]));
  s.draw(s.actor("d", { path: [[0, onTop(right, 34, 34)]], status: [[0, "waiting"]] }));
  s.draw(tile(left, t.saved));
  s.draw(s.actor("s", { path: [[0, onTop(hub, -22, 34)], [LEAVE + 0.3, onTop(left), 40, 0.7], [BACK + 0.7, onTop(hub, -22, 34), 40, 0.7]], status: [[0, "running"], [LEAVE + 0.9, "waiting"], [BACK + 1.3, "running"]] }));
  return s;
}
