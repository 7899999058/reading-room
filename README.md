# The Reading Room

A matte, old-book reader. The shelf shows each book **face-out** (front cover
visible). Tap one and it comes forward fullscreen as a **closed book** — then you
**slide your finger** to open the front cover and start turning pages. Warm paper
grain, serif type, candle-lit shadows, no glossy glass.

## The reading flow

1. **Shelf** — books stand face-out on wooden shelves.
2. **Tap a book** → it opens fullscreen, still closed, showing the cover.
3. **Slide left** (or tap the right side) → the front cover swings open on its
   spine and page one appears.
4. **Slide** to turn pages. Slide right on page one to close the book again.
   Tap the center for the back button and progress bar.

## Files

| File | What it is |
|------|------------|
| `index.html` | The whole app (shelf, closed-book, page-turn engine) |
| `books.js` | **The library — edit this to add covers, writing, and photos** |
| `cover_tide.jpg` | Sample **cover image** (used by book 2) |
| `fig_orchard.png` | Sample **in-book photo** (used inside book 4) |
| `manifest.json`, `sw.js`, `icon-*.png` | Make it installable + work offline |

## Try it right now (no build)

Put all the files in one folder (they already are) and open `index.html` on a
phone or in a browser. On a phone you get finger-slide page turns; on desktop,
drag with the mouse, tap left/right thirds, or use the arrow keys. On a phone you
can **Add to Home Screen** to get a fullscreen, app-like launch.

> If covers/photos don't show or "Add to Home Screen" misbehaves on `file://`,
> serve the folder over a tiny local server and open that URL instead:
> `python3 -m http.server` (then visit `http://localhost:8000`) or `npx serve`.

---

## How to do the three things you asked about

Everything lives in **`books.js`**. Each book is a block like this:

```js
{
  title: "My Book",
  author: "Your Name",
  color: "#6b2f2a",   // cloth colour for a generated cover
  text:  "#f0e0c0",   // lettering colour
  cover: "my_cover.jpg",   // OPTIONAL — see below
  body:
`# Chapter One

First paragraph.

Second paragraph.`
}
```

### 1. Insert a book cover page

Two ways:

- **No image (generated cover):** just set `color` and `text`. The app draws a
  cloth hardback with your title and author (like books 1, 3–9). Leave out the
  `cover` line entirely.
- **Your own cover image:** drop the image file (jpg or png) into this folder and
  add one line: `cover: "my_cover.jpg",`. The image becomes the entire front
  cover — on the shelf, in the closed-book view, and in the open animation.
  (Book 2 demonstrates this with `cover_tide.jpg`.) A portrait image around
  **2:3** (e.g. 800×1200) looks best.

### 2. Write a book

Put your text inside the back-tick quotes after `body:`.

- A **blank line** starts a new paragraph.
- A line starting with **`# `** (hash + space) becomes a centered chapter title,
  e.g. `# Chapter Two`.
- Don't worry about page breaks — the text re-flows to fill each page on any
  screen size automatically.

To add a whole new book, copy an entire `{ ... },` block (including the comma) and
paste it into the list. To remove one, delete its block.

### 3. Add photos inside a book

Drop the image file into this folder, then put this on its **own line** inside the
`body` (blank line above and below it):

```
![A short caption](my_photo.jpg)
```

The caption is optional — `![](my_photo.jpg)` works too. The photo gets a soft
matte frame and a small italic caption, and the reader keeps it whole on a page
(it won't be split across a page turn). Book 4 shows an example with
`fig_orchard.png`.

> Tip: keep photos under ~1500 px on the long side so the app stays quick,
> especially once it's wrapped into an APK.

---

## Turn it into a real `.apk`

The app is plain HTML, so any web-to-APK wrapper works.

### Route A — PWABuilder (easiest, nothing to install)

1. Host the folder over HTTPS (GitHub Pages, Netlify, Vercel — all free).
2. Go to **https://www.pwabuilder.com**, paste the URL.
3. **Package For Stores → Android → Generate** → download a signed `.apk`/`.aab`.

### Route B — Capacitor (build locally, full control)

Needs **Node.js**, **Android Studio**, and a **JDK**. A ready `package.json` and
`capacitor.config.json` are included.

```bash
npm install
npm run copy-to-www      # copies html/js/images into www/
npx cap add android
npx cap copy
cd android && ./gradlew assembleDebug
# -> android/app/build/outputs/apk/debug/app-debug.apk
```

> `copy-to-www` currently copies the core files plus `cover_tide.jpg` and
> `fig_orchard.png`. When you add your **own** covers/photos, add their filenames
> to the list in `package.json` (the `copy-to-www` script) so they get bundled
> into the app too.

Sideload the resulting `app-debug.apk` (enable "Install unknown apps") and the
Reading Room is a real installed app.

### Why no prebuilt APK in the box?

Compiling an `.apk` needs the full Android SDK + Gradle, which couldn't be
installed in this build environment. Both routes above take ~10 minutes on a
normal machine and give you a properly signed app.
