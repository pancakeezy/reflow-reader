# Builds

**Official version (1.0):** the web app on GitHub Pages, built by `.github/workflows/pages.yml` (see README.md). Everything below is the optional native wrapper, which would add screen-off playback with the iPhone voice and full lock-screen controls. It needs a paid Apple Developer account to install on a phone, which isn't set up.

## Optional native build: wrap this app with Capacitor

Why: the reader, reflow, bookmarks, and saved position already work in `index.html`. Only two things need native code:
screen-off playback and lock-screen controls.

## Steps (on a machine with Node; iOS needs a Mac or a cloud build)
1. `npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android pdfjs-dist`
2. Copy `index.html` into `www/`; copy `pdfjs-dist/build/pdf.min.js` and `pdf.worker.min.js` into `www/`; change the two cdnjs URLs in `loadPdfJs()` to those local files. Replace the Google Fonts link with local font files.
3. `npx cap init "Reflow Reader" com.example.reflow --web-dir=www`, then `npx cap add ios` / `android`.
4. Speech: `npm i @capacitor-community/text-to-speech`. Replace `speechSynthesis` calls in `speak()` with `TextToSpeech.speak({text,rate,voice})`. Use the plugin's on-device voices.
5. iOS: Xcode → Signing & Capabilities → Background Modes → **Audio**. Set `AVAudioSession` category `playback`. Without this the app stops speaking when the screen locks.
6. Lock-screen controls: add a small plugin for `MPRemoteCommandCenter` + `MPNowPlayingInfoCenter` (iOS) and a `MediaSession`/foreground service (Android) that sends play/pause/skip events to the JS handlers already in `index.html` (the `mediaSession` block). Verify which maintained plugin covers this before writing one.
7. Files picker: the HTML `<input type=file>` works inside the iOS/Android web view and opens Files.

## Real-phone test for the 1.0 web app (pass/fail)
1. Add to Home Screen, open once online, then turn on Airplane Mode and reopen: the Library loads.
2. Import a PDF from Files: progress shows, it opens, and it is first in the Library.
3. Drag text size up and down: the same sentence stays near the top.
4. Tap Listen: speech starts at that sentence; Back/Next/Para/speed work one-handed.
5. Leave the app mid-sentence, force-quit it, reopen: you are back in the reader on that sentence.
6. Go to → Contents lists chapters; Bookmarks lists a mark you placed; both jump correctly.
7. Tap the page margins: controls toggle there too.
8. Original PDF shows the right page; zoom works; Read this page jumps the text.
9. Import a scanned PDF: you get the OCR message and Open original PDF works.

## Real-phone test for the native build (pass/fail)
1. Import a PDF with selectable text from Files; progress shows; it appears first in the Library.
2. Open it, drag text size up; the passage you were on stays in view.
3. Tap Listen; speech starts from the current passage; Back/Next/speed all work one-handed.
4. Lock the phone mid-sentence; audio continues; lock-screen play/pause/skip work.
5. Unlock, force-quit the app, reopen, tap Continue: you land on the passage that was being read (±1 sentence).
6. Place a bookmark, quit, reopen, find it in Marks.
7. Tap the page margins (left, right, top): controls toggle everywhere, not only on the text.
8. Import a scanned PDF: you get the OCR explanation and an Open original button.

## Voice
Not built. A human-sounding, consistent voice means bundling a neural TTS model (e.g. Piper/Kokoro-class) and tuning pacing per sentence. That is a separate project after this build works.

## Cloud build (chosen path, iPhone)
Files added: `package.json`, `capacitor.config.json`, `scripts/prepare-www.mjs`, `.github/workflows/ios.yml`. `index.html` now uses the native speech plugin (category `playback`) when it runs inside the app, and the browser voice otherwise.
1. Put this folder in its own GitHub repo (the workflow only runs from a repo root). Pushing is your call.
2. Actions → ios → Run workflow. Green = it compiles for the simulator (still no phone install).
3. To install on your iPhone you need a paid Apple Developer account ($99/yr): create a signing certificate + provisioning profile, store them as GitHub secrets, and extend the workflow to archive and upload to TestFlight. I haven't written this part; it needs your account details.
4. Still open: lock-screen buttons (step 6 above), and verifying the plugin's `rate` scale and `category` option against its README.
