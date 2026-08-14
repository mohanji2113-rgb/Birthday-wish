# Happy Birthday, Anam ✨

A single-page, interactive birthday microsite made for Anam. Pure
HTML/CSS/JS — no build step, no backend, no paid APIs. Works as a
static site and deploys directly to GitHub Pages.

## How to open it

Just open `index.html` in a browser, or serve the folder with any
static server (e.g. VS Code's Live Server). No installation needed.

## Where to add Anam's real photos

Replace these four photo files **in the project's root folder**
(the same folder as `index.html`), keeping the exact same
filenames:

```
anam-photo-1.jpg
anam-photo-2.jpg
anam-photo-3.jpg
anam-photo-4.jpg
```

Until real photos are added, each polaroid card automatically shows
a soft placeholder icon with its filename — the page never breaks
or shows a broken-image icon.

Square-ish photos (close to 1:1) look best, since the gallery uses
a square polaroid frame. Any image the browser can display works
(`.jpg`, `.png`, `.webp` — just keep the filenames above, or update
the `src` attributes in `index.html` if you rename them).

## Where to add the birthday song

Drop an MP3 file named exactly:

```
birthday_song.mp3
```

directly into the project's root folder (next to `index.html`).

- The music button (top-right) only starts playback after Anam taps
  it — nothing autoplays.
- If the file is missing, or the browser blocks playback, the music
  button quietly hides itself and the rest of the site works
  exactly the same.

## Customizing the personal message

The heartfelt message is in `script.js`, inside the `initTypedMessage()`
function — look for the `message` variable near the top of that
function. Edit the text there; it will still type itself out
automatically when that section scrolls into view.

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Choose the branch (e.g. `main`) and the root folder, then save.
4. The site publishes at `https://<username>.github.io/<repo-name>/`.

## What's inside

```
index.html      the whole experience — one page, section by section
style.css       design system + all styling/animations
script.js       hero reveal, sparkles, scroll reveals, typing
                message, music control, cake candles, gift box,
                confetti
birthday_song.mp3   ← you add this (see above)
anam-photo-1.jpg    ← you add this (see above)
anam-photo-2.jpg
anam-photo-3.jpg
anam-photo-4.jpg
```

## The flow

1. Cinematic opening — Anam's name animates in, letter by letter.
2. "Open Your Surprise" unlocks the rest of the page.
3. A personal message, typed out on scroll.
4. A polaroid-style photo gallery.
5. Playful "Main Character Energy" cards.
6. An interactive cake — tap each candle to blow it out and make a wish.
7. A final gift box surprise.
8. A quiet, elegant closing screen.

Everything is tested to work without the photos or the song in
place — those are enhancements, not requirements.
