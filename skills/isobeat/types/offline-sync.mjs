import { AROUND, Scene, TOP, bar, cloud, join, onTop, phone, recolor, slot, tile } from "../scripts/kit.mjs";

export const about = "What happens to changes made offline?";
export const text = {
  en: {
    title: "Changes made offline",
    screen: "Screen", queue: "Local queue", server: "Server",
    beats: [
      "No connection. Each change is saved on the phone and shown at once.",
      "The changes wait in the order they were made.",
      "The connection is back. They are sent one by one.",
      "The server has them all. A failed one would stay in line and retry.",
    ],
  },
  tr: {
    title: "Çevrimdışı yapılan değişiklikler",
    screen: "Ekran", queue: "Yerel kuyruk", server: "Sunucu",
    beats: [
      "Bağlantı yok. Her değişiklik telefona kaydedilir ve hemen görünür.",
      "Değişiklikler yapıldıkları sırayla bekler.",
      "Bağlantı geri geldi. Birer birer gönderilirler.",
      "Hepsi sunucuda. Biri başarısız olsaydı sırada kalır, yeniden denenirdi.",
    ],
  },
};

export function scene(t, { id }) {
  const ADD = [0.6, 1.5, 2.4];
  const SEND = [6, 7.1, 8.2];
  const [ONLINE, END] = [5.4, 12];
  const s = new Scene({ id, title: t.title, seconds: END, still: 4.4, height: 284, origin: 122, beats: [0, 3.4, ONLINE - 0.1, 9.1].map((at, i) => [at, t.beats[i]]) });
  const { left, hub, right } = AROUND;
  const line = i => onTop(hub, 37 - i * 37, 0);
  const rows = ADD.map((at, i) => {
    const y = 22 + i * 20;
    return s.fade(bar(9, y, 42, 15, "#eef1f5") + bar(14, y + 5, 20, 5, "#b9c1cc") + `<circle cx="44" cy="${y + 7.5}" r="3.5" fill="#c5d6f7"/>` + s.fade(`<circle cx="44" cy="${y + 7.5}" r="3.5" fill="#2e8547"/>`, [[0, 0], [SEND[i] + 0.7, 1]]), [[0, 0], [at, 1], [END - 0.4, 0]]);
  });
  const wire = join(hub, right);
  s.draw(join(left, hub).svg, wire.svg, s.fade(recolor(wire.svg, "track"), [[0, 1], [ONLINE, 0], [END - 0.3, 1]]));
  s.draw(tile(hub, t.queue), slot(line(0), true), slot(line(1)), slot(line(2)));
  s.draw(tile(right, t.server), cloud([right[0] - 14, right[1] - 14]), tile(left, t.screen), phone([0, left[1] - 6, TOP], rows.join("")));
  ADD.forEach((at, i) => {
    const path = [[0, [0, left[1], 50]], [at, line(i), 40]];
    for (let k = 0; k < i; k++) path.push([SEND[k] + 0.3, line(i - k - 1), 0, 0.4]);
    path.push([SEND[i], onTop(right, -30 + i * 32, 34), 36, 0.7]);
    s.draw(s.actor(i + 1, { path, status: [[0, "waiting"], [SEND[i] - 0.2, "running"], [SEND[i] + 0.7, "done"]], show: [[0, 0], [at, 1], [END - 0.4, 0]] }));
  });
  return s;
}
