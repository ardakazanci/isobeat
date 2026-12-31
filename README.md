# isobeat

[![Claude Code skill](https://img.shields.io/badge/Claude_Code-skill-D97757?logo=claude&logoColor=white)](skills/isobeat/SKILL.md)
![Android](https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white)
![iOS](https://img.shields.io/badge/iOS-000000?logo=apple&logoColor=white)
[![Version](https://img.shields.io/github/v/tag/ardakazanci/isobeat?label=version&color=2f6be0)](https://github.com/ardakazanci/isobeat/tags)
[![MIT license](https://img.shields.io/github/license/ardakazanci/isobeat?label=license&color=2f6be0)](LICENSE)
[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/ardakazanci)
[![Support on Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-Support-FFDD00?logo=buymeacoffee&logoColor=000000)](https://buymeacoffee.com/ardakazanci)

[Türkçe](README.tr.md)

This started as the diagrams on my blog: small animated drawings that show what happens inside an Android or iOS app. There are 20 of them here, and a Claude Code skill that fits them to your own text.

<img src="gallery/en/cache-first.svg" width="640" alt="The screen reads from the database, and the network only updates it">

They are plain SVG files. Put one in a README or a blog post and it plays, in light or dark mode.

## Using it

As a Claude Code skill:

```bash
git clone https://github.com/ardakazanci/isobeat.git
mkdir -p ~/.claude/skills && cp -R isobeat/skills/isobeat ~/.claude/skills/
```

After that, "add a diagram to this post that shows why the ViewModel survives a rotation" is enough.

Or skip Claude and run the script yourself. It needs Node 20.

```bash
cd isobeat/skills/isobeat
node scripts/render.mjs cache-first --out cache-first.svg
```

The text comes in English and Turkish. To change it, save the output of `--words`, edit it, and pass it back with `--text`.

## Diagrams

<p align="center">
<img src="gallery/en/recomposition.svg" width="49%" alt="Which parts of the UI run again?">
<img src="gallery/en/push.svg" width="49%" alt="How does a notification reach the phone?">
</p>
<p align="center">
<img src="gallery/en/back-stack.svg" width="49%" alt="Where does Back lead?">
<img src="gallery/en/offline-sync.svg" width="49%" alt="What happens to changes made offline?">
</p>

Blue is running, pale blue is waiting, green is done, grey is dropped, red has failed. All 20 are below, by topic.

<details>
<summary>State and UI</summary>

How does a tap become a new screen? `state-flow`

<img src="gallery/en/state-flow.svg" width="560" alt="How does a tap become a new screen?">

Which parts of the UI run again? `recomposition`

<img src="gallery/en/recomposition.svg" width="560" alt="Which parts of the UI run again?">

How long does each piece of state live? `state-scope`

<img src="gallery/en/state-scope.svg" width="560" alt="How long does each piece of state live?">

</details>

<details>
<summary>Lifecycle</summary>

What survives when the screen is recreated? `config-change`

<img src="gallery/en/config-change.svg" width="560" alt="What survives when the screen is recreated?">

What comes back after the system ends the app? `process-death`

<img src="gallery/en/process-death.svg" width="560" alt="What comes back after the system ends the app?">

What stops when the screen closes? `cancellation`

<img src="gallery/en/cancellation.svg" width="560" alt="What stops when the screen closes?">

Why is a closed screen still in memory? `memory-leak`

<img src="gallery/en/memory-leak.svg" width="560" alt="Why is a closed screen still in memory?">

</details>

<details>
<summary>Navigation and system</summary>

Where does Back lead? `back-stack`

<img src="gallery/en/back-stack.svg" width="560" alt="Where does Back lead?">

What is under a screen opened from a link? `deep-link`

<img src="gallery/en/deep-link.svg" width="560" alt="What is under a screen opened from a link?">

How does a notification reach the phone? `push`

<img src="gallery/en/push.svg" width="560" alt="How does a notification reach the phone?">

When should the app ask for a permission? `permission`

<img src="gallery/en/permission.svg" width="560" alt="When should the app ask for a permission?">

</details>

<details>
<summary>Data</summary>

Where is the data read from? `cache-first`

<img src="gallery/en/cache-first.svg" width="560" alt="Where is the data read from?">

What happens to changes made offline? `offline-sync`

<img src="gallery/en/offline-sync.svg" width="560" alt="What happens to changes made offline?">

Why does the like show before the server answers? `optimistic-update`

<img src="gallery/en/optimistic-update.svg" width="560" alt="Why does the like show before the server answers?">

When is the next page loaded? `pagination`

<img src="gallery/en/pagination.svg" width="560" alt="When is the next page loaded?">

What if three requests find the token expired? `token-refresh`

<img src="gallery/en/token-refresh.svg" width="560" alt="What if three requests find the token expired?">

</details>

<details>
<summary>Work and performance</summary>

New work replaces the old `effect-queue --variant cancel`

<img src="gallery/en/effect-queue-cancel.svg" width="560" alt="New work replaces the old">

New work waits for its turn `effect-queue --variant queue`

<img src="gallery/en/effect-queue-queue.svg" width="560" alt="New work waits for its turn">

What is blocking the UI? `main-thread`

<img src="gallery/en/main-thread.svg" width="560" alt="What is blocking the UI?">

Does the work finish when the user leaves? `background-work`

<img src="gallery/en/background-work.svg" width="560" alt="Does the work finish when the user leaves?">

Why does scrolling stutter? `frame-budget`

<img src="gallery/en/frame-budget.svg" width="560" alt="Why does scrolling stutter?">

</details>

To draw a new one, start with [this example](skills/isobeat/references/new-type.md).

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

[GitHub Sponsors](https://github.com/sponsors/ardakazanci) or [Buy Me a Coffee](https://buymeacoffee.com/ardakazanci). Thank you.

MIT licensed.
