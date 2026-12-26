import { PAIR, Scene, TOP, bar, label, link, onTop, phone, puck, tile, words } from "../scripts/kit.mjs";

export const about = "How does a tap become a new screen?";
export const text = {
  en: {
    title: "One-way data flow",
    screen: "Screen", owner: "ViewModel", event: "event", state: "state",
    beats: [
      "The ViewModel owns the state. The screen only shows it.",
      "A tap sends an event up. The screen changes nothing itself.",
      "The ViewModel makes a new state: 2.",
      "The state flows down and the screen draws it.",
      "Every tap makes the same round trip.",
    ],
  },
  tr: {
    title: "Tek yönlü veri akışı",
    screen: "Ekran", owner: "ViewModel", event: "olay", state: "state",
    beats: [
      "State’in sahibi ViewModel’dir. Ekran onu yalnızca gösterir.",
      "Basış yukarıya bir olay gönderir. Ekran kendi başına değişmez.",
      "ViewModel yeni bir state üretir: 2.",
      "State aşağı akar ve ekran onu çizer.",
      "Her basış aynı turu atar.",
    ],
  },
};

export function scene(t, { id }) {
  const END = 11.6;
  const rounds = [{ tap: 1.8, make: 3.2, send: 4.8 }, { tap: 7, make: 8, send: 8.5 }];
  const s = new Scene({ id, title: t.title, seconds: END, still: 5.2, height: 296, origin: 142, beats: [0, 1.7, 3.1, 4.7, 6.9].map((at, i) => [at, t.beats[i]]) });
  const { near, far } = PAIR;
  const up = [[-24, 62], [-24, -62]];
  const down = [[24, -62], [24, 62]];
  const count = [1, 2, 3].map((n, i) => {
    const on = i ? [[0, 0], [rounds[i - 1].send + 0.7, 1]] : [[0, 1]];
    return s.fade(words(30, 48, n, "#1e1f22", 24), [...on, [i < 2 ? rounds[i].send + 0.7 : END - 0.3, 0]], 0.15);
  });
  const press = rounds.reduce((f, r) => [...f, [r.tap - 0.15, 1], [r.tap + 0.15, 0]], [[0, 0]]);
  const ui = count.join("") + bar(12, 70, 36, 18, "#2f6be0") + s.fade(bar(12, 70, 36, 18, "#173a8a"), press, 0.05);

  s.draw(link(...up), link(...down), label([-24, -36], t.event, { dx: -14, dy: -10, anchor: "end", cls: "note" }), label([24, 0], t.state, { dx: 14, dy: 18, anchor: "start", cls: "note" }));
  s.draw(tile(far, t.owner), s.signal(...up, rounds.map(r => r.tap + 0.2), 0.8));
  s.draw(s.fade(s.move(puck(1, "waiting"), [[0, onTop(far)]]), [[0, 1], [rounds[0].make, 0], [END - 0.3, 1]]));
  rounds.forEach((r, i) => {
    const show = [[0, 0], [r.make, 1], [i ? END - 0.3 : rounds[1].make, 0]];
    s.draw(s.actor(i + 2, { path: [[0, onTop(far)]], status: [[0, "running"], [r.send + 0.8, "waiting"]], show }));
    s.draw(s.actor(i + 2, { path: [[0, onTop(far, 24, 10)], [r.send, onTop(near, 30, -26), 0, 0.8]], status: [[0, "running"]], show: [[0, 0], [r.send, 1], [r.send + 0.7, 0]] }));
  });
  s.draw(tile(near, t.screen), phone([near[0], near[1] - 6, TOP], ui));
  return s;
}
