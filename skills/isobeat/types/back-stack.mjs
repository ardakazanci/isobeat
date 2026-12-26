import { Scene, TOP, cover, phone, screens, sheet, sheetName, tile } from "../scripts/kit.mjs";

export const about = "Where does Back lead?";
export const text = {
  en: {
    title: "The back stack", platform: "Android",
    screen: "On screen", stack: "Back stack", pages: ["Home", "List", "Detail"],
    beats: [
      "Home is the only screen on the stack.",
      "Opening List and Detail puts each one on top.",
      "Back removes the top screen. List was waiting under it.",
      "Back again, and Home is on top.",
      "With nothing left under Home, Back leaves the app.",
    ],
  },
  tr: {
    title: "Geri yığını", platform: "Android",
    screen: "Görünen ekran", stack: "Geri yığını", pages: ["Ana ekran", "Liste", "Detay"],
    beats: [
      "Yığında yalnızca ana ekran var.",
      "Liste ve Detay açıldıkça yığının üstüne konur.",
      "Geri, en üstteki ekranı kaldırır. Liste altında bekliyordu.",
      "Bir kez daha geri: en üstte ana ekran kalır.",
      "Ana ekranın altında bir şey yok. Geri, uygulamadan çıkar.",
    ],
  },
};

export function scene(t, { id }) {
  const OPEN = [0, 1.8, 3.2];
  const BACK = [9.4, 7.2, 5];
  const END = 12;
  const s = new Scene({ id, title: t.title, platform: t.platform, seconds: END, still: 4.4, height: 284, origin: 150, beats: [0, 1.6, 4.8, 7, 9.2].map((at, i) => [at, t.beats[i]]) });
  const left = [-34, 146];
  const right = [93, -9];
  const page = [screens.home, screens.list, screens.detail];
  const seen = [
    [[0, 1], [OPEN[1] + 0.4, 0], [BACK[1], 1], [BACK[0], 0]],
    [[0, 0], [OPEN[1] + 0.4, 1], [OPEN[2] + 0.4, 0], [BACK[2], 1], [BACK[1], 0]],
    [[0, 0], [OPEN[2] + 0.4, 1], [BACK[2], 0]],
  ];
  const swipe = BACK.toSorted((a, b) => a - b).reduce((f, b) => [...f, [b - 0.5, 1], [b, 0]], [[0, 0]]);
  const ui =
    page.map((p, i) => s.fade(p, seen[i], 0.2)).join("") +
    s.fade(cover("#2f3236"), [[0, 0], [BACK[0], 1]], 0.3) +
    s.fade('<path d="M3.5 36q15 15 0 30z" fill="#1e1f22"/><path d="M8.5 47l-3 4 3 4" fill="none" stroke="#fff" stroke-width="1.6"/>', swipe, 0.15);
  s.draw(tile(right, t.stack), tile(left, t.screen), phone([left[0], left[1] - 6, TOP], ui));

  t.pages.forEach((name, i) => {
    const at = [right[0], right[1], TOP + i * 36];
    const looks = [[0, 1]];
    if (i < 2) looks.push([OPEN[i + 1], 0], [BACK[i + 1], 1]);
    const tag = (color, stops) => s.fade(sheetName(name, color), stops, 0.2);
    const body =
      sheet("waiting") + s.fade(sheet("running"), looks, 0.2) +
      tag("var(--soft)", [[0, 1]]) + tag("var(--ink)", looks);
    const show = i ? [[0, 0], [OPEN[i], 1], [BACK[i], 0]] : [[0, 1], [BACK[0], 0], [END - 0.4, 1]];
    const high = [at[0], at[1], at[2] + 40];
    s.draw(s.fade(s.move(body, i ? [[0, high], [OPEN[i], at], [BACK[i], high]] : [[0, at]]), show, 0.35));
  });
  return s;
}
