# isobeat: animated diagrams for mobile developers

[Türkçe](README.tr.md)

Animated SVG diagrams that explain how Android and iOS apps work: state, lifecycle, navigation, caching, coroutines and more. Use it as a Claude Code skill or as a plain command.

<p align="center"><img src="gallery/en/cache-first.svg" width="640" alt="The screen reads from the database, and the network only updates it"></p>

- **20 types**, each one answering a question mobile developers ask often
- **One SVG file.** No JavaScript, no dependencies. Works in a README, a blog or docs
- **Tells the story as it moves.** Each step has its own sentence
- **Follows the reader:** light and dark mode, and a still picture when motion is reduced
- **English and Turkish** included, any other language with your own words

## Use it with Claude Code

```bash
git clone https://github.com/ardakazanci/isobeat.git
mkdir -p ~/.claude/skills && cp -R isobeat/skills/isobeat ~/.claude/skills/
```

Then ask in your own words:

> Add a diagram to this post that shows why the ViewModel survives a rotation.

## Use it without Claude

You need Node 20 or newer.

```bash
cd isobeat/skills/isobeat
node scripts/render.mjs --list
node scripts/render.mjs cache-first --out cache-first.svg
```

Change the words to match your own code:

```bash
node scripts/render.mjs cache-first --words > words.json
node scripts/render.mjs cache-first --text words.json --out cache-first.svg
```

## How to read a diagram

A tile is an owner, and what stands on it is what it holds. Colour always means status:

| Pale blue | Blue | Green | Grey | Red |
| --- | --- | --- | --- | --- |
| waiting | running | done | dropped | failed |

A small `Android` or `Compose` in the corner means the behaviour belongs to that platform. The [skill file](skills/isobeat/SKILL.md) lists the iOS names for the rest.

## Gallery

### State and UI

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/en/state-flow.svg" alt="How does a tap become a new screen?"><br><code>state-flow</code> How does a tap become a new screen?</td>
<td width="50%" valign="top"><img src="gallery/en/recomposition.svg" alt="Which parts of the UI run again?"><br><code>recomposition</code> Which parts of the UI run again?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/en/state-scope.svg" alt="How long does each piece of state live?"><br><code>state-scope</code> How long does each piece of state live?</td>
</tr>
</table>

### Lifecycle

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/en/config-change.svg" alt="What survives when the screen is recreated?"><br><code>config-change</code> What survives when the screen is recreated?</td>
<td width="50%" valign="top"><img src="gallery/en/process-death.svg" alt="What comes back after the system ends the app?"><br><code>process-death</code> What comes back after the system ends the app?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/en/cancellation.svg" alt="What stops when the screen closes?"><br><code>cancellation</code> What stops when the screen closes?</td>
<td width="50%" valign="top"><img src="gallery/en/memory-leak.svg" alt="Why is a closed screen still in memory?"><br><code>memory-leak</code> Why is a closed screen still in memory?</td>
</tr>
</table>

### Navigation and system

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/en/back-stack.svg" alt="Where does Back lead?"><br><code>back-stack</code> Where does Back lead?</td>
<td width="50%" valign="top"><img src="gallery/en/deep-link.svg" alt="What is under a screen opened from a link?"><br><code>deep-link</code> What is under a screen opened from a link?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/en/push.svg" alt="How does a notification reach the phone?"><br><code>push</code> How does a notification reach the phone?</td>
<td width="50%" valign="top"><img src="gallery/en/permission.svg" alt="When should the app ask for a permission?"><br><code>permission</code> When should the app ask for a permission?</td>
</tr>
</table>

### Data

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/en/cache-first.svg" alt="Where is the data read from?"><br><code>cache-first</code> Where is the data read from?</td>
<td width="50%" valign="top"><img src="gallery/en/offline-sync.svg" alt="What happens to changes made offline?"><br><code>offline-sync</code> What happens to changes made offline?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/en/optimistic-update.svg" alt="Why does the like show before the server answers?"><br><code>optimistic-update</code> Why does the like show before the server answers?</td>
<td width="50%" valign="top"><img src="gallery/en/pagination.svg" alt="When is the next page loaded?"><br><code>pagination</code> When is the next page loaded?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/en/token-refresh.svg" alt="What if three requests find the token expired?"><br><code>token-refresh</code> What if three requests find the token expired?</td>
</tr>
</table>

### Work and performance

<table>
<tr>
<td width="50%" valign="top"><img src="gallery/en/effect-queue-cancel.svg" alt="New work replaces the old"><br><code>effect-queue --variant cancel</code> New work replaces the old</td>
<td width="50%" valign="top"><img src="gallery/en/effect-queue-queue.svg" alt="New work waits for its turn"><br><code>effect-queue --variant queue</code> New work waits for its turn</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/en/main-thread.svg" alt="What is blocking the UI?"><br><code>main-thread</code> What is blocking the UI?</td>
<td width="50%" valign="top"><img src="gallery/en/background-work.svg" alt="Does the work finish when the user leaves?"><br><code>background-work</code> Does the work finish when the user leaves?</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="gallery/en/frame-budget.svg" alt="Why does scrolling stutter?"><br><code>frame-budget</code> Why does scrolling stutter?</td>
</tr>
</table>

## Draw your own

A new type is one short file. [This guide](skills/isobeat/references/new-type.md) has a complete example. Run `npm run gallery` and `npm run check` before you open a pull request.

## TODO

- [x] 20 types with English and Turkish words
- [x] Light mode, dark mode and reduced motion
- [x] Automatic check for text that does not fit
- [ ] Ready-made iOS words for the `Android` and `Compose` types
- [ ] Watch every animation in Safari and Firefox
- [ ] Warn when a long label covers a shape
- [ ] Run the checks on every pull request
- [ ] New types: app startup, dependency injection, real-time updates
- [ ] More languages

Missing something? [Open an issue](https://github.com/ardakazanci/isobeat/issues).

## Sponsor

If isobeat saves you time, you can support it on [GitHub Sponsors](https://github.com/sponsors/ardakazanci) or [Buy Me a Coffee](https://buymeacoffee.com/ardakazanci).

## License

[MIT](LICENSE)
