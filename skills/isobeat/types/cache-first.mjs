import { Scene, TOP, PITCH as P, bar, cloud, disk, link, phone, tile } from "../scripts/kit.mjs";

export const about = "Where is the data read from?";
export const text = {
  en: {
    title: "Cache first",
    screen: "Screen", hub: "Repository", cache: "Database", net: "Network",
    beats: [
      "The screen asks. The database answers at once with old data.",
      "Meanwhile the repository asks the network.",
      "The new data goes into the database, not straight to the screen.",
      "The database sends the update. The screen reads one source.",
    ],
  },
  tr: {
    title: "Önce yerel veri",
    screen: "Ekran", hub: "Repository", cache: "Veritabanı", net: "Ağ",
    beats: [
      "Ekran veri ister. Veritabanı eldeki eski veriyi hemen verir.",
      "Bu sırada repository ağdan yeni veriyi ister.",
      "Yeni veri doğrudan ekrana gitmez, veritabanına yazılır.",
      "Güncellemeyi veritabanı gönderir. Ekran tek kaynaktan okur.",
    ],
  },
};

export function scene(t, { id }) {
  const END = 12.5;
  const s = new Scene({ id, title: t.title, seconds: END, still: 10.6, height: 344, origin: 184, beats: [0, 3.4, 6.2, 8.4].map((at, i) => [at, t.beats[i]]) });
  const at = { screen: [0, P], hub: [0, 0], cache: [P, 0], net: [0, -P] };
  const top = ([x, y], dx = 0, dy = 0) => [x + dx, y + dy, TOP];
  const [V1, V2] = [2.2, 10];
  const rows = fill => bar(11, 22, 38, 22, fill) + bar(11, 51, 38) + bar(11, 62, 38) + bar(11, 73, 24);
  const ui = rows("#e6e9ee") + s.fade(rows("#c5d6f7"), [[0, 0], [V1, 1]]) + s.fade(rows("#2f6be0"), [[0, 0], [V2, 1]]);


  s.draw(link([0, P - 60], [0, 60]), link([60, 0], [P - 60, 0]), link([0, -60], [0, 60 - P]));
  s.draw(tile(at.net, t.net), cloud(at.net));
  s.draw(s.signal([0, -60], [0, 60 - P], [3.6]));
  s.draw(tile(at.hub, t.hub));
  s.draw(s.signal([0, P - 60], [0, 60], [0.3]), s.signal([60, 0], [P - 60, 0], [0.8]));
  s.draw(tile(at.cache, t.cache), disk(at.cache), tile(at.screen, t.screen));

  const inDisk = top(at.cache, 34, 34);
  s.draw(s.actor("v1", { path: [[0, inDisk]], status: [[0, "waiting"]], show: [[0, 1], [7.4, 0], [END - 0.3, 1]] }));
  s.draw(s.actor("v2", { path: [[0, top(at.net, 30, 30)], [4.6, top(at.hub), 24, 0.9], [6.6, inDisk, 24, 0.9]], status: [[0, "running"]], show: [[0, 0], [4.4, 1], [END - 0.4, 0]] }));
  const trip = (mark, status, from) => s.actor(mark, { path: [[0, inDisk], [from, top(at.hub), 24, 0.55], [from + 0.55, [0, P + 6, 60], 10, 0.55]], status: [[0, status]], show: [[0, 0], [from, 1], [from + 1, 0]] });
  s.draw(trip("v1", "waiting", V1 - 1), trip("v2", "running", V2 - 1));
  s.draw(phone([0, P - 6, TOP], ui));
  return s;
}
