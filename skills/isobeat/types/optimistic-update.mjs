import { PAIR, Scene, TOP, bar, cover, join, onTop, phone, tile } from "../scripts/kit.mjs";

export const about = "Why does the like show before the server answers?";
export const text = {
  en: {
    title: "Show first, confirm later",
    screen: "Screen", server: "Server",
    beats: [
      "The user taps like. The heart fills at once.",
      "The request travels to the server in the background.",
      "The server accepts. Nothing changes for the user.",
      "Another like, but this time the server refuses it.",
      "The screen puts the old value back and says so.",
    ],
  },
  tr: {
    title: "Önce göster, sonra doğrula",
    screen: "Ekran", server: "Sunucu",
    beats: [
      "Kullanıcı beğenir. Kalp anında dolar.",
      "İstek arka planda sunucuya gider.",
      "Sunucu kabul eder. Kullanıcı için hiçbir şey değişmez.",
      "Bir beğeni daha, ama bu kez sunucu reddeder.",
      "Ekran eski değere döner ve bunu söyler.",
    ],
  },
};

export function scene(t, { id }) {
  const [TAP1, GO1, OK, TAP2, NO, UNDO, END] = [0.9, 2, 3.6, 6, 7.6, 8.8, 12.4];
  const s = new Scene({ id, title: t.title, seconds: END, still: 2.4, height: 296, origin: 142, beats: [0, GO1 - 0.1, OK - 0.1, TAP2 - 0.3, UNDO - 0.2].map((at, i) => [at, t.beats[i]]) });
  const { near, far } = PAIR;
  const heart = attrs => `<path d="M30 88c-9-6-13-10-13-15a6.500 6.500 0 0 1 13-3 6.500 6.500 0 0 1 13 3c0 5-4 9-13 15z" ${attrs}/>`;
  const post = fill => cover() + bar(10, 18, 40, 36, fill) + bar(10, 58, 24, 4) + heart('fill="none" stroke="#9aa3b0" stroke-width="2"');
  const full = heart('fill="#2f6be0" stroke="#2f6be0" stroke-width="2"');
  const ui =
    post("#c5d6f7") + s.fade(full, [[0, 0], [TAP1, 1]], 0.1) +
    s.fade(post("#d5dae1") + s.fade(full, [[0, 0], [TAP2, 1], [UNDO + 0.6, 0]], 0.1) + s.fade(bar(8, 22, 44, 12, "#cf3f3f") + bar(13, 26, 28, 4, "#fff"), [[0, 0], [UNDO + 0.6, 1]], 0.2), [[0, 0], [TAP2 - 0.8, 1], [END - 0.3, 0]]);
  s.draw(join(near, far).svg, tile(far, t.server));
  const from = [near[0], near[1] - 14, 46];
  s.draw(s.actor("♥", { path: [[0, from], [GO1, onTop(far, -20, 20), 20, 0.9]], status: [[0, "running"], [OK, "done"]], show: [[0, 0], [GO1, 1], [END - 0.4, 0]] }));
  s.draw(s.actor("♥", { path: [[0, from], [TAP2 + 0.5, onTop(far, 20, -20), 20, 0.9], [UNDO - 0.2, from, 20, 0.8]], status: [[0, "running"], [NO, "failed"]], show: [[0, 0], [TAP2 + 0.5, 1], [UNDO + 0.5, 0]] }));
  s.draw(tile(near, t.screen), phone([near[0], near[1] - 6, TOP], ui));
  return s;
}
