import { Scene, TOP, label, slab, tile } from "../scripts/kit.mjs";

export const about = "How long does each piece of state live?";
export const text = {
  en: {
    title: "State lives as long as its owner",
    owners: ["App", "Screen", "Component"], marks: ["a", "s", "c"],
    beats: [
      "Three owners, one inside another. Each holds its own state.",
      "The component leaves the screen. Its state c goes with it.",
      "The screen closes. Its state s is gone too.",
      "a stays until the app ends. Keep state with the smallest owner that needs it.",
    ],
  },
  tr: {
    title: "State, sahibi kadar yaşar",
    owners: ["Uygulama", "Ekran", "Bileşen"], marks: ["a", "s", "c"],
    beats: [
      "İç içe üç sahip var. Her biri kendi state’ini tutuyor.",
      "Bileşen ekrandan çıkar. c de onunla birlikte gider.",
      "Ekran kapanır. s de artık yok.",
      "a, uygulama bitene kadar kalır. State’i ona ihtiyaç duyan en küçük sahibe ver.",
    ],
  },
};

export function scene(t, { id }) {
  const LEAVE = [undefined, 5.4, 2.8];
  const END = 11.4;
  const s = new Scene({ id, title: t.title, seconds: END, still: 1.5, height: 300, origin: 176, beats: [0, LEAVE[2] - 0.2, LEAVE[1] - 0.2, 7.8].map((at, i) => [at, t.beats[i]]) });
  const sizes = [172, 130, 88];
  t.owners.forEach((name, i) => {
    const size = sizes[i];
    const front = size / 2 - 32;
    const z = i * 52;
    const layer =
      (i ? slab([0, 0, 0], [size, size, 10], { r: size * 0.3 }) : tile([0, 0], "", { w: size, d: size, r: 50 })) +
      label([size / 2, -size / 2, i ? 5 : 8], name, { dx: [-6, 24, 62][i], dy: 5, anchor: "start" });
    const owned = s.move(s.actor(t.marks[i], { path: [[0, i === 2 ? [0, 0, 10] : [front, front, i ? 10 : TOP]]], status: [[0, "running"]] }), [[0, [0, 0, 0]]]);
    const out = LEAVE[i];
    if (!out) return s.draw(layer, owned);
    s.draw(s.fade(s.move(layer + owned, [[0, [0, 0, z]], [out, [0, 0, z + 36], 0, 0.6]]), [[0, 1], [out + 0.1, 0]], 0.5));
    s.draw(s.fade(s.move(layer + owned, [[0, [0, 0, z]]]), [[0, 0], [END - 0.4, 1]], 0.4));
  });
  return s;
}
