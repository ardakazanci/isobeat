# Drawing a new type

Read one existing file in `types/` with the same motion first; it is the quickest way to learn the kit.

| Motion | Shows | Start from |
| --- | --- | --- |
| Route | something travels between owners | `cache-first`, `push` |
| Lifecycle | an owner disappears, some things survive | `config-change`, `cancellation` |
| Stack | things pile up and come off | `back-stack`, `memory-leak` |
| Queue | things wait for their turn | `offline-sync`, `token-refresh` |
| Lane | work over time | `main-thread`, `frame-budget` |

## Before drawing

Write the beats first: three to five sentences that explain the idea without a picture. Each beat needs one visible change. If a beat has none, it belongs in the article, not in the diagram.

## The look

- **A tile is an owner. What stands on it is what it holds.** When the owner goes, its contents go with it, unless they visibly move out first.
- **Colour is status, never decoration.** `waiting` pale blue, `running` blue, `done` green, `dropped` grey, `failed` red. Everything else stays neutral.
- **Text faces the reader.** Names sit in front of a tile, never tilted on its surface.
- **At most four tiles.** With more, the reader looks for the story instead of following it.
- **One thing moves at a time**, unless moving together is the point.
- Leave about a second after each change, and two before the loop starts again.

## A complete type

Save as `types/retry.mjs`. It is then available by name.

```js
import { PAIR, Scene, TOP, join, onTop, phone, screens, tile } from "../scripts/kit.mjs";

export const about = "What happens when a request fails once?";
export const text = {
  en: {
    title: "Try again",
    app: "App", server: "Server",
    beats: ["The first request fails.", "The app waits a moment and tries again.", "The second one succeeds."],
  },
};

export function scene(t, { id }) {
  const s = new Scene({
    id, title: t.title,
    seconds: 9,   // length of the loop
    still: 7.5,   // moment shown when motion is reduced
    height: 296, origin: 142,   // scene height, and where [0, 0, 0] sits from the top
    beats: [0, 3, 6].map((at, i) => [at, t.beats[i]]),
  });
  const { near, far } = PAIR;
  // Draw from back to front.
  s.draw(join(near, far).svg, tile(far, t.server), tile(near, t.app), phone([near[0], near[1] - 6, TOP], screens.list));
  s.draw(s.actor(1, {
    path: [[0, onTop(near, 34, 30)], [0.8, onTop(far), 30, 0.9], [2.8, onTop(near, 34, 30), 30, 0.8], [4.6, onTop(far), 30, 0.9]],
    status: [[0, "running"], [2, "failed"], [3.6, "waiting"], [4.6, "running"], [6, "done"]],
    show: [[0, 1], [8.6, 0]],
  }));
  return s;
}
```

## The kit

Positions are `[x, y, z]`: x runs down-right, y down-left, z up. The frame is 560 wide, with `[0, 0, 0]` in the middle.

- **Places:** `PAIR` (`near`, `far`), `AROUND` (`left`, `hub`, `right`, `up`), `TREE` with `root`, `small` and `branch`, `lane` with `cell` and `laneName`. `onTop(place, dx, dy, dz)` is a point on a tile.
- **Things:** `tile`, `place` (dashed, empty), `slot`, `puck`, `sheet`, `block`, `disk`, `cloud`, `phone(at, screen)` with `screens`, `bar`, `cover` and `words` for its content.
- **Lines:** `join(a, b)` gives `{ from, to, svg }`, `link`, `mark` (dashed), `recolor(svg, status)`.
- **Time**, on the scene:
  - `actor(mark, { path, status, show })`: `path` steps are `[start, position, lift, seconds]`, the other two are `[time, value]`.
  - `fade(svg, [[time, opacity], …], seconds)` and `move(svg, path)`
  - `signal(from, to, [times])`: a dot along a line
  - `lit(place, status, [[time, opacity], …], size)`: colours a tile
  - `ring(at, [{ from, to, reach }])`: progress
  - `sweep(y, depth, start, secondsPerCell)`: the time line of a lane

Times must be in order. If two changes of the same thing overlap, the kit stops with the time where it happened.

Then run `render.mjs` and `check.mjs --look`, and compare every beat with its frame.
