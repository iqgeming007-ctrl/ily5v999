ILY@5v999 - offline neural voice assets (Piper)
================================================

These files are loaded on demand by assets/js/piper-engine.js (Web Worker
assets/js/piper-worker.js -> assets/js/piper-core.js). Everything runs locally;
the app never downloads anything at runtime. See ../NOTICE.txt for licences.

Files and upstream sources
--------------------------
ort-wasm-simd.wasm
    ONNX Runtime Web 1.18.0 (single-threaded SIMD WebAssembly build), MIT.
    https://www.npmjs.com/package/onnxruntime-web/v/1.18.0
    (dist/ort-wasm-simd.wasm)

piper_phonemize.wasm, piper_phonemize.data, and the piper_phonemize.js glue
embedded at the top of assets/js/piper-core.js
    piper-phonemize compiled to WebAssembly (includes eSpeak NG 1.52.1 + data,
    GPL-3.0-or-later), taken from @diffusionstudio/piper-wasm 1.0.0 (MIT).
    https://www.npmjs.com/package/@diffusionstudio/piper-wasm/v/1.0.0

ar_JO-kareem-medium.onnx  (63.2 MB), ar_JO-kareem-medium.onnx.json
    Piper voice: Arabic (Jordan), speaker "kareem", medium, 22.05 kHz.
    https://huggingface.co/rhasspy/piper-voices/tree/main/ar/ar_JO/kareem/medium
    Used for Arabic (ar) and Moroccan Darija (ma) - same Arabic-script model.
    Dataset: https://github.com/AliMokhammad/arabicttstrain/ ("License: See URL")

fr_FR-siwis-medium.onnx   (63.2 MB), fr_FR-siwis-medium.onnx.json
    Piper voice: French (France), speaker "siwis", medium, 22.05 kHz, CC-BY 4.0.
    https://huggingface.co/rhasspy/piper-voices/tree/main/fr/fr_FR/siwis/medium
    Dataset: https://datashare.is.ed.ac.uk/handle/10283/2353

English (en) is read with the Windows system voice (Web Speech API); the
embedded eSpeak voice is kept only as a last-resort fallback.

Inference settings: noise_scale 0.5, noise_w 0.333, length_scale 1.0 (speed
buttons scale length_scale = 1 / rate).
