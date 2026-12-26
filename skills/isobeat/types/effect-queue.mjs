import { Scene, TOP, PITCH as P, bar, link, phone, place, slot, tile } from "../scripts/kit.mjs";

export const about = "What happens to running work when new work arrives?";
export const variants = ["cancel", "queue"];
export const text = {
  en: {
    title: "Three quick taps", platform: "Compose",
    screen: "Screen", state: "ViewModel", worker: "LaunchedEffect", dropped: "cancelled",
    cancel: [
      "Tap 1 sets the key to 1 and the animation starts.",
      "Tap 2 changes the key, so animation 1 is cancelled.",
      "Tap 3 changes it again. Animation 2 is cancelled too.",
      "Only animation 3 ran to the end.",
    ],
    queue: [
      "Three quick taps line up. The key is the head of the line.",
      "The key is still 1, so nothing is cancelled.",
      "Step 1 finishes and leaves. The key becomes 2.",
      "Step 2 finishes. The key becomes 3.",
      "All three animations ran to the end, in order.",
    ],
  },
  tr: {
    title: "Üç hızlı basış", platform: "Compose",
    screen: "Ekran", state: "ViewModel", worker: "LaunchedEffect", dropped: "iptal edilen",
    cancel: [
      "1. basış key’i 1 yapar ve animasyon başlar.",
      "2. basış key’i değiştirir, 1. animasyon iptal olur.",
      "3. basış key’i yine değiştirir, 2. animasyon da iptal olur.",
      "Yalnızca 3. animasyon sonuna kadar oynadı.",
    ],
    queue: [
      "Üç hızlı basış sıraya girer. Key, sıranın başındakidir.",
      "Key hâlâ 1, bu yüzden hiçbir şey iptal olmaz.",
      "1. adım biter ve sıradan çıkar. Key 2 olur.",
      "2. adım biter. Key 3 olur.",
      "Üç animasyon da sırayla sonuna kadar oynadı.",
    ],
  },
};

export function scene(t, { id, variant }) {
  const queue = variant === "queue";
  const RUN = 2.4;
  const taps = queue ? [0.5, 1.1, 1.7] : [0.5, 1.9, 3.3];
  const inAt = taps.map(x => x + 0.5);
  const runs = inAt.map((a, i) => {
    const from = queue ? inAt[0] + i * RUN : a;
    const cut = !queue && i < 2;
    return { from, to: cut ? inAt[i + 1] : from + RUN, cut };
  });
  const end = runs[2].to;
  const [screen, state, worker] = [[0, P], [0, 0], [P, 0]];
  const s = new Scene({
    id, title: t.title, platform: t.platform, seconds: end + 3, still: queue ? 3 : end + 1,
    height: queue ? 262 : 338, origin: 100,
    beats: t[variant].map((line, i) => [(queue ? [0, inAt[2] + 0.4, runs[0].to, runs[1].to, end] : [0, inAt[1], inAt[2], end])[i], line]),
  });
  const spans = runs.map(r => ({ from: r.from, to: r.to, reach: (r.to - r.from) / RUN }));
  const line = i => [(queue ? 37 : 0) - i * 37, 0, TOP];
  const done = i => [P - 37 + i * 37, 42, TOP];

  const press = taps.reduce((f, x) => [...f, [x, 1], [x + 0.2, 0]], [[0, 0]]);
  const ui =
    bar(12, 30, 36) + bar(12, 42, 24) +
    bar(12, 56, 36, 6, "#dfe3e9") +
    `<g transform="translate(12 56)">${s.progress(bar(0, 0, 36, 6, "#2f6be0"), spans, k => `transform:scaleX(${k.toFixed(3)})`)}</g>` +
    bar(12, 73, 36, 16, "#2f6be0") + s.fade(bar(12, 73, 36, 16, "#173a8a"), press, 0.03);

  s.draw(link([0, P - 60], [0, 60]), link([60, 0], [P - 60, 0]));
  if (!queue) s.draw(place([P, P], t.dropped, 92));
  s.draw(tile(state, t.state), slot(line(0), true), queue ? slot(line(1)) + slot(line(2)) : "");
  s.draw(tile(worker, t.worker), s.ring([P, -18, TOP], spans));
  s.draw(s.signal([60, 0], [P - 60, 0], runs.map(r => r.from), 0.4));
  s.draw(tile(screen, t.screen), phone([0, P - 6, TOP], ui));
  runs.forEach((r, i) => {
    const path = [[0, [0, P, 40]], [taps[i], line(queue ? i : 0), 50]];
    if (queue) for (let k = 0; k < i; k++) path.push([runs[k].to, line(i - k - 1), 0, 0.4]);
    path.push(r.cut ? [r.to, [P - 20 + i * 40, P, 0], 60, 0.6] : [r.to, done(queue ? i : 1), 40, 0.6]);
    s.draw(
      s.actor(i + 1, {
        path,
        status: [[0, "waiting"], [r.from, "running"], [r.to, r.cut ? "dropped" : "done"]],
        show: [[0, 0], [taps[i], 1], [end + 2.7, 0]],
      }),
    );
  });
  return s;
}
