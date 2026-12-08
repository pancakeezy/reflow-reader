# Reflow Reader 1.0

A phone-first reader for your own PDFs. It reflows the text into one comfortable column and reads it aloud. Everything stays on your device: no account, no uploads, no sync.

**Open it:** https://pancakeezy.github.io/reflow-reader/

## Install on iPhone
1. Open the link above in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. Open it once from the Home Screen while online. After that it works with no internet.

Updates install in the background. When one is ready, a "new version" banner offers a Reload.

## What it does
- **Library:** import one or more PDFs from Files. The most recent document is first, with **Continue** and **Listen**. Each document has a ⋯ menu to rename or delete it. A short sample story is included.
- **Read:** one column with no sideways scrolling. Text size, line spacing, Light/Sepia/Dark themes and three literary serif fonts. Headings and paragraphs are kept, running headers and page numbers are removed, and paragraphs that cross a page break are joined.
- **Go to:** chapters (from the PDF's own contents, or detected headings), your bookmarks, and a slider for the whole document.
- **Original PDF:** shows the real page you are on, with zoom, so you can check tables, columns or anything that came out in the wrong order. **Read this page** jumps the text to that page.
- **Listen:** starts from where you are reading. Play/pause, back/next sentence, back/next paragraph, and speed from 0.5× to 3× in 0.05 steps. Double-tap a sentence to start listening there. Pronunciation fixes (for example `Klein = Kline`) apply to every voice.
- **Your place is saved** all the time. Close the app and reopen it and you are back on the same sentence.
- **Large books:** a 3,000-page, 1-million-word PDF imports in seconds and scrolls smoothly, because only the part near you is drawn.

## Voices
- **iPhone voice (default):** instant and offline. For a better one, download an **Enhanced** or **Premium** voice in Settings → Accessibility → Spoken Content → Voices, then reopen the app.
- **Natural voice (optional):** a more human-sounding neural voice (Kokoro). It is a one-time ~90 MB download and then works offline. A phone makes this speech slower than real time, so use **Prepare next 10 min** before a run.

## Limits
- A web app can't keep the iPhone voice talking with the screen locked. **Keep the screen on while listening** is on by default for that reason.
- Scanned PDFs (pictures of pages) have no text. The app says so and can still show the original pages. Run OCR on them first to read or listen.
- Two-column layouts and tables may come out in the wrong order in the reflowed text. Use **Original PDF** for those pages.

## For developers
`index.html` is the whole app. `scripts/prepare-www.mjs` builds `www/` with local copies of pdf.js and the fonts plus the service worker's offline file list. `.github/workflows/pages.yml` runs it and publishes to GitHub Pages on every push to `main`. `BUILD.md` covers the optional native (Capacitor) wrapper and the real-phone test.
