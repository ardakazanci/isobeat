import { AROUND, Scene, TOP, bar, cover, join, onTop, phone, screens, tile } from "../scripts/kit.mjs";

export const about = "When should the app ask for a permission?";
export const text = {
  en: {
    title: "Asking for a permission",
    app: "Your app", system: "System", yes: "Allowed", no: "Denied",
    beats: [
      "Ask when the user needs it, like tapping the camera button.",
      "The system asks. If the user allows it, the feature opens.",
      "If the user says no, explain why and offer another way.",
      "In time the system stops asking. Then only Settings can change it.",
    ],
  },
  tr: {
    title: "İzin istemek",
    app: "Uygulaman", system: "Sistem", yes: "İzin verildi", no: "Reddedildi",
    beats: [
      "İzni gerektiği anda iste. Örneğin kamera düğmesine basılınca.",
      "Soruyu sistem sorar. Kullanıcı izin verirse özellik açılır.",
      "Hayır derse nedenini anlat ve başka bir yol sun.",
      "Bir süre sonra sistem artık sormaz. Geriye yalnızca Ayarlar kalır.",
    ],
  },
};

export function scene(t, { id }) {
  const [ASK1, YES, ASK2, NO, ASK3, END] = [1, 3, 5.4, 6.8, 9.4, 12.6];
  const s = new Scene({ id, title: t.title, seconds: END, still: 8, height: 344, origin: 184, beats: [0, 2.2, 5.2, 9.1].map((at, i) => [at, t.beats[i]]) });
  const { left, hub, right, up } = AROUND;
  const dialog = '<rect x="3.5" y="3.5" width="53" height="95" rx="8" fill="#1e1f22" opacity=".35"/>' + bar(9, 36, 42, 36, "#fff") + bar(15, 43, 30, 4) + bar(15, 51, 20, 4) + bar(15, 60, 13, 7, "#d5dae1") + bar(32, 60, 13, 7, "#2f6be0");
  const camera = cover("#2f3236") + bar(9, 18, 42, 54, "#8fa6cc") + '<circle cx="30" cy="83" r="6" fill="#fff"/>';
  const reason = cover() + bar(12, 24, 36, 20, "#e6e9ee") + bar(12, 51, 36) + bar(12, 61, 28) + bar(12, 75, 36, 14, "#2f6be0");
  const button = bar(12, 73, 36, 16, "#2f6be0");
  const ui =
    screens.home + cover() + bar(12, 22, 36, 42, "#e6e9ee") + button +
    s.fade(dialog, [[0, 0], [ASK1 + 0.7, 1], [YES, 0], [ASK2 + 0.7, 1], [NO, 0]], 0.2) +
    s.fade(camera, [[0, 0], [YES + 0.6, 1], [ASK2 - 0.6, 0]], 0.25) +
    s.fade(reason, [[0, 0], [NO + 0.6, 1], [END - 0.4, 0]], 0.25);
  s.draw(join(hub, left).svg, join(hub, right).svg, join(hub, up).svg);
  s.draw(tile(up, t.yes), tile(hub, t.system), tile(right, t.no), tile(left, t.app));
  const start = [0, left[1], 50];
  const ask = (from, answer, to, mark, status) => {
    s.draw(s.actor("?", { path: [[0, start], [from, onTop(hub), 20, 0.7]], status: [[0, "running"]], show: [[0, 0], [from, 1], [answer, 0]] }));
    s.draw(s.actor(mark, { path: [[0, onTop(hub)], [answer, onTop(to), 30, 0.7]], status: [[0, status]], show: [[0, 0], [answer, 1], [END - 0.4, 0]] }));
  };
  ask(ASK1, YES, up, "✓", "done");
  ask(ASK2, NO, right, "×", "failed");
  s.draw(s.actor("?", { path: [[0, start], [ASK3, onTop(hub, 0, 40), 20, 0.6], [ASK3 + 0.7, [0, 92, 1], 8, 0.4]], status: [[0, "running"], [ASK3 + 0.6, "dropped"]], show: [[0, 0], [ASK3, 1], [END - 0.4, 0]] }));
  s.draw(phone([0, left[1] - 6, TOP], ui));
  return s;
}
