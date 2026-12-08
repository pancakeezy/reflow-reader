// Neural voice worker: runs Kokoro-82M (Apache-2.0) fully on-device via WASM. Model weights download once from Hugging Face and are cached by the browser.
import { KokoroTTS } from 'https://cdn.jsdelivr.net/npm/kokoro-js/+esm';
let tts = null, chain = Promise.resolve();
self.onmessage = e => {
  const m = e.data;
  chain = chain.then(async () => {
    try {
      if (m.t === 'load') {
        tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
          dtype: 'q8', device: 'wasm',
          progress_callback: p => postMessage({ t: 'prog', p }),
        });
        postMessage({ t: 'ready' });
      } else if (m.t === 'gen') {
        const t0 = performance.now();
        const a = await tts.generate(m.text, { voice: m.voice, speed: m.speed || 1 });
        postMessage({ t: 'audio', id: m.id, samples: a.audio, sr: a.sampling_rate, ms: performance.now() - t0 }, [a.audio.buffer]);
      }
    } catch (err) {
      postMessage({ t: 'err', id: m.id, msg: String((err && err.message) || err) });
    }
  });
};
