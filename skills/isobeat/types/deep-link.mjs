import { Scene, TOP, bar, cover, phone, screens, sheet, sheetName, tile } from "../scripts/kit.mjs";

export const about = "What is under a screen opened from a link?";
export const text = {
  en: {
    title: "Opening from a link", platform: "Android",
    screen: "On screen", stack: "Back stack", pages: ["Home", "List", "Detail"],
    beats: [
      "A link in a message opens Detail directly.",
      "Nothing is under it, so Back leaves the app.",
      "Better: place Home and List first, then open Detail.",
      "Now Back leads to List, as if the user had walked there.",
    ],
  },
  tr: {
    title: "Bağlantıyla açılan ekran", platform: "Android",
    screen: "Görünen ekran", stack: "Geri yığını", pages: ["Ana ekran", "Liste", "Detay"],
    beats: [
      "Mesajdaki bir bağlantı doğrudan Detay’ı açar.",
      "Altında ekran yok, bu yüzden Geri uygulamadan çıkar.",
      "Daha iyisi: önce ana ekranı ve Liste’yi koy, sonra Detay’ı aç.",
      "Artık Geri, kullanıcı oradan gelmiş gibi Liste’ye götürür.",
    ],
  },
};

export function scene(t, { id }) {
  const [OPEN1, BACK1, OPEN2, BACK2, END] = [1, 3.4, 5.6, 8.8, 12];
  const s = new Scene({ id, title: t.title, platform: t.platform, seconds: END, still: 7.6, height: 284, origin: 150, beats: [0, BACK1 - 0.4, OPEN2 - 0.3, BACK2 - 0.4].map((at, i) => [at, t.beats[i]]) });
  const [left, right] = [[-34, 146], [93, -9]];
  const message = cover("#eef1f5") + bar(10, 20, 30, 14, "#fff") + bar(20, 40, 30, 24, "#c5d6f7") + bar(24, 53, 22, 4, "#2f6be0");
  const show = (page, stops) => s.fade(cover() + page, stops, 0.2);
  const ui =
    message +
    show(screens.detail, [[0, 0], [OPEN1 + 0.4, 1], [BACK1, 0], [OPEN2 + 1.4, 1], [BACK2 + 0.3, 0]]) +
    show(screens.list, [[0, 0], [BACK2, 1], [END - 0.35, 0]]);
  s.draw(tile(right, t.stack), tile(left, t.screen), phone([left[0], left[1] - 6, TOP], ui));

  const drop = (page, level, open, close, covered) => {
    const at = [right[0], right[1], TOP + level * 36];
    const high = [at[0], at[1], at[2] + 40];
    const top = covered ? [[0, 1], [covered[0], 0], [covered[1], 1]] : [[0, 1]];
    const look = sheet("waiting") + s.fade(sheet("running"), top, 0.2) + s.fade(sheetName(t.pages[page], "var(--soft)"), [[0, 1]]) + s.fade(sheetName(t.pages[page]), top, 0.2);
    s.draw(s.fade(s.move(look, [[0, high], [open, at], [close, close > END - 1 ? at : high]]), [[0, 0], [open, 1], [close, 0]], 0.35));
  };
  drop(2, 0, OPEN1, BACK1);
  drop(0, 0, OPEN2, END - 0.6, [OPEN2 + 0.5, END]);
  drop(1, 1, OPEN2 + 0.5, END - 0.6, [OPEN2 + 1, BACK2]);
  drop(2, 2, OPEN2 + 1, BACK2);
  return s;
}
