import { AROUND, Scene, TOP, bar, cloud, cover, join, link, onTop, phone, tile, words } from "../scripts/kit.mjs";

export const about = "How does a notification reach the phone?";
export const text = {
  en: {
    title: "The road of a push notification",
    phone: "Phone", service: "Push service", server: "Your server",
    beats: [
      "The push service gives the app a token (t), its address.",
      "The app hands the token to your server.",
      "Your server sends a message (m) and the token to the push service.",
      "The service finds the phone. The system shows the notification.",
    ],
  },
  tr: {
    title: "Bir bildirimin yolu",
    phone: "Telefon", service: "Bildirim servisi", server: "Sunucun",
    beats: [
      "Bildirim servisi uygulamaya bir token (t) verir. Bu onun adresidir.",
      "Uygulama token’ı sunucuna iletir.",
      "Sunucun mesajı (m) ve token’ı bildirim servisine gönderir.",
      "Servis telefonu bulur. Bildirimi sistem gösterir.",
    ],
  },
};

export function scene(t, { id }) {
  const END = 12;
  const s = new Scene({ id, title: t.title, seconds: END, still: 9.6, height: 284, origin: 122, beats: [0, 2.6, 5, 7.6].map((at, i) => [at, t.beats[i]]) });
  const { left, hub, right } = AROUND;
  const ui =
    cover("#dbe5fa") + words(30, 40, "9:41", "#1e1f22", 14) +
    s.fade(bar(8, 52, 44, 24, "#fff") + bar(12, 57, 8, 8, "#2f6be0") + bar(24, 58, 22, 4, "#9aa3b0") + bar(24, 66, 16, 4), [[0, 0], [8.8, 1], [END - 0.4, 0]]);
  s.draw(link(left, right), join(hub, left).svg, join(hub, right).svg);
  s.draw(tile(hub, t.service), cloud(hub), tile(right, t.server));
  s.draw(tile(left, t.phone));
  const pocket = onTop(left, 34, 30);
  s.draw(phone([0, left[1] - 6, TOP], ui));
  s.draw(s.actor("t", { path: [[0, onTop(hub, 28, 28)], [0.8, pocket, 30, 0.9], [2.8, onTop(right, -22, 22), 0, 1]], status: [[0, "running"], [3.8, "waiting"]], show: [[0, 0], [0.3, 1], [END - 0.4, 0]] }));
  s.draw(s.actor("m", { path: [[0, onTop(right, 18, -18)], [5.8, onTop(hub, 28, 28), 30, 0.9], [7.9, pocket, 30, 0.9]], status: [[0, "running"], [8.8, "done"]], show: [[0, 0], [5.1, 1], [END - 0.4, 0]] }));
  return s;
}
