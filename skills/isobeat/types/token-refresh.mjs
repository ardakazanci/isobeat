import { AROUND, Scene, join, link, onTop, slot, tile } from "../scripts/kit.mjs";

export const about = "What if three requests find the token expired?";
export const text = {
  en: {
    title: "One refresh for everyone",
    app: "Requests", auth: "Token", server: "Server",
    beats: [
      "Three requests leave with an expired token (t). All are refused.",
      "They wait in line. Only one refresh is sent, not three.",
      "The new token arrives.",
      "All three try again with it, and all succeed.",
    ],
  },
  tr: {
    title: "Herkes için tek yenileme",
    app: "İstekler", auth: "Token", server: "Sunucu",
    beats: [
      "Üç istek, süresi dolmuş token (t) ile çıkar. Hepsi reddedilir.",
      "Sırada beklerler. Üç değil, tek bir yenileme gönderilir.",
      "Yeni token gelir.",
      "Üçü de yeni token ile yeniden dener ve başarılı olur.",
    ],
  },
};

export function scene(t, { id }) {
  const [REFUSE, REFRESH, FRESH, RETRY, END] = [2, 4.4, 5.9, 7.8, 12];
  const s = new Scene({ id, title: t.title, seconds: END, still: 5, height: 284, origin: 122, beats: [0, 3.6, FRESH + 0.4, RETRY - 0.2].map((at, i) => [at, t.beats[i]]) });
  const { left, hub, right } = AROUND;
  const row = (at, i) => onTop(at, 33 - i * 33, 33 - i * 33);
  s.draw(link(left, right), join(hub, left).svg, join(hub, right).svg);
  s.draw(tile(hub, t.auth), slot(onTop(hub), true), tile(right, t.server), tile(left, t.app));
  s.draw(...[2, 1, 0].map(i => slot(row(left, i))));
  s.draw(s.signal(join(hub, left).from, join(hub, left).to, [FRESH + 1.1], 0.5));
  s.draw(s.actor("t", { path: [[0, onTop(hub)], [REFRESH, onTop(right, -30, -20), 30, 0.7], [FRESH, onTop(hub), 30, 0.7]], status: [[0, "dropped"], [REFRESH - 0.2, "running"], [FRESH, "done"]], show: [[0, 1], [END - 0.35, 0]] }));
  for (const i of [2, 1, 0]) {
    const go = 0.6 + i * 0.25;
    const back = 2.5 + i * 0.25;
    const again = RETRY + i * 0.35;
    const low = [-10, -28, -50][i]; // pass in front of the token tile, not over its name
    s.draw(s.actor(i + 1, {
      path: [[0, row(left, i)], [go, row(right, i), low, 0.9], [back, row(left, i), low, 0.8], [again, row(right, i), low, 0.9]],
      status: [[0, "waiting"], [go, "running"], [REFUSE + i * 0.1, "failed"], [back + 0.8, "waiting"], [again, "running"], [again + 1, "done"]],
      show: [[0, 1], [END - 0.35, 0]],
    }));
  }
  return s;
}
