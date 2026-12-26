---
name: isobeat
description: Draws small animated isometric diagrams that explain how mobile apps work, as one self-contained SVG with step-by-step narration (Android, iOS, Compose, SwiftUI, Flutter). Use it whenever someone wants to show, visualize, animate or illustrate a mobile concept for a blog post, README, docs, talk or code review, such as state flow, recomposition, configuration change, process death, back stack, deep links, push, permissions, caching, offline sync, pagination, coroutine cancellation, memory leaks, token refresh or dropped frames, even if they only say "add a diagram". Also for Turkish requests such as "diyagram çiz", "animasyonla anlat", "şunu görselleştir". Not for data charts, UI mockups or app icons.
---

# isobeat

One command turns one of 20 ready scenes into an animated SVG. The file needs no JavaScript, follows light and dark mode, shows a still picture to readers who prefer less motion, and works wherever an image works.

Run commands from this skill's folder, and give full paths for the files you read and write so they land in the user's project, not here. Drawing needs Node 20 or newer and nothing else.

## 1. Pick the type by the reader's question

| Type | Question it answers | For an iOS reader, change |
| --- | --- | --- |
| `state-flow` | How does a tap become a new screen? | ViewModel → Observable model |
| `recomposition` | Which parts of the UI run again? | composable → view, title → "What updates" |
| `state-scope` | How long does each piece of state live? | |
| `config-change` | What survives when the screen is recreated? | Android only |
| `process-death` | What comes back after the system ends the app? | Saved state → SceneStorage, ViewModel → model |
| `cancellation` | What stops when the screen closes? | Screen scope → Task group |
| `memory-leak` | Why is a closed screen still in memory? | |
| `back-stack` | Where does Back lead? | Back stack → Navigation path; rewrite the last beat, iOS has no Back out of the app |
| `deep-link` | What is under a screen opened from a link? | same as `back-stack` |
| `push` | How does a notification reach the phone? | Push service → APNs |
| `permission` | When should the app ask for a permission? | iOS asks only once: say so in the last beat |
| `cache-first` | Where is the data read from? | |
| `offline-sync` | What happens to changes made offline? | |
| `optimistic-update` | Why does the like show before the server answers? | |
| `pagination` | When is the next page loaded? | |
| `token-refresh` | What if three requests find the token expired? | |
| `effect-queue` | What happens to running work when new work arrives? | LaunchedEffect → .task(id:), key → id, ViewModel → Model |
| `main-thread` | What is blocking the UI? | Main thread → Main actor |
| `background-work` | Does the work finish when the user leaves? | System scheduler → BGTaskScheduler; it decides when to run, so soften "carry on" |
| `frame-budget` | Why does scrolling stutter? | compose (C) → body (B), and the mark C → B |

`effect-queue` needs a variant: `--variant cancel` (new work replaces old, what `LaunchedEffect` and `.task(id:)` do by themselves) or `--variant queue` (work lines up). Its phone shows a button being tapped.

If none answers the question, do not bend the closest one: a diagram whose motion says something else teaches the wrong thing. Read `references/new-type.md` and draw a new one.

## 2. Make the words fit the reader's text

The ready words are English and Turkish. Use the language of the page the diagram goes into. When that page uses its own names (`OrderRepository`, `CartScreen`), use them too, so the reader does not have to translate between text and picture.

```bash
node scripts/render.mjs cache-first --lang en --words > /path/to/words.json   # edit, keep only what you change
```

- Keep the number of beats. Each one is tied to a moment in the animation, so it must still describe what is moving at that moment.
- One beat is one or two short sentences, at most two lines of 62 characters. The command refuses longer ones.
- Labels are one to three words. A label in the middle of the drawing has room for about 15 characters.
- `title` is not drawn. Screen readers announce it as the name of the picture.
- For a third language, translate the output of `--words` and pass it with `--lang <code> --text`.
- Drawings for iOS readers must not carry the `Android` or `Compose` tag. Add `"platform": ""` to the words.

## 3. Render, check, look

```bash
node scripts/render.mjs <type> --lang en --text /path/to/words.json --out /path/to/<name>.svg
node scripts/check.mjs /path/to/<name>.svg --look /path/to/look.png
```

`check.mjs` measures the text in a browser and reports words that leave the frame or touch other words. It cannot tell whether a word covers a shape, or whether a sentence matches the motion, so look at `look.png` too: it shows one frame from the end of every beat. If a sentence describes something its frame does not show, change the sentence.

Delete `words.json` and `look.png` when you are done.

Other options: `--theme light|dark` for a page with a fixed theme (the default follows the reader's system), and `--id` when the same type appears twice on one inline page.

## 4. Put it on the page

- **Markdown, README, most sites:** `![What the diagram says](cache-first.svg)`
- **HTML:** `<img src="cache-first.svg" alt="…" width="560">`. Use `<img>` rather than pasting the SVG inline, so its styles stay inside.

Write the takeaway as the alt text, for example "The screen always reads from the database; the network only updates it".

One diagram per idea is enough. Two moving pictures in view at once compete for the reader's eye.
