# Checkpoints (update as work lands)

- [x] CP1 — Web prototype: library, reader, bookmarks, listen, original page, saved position (index.html)
- [x] CP2 — Persist imported PDFs (IndexedDB) so Original PDF survives restarts; Media Session lock-screen controls; manifest + service worker (installable, offline shell)
- [x] CP3 — Native wrapper scaffold (Capacitor): config, background-audio notes, BUILD.md, real-phone test script
- Not possible on this machine: compile/run native (no Node, no Android SDK, Windows can't build iOS). Needs user's machine or a Mac / cloud build.
- Not done: custom/tuned voice (needs a bundled neural TTS model; separate work).
- [x] CP4 — Cloud build scaffold (Capacitor + GitHub Actions macOS, simulator build only; signing/TestFlight not written). Native speech branch in index.html. All UNTESTED.
- [x] CP5 — Repo pancakeezy/reflow-reader (private) created; ios workflow run #2 on macos-latest = Success (1m 6s, simulator build). macos-14 label failed. Next: signing/TestFlight (needs Apple Developer account), lock-screen controls, voice.
- [x] CP6 — Repo recreated PUBLIC (no-reply author email); Pages live at https://pancakeezy.github.io/reflow-reader/ ; SW active, 15 files precached incl. pdf.js + fonts. Not yet tested on a real iPhone / airplane mode. Old private repo deleted.
- [x] CP7 — Natural voice live on Pages (Kokoro-82M q8, worker, <audio> playback, 4-sentence prefetch, paragraph pauses, voice picker, offline after one download). Verified on desktop: downloads, generates clean audio, plays, advances. Speed ~0.55x real time on desktop (preview pane hidden; page cross-origin isolated). OPEN: real-time speed on iPhone unknown; ideas: prepare-ahead mode, WebGPU (iOS 26), smaller Piper model. Fallback = built-in voice.
- [x] CP8 — Voice tuning: paragraph-level chunks (<=240 chars), pace select (Steady 0.92 default), em-dash/ellipsis/quote cleanup, pronunciations list, prepare-next-10-min (stored on phone), 90s lookahead, sentence seek within chunk. Verified desktop: chunking, playback, advance. Generation still ~0.5x real time on desktop; iPhone unknown.
- [x] CP9 — Precise speed: slider 0.5-3.0x step 0.05 + -/+ buttons (instant for natural voice, restarts sentence for built-in). User wants: no waiting/loading for voice, offline without download -> recommend iOS system Enhanced/Premium voices.
- [x] CP10 — Kept both voices (iPhone system voice default; natural voice optional). Added tip about Enhanced/Premium iOS voices.
