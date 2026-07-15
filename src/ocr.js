// On-device OCR via Tesseract.js, self-hosted under vendor/tesseract/ so it
// works fully offline after first use (no server, no per-request network
// call). The main tesseract.min.js script is a UMD bundle, not an ES module,
// so it's injected as a classic <script> tag lazily, only when OCR is
// actually invoked, and reads off window.Tesseract.

// Resolved to an absolute URL up front: the worker is spawned from a blob:
// URL (no meaningful base of its own), so relative paths fail to resolve
// once we're inside it — every path handed to createWorker must be absolute.
const VENDOR_PATH = new URL('../vendor/tesseract', import.meta.url).href;

let scriptLoadPromise = null;

function loadTesseractScript() {
  if (window.Tesseract) return Promise.resolve();
  if (scriptLoadPromise) return scriptLoadPromise;
  scriptLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${VENDOR_PATH}/tesseract.min.js`;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load the OCR engine.'));
    document.head.appendChild(script);
  });
  return scriptLoadPromise;
}

export function isOcrSupported() {
  return typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined';
}

export async function recognizeText(imageSource, onProgress) {
  if (!isOcrSupported()) throw new Error('OCR is not supported on this device.');
  await loadTesseractScript();

  const worker = await window.Tesseract.createWorker('eng', 1, {
    workerPath: `${VENDOR_PATH}/worker.min.js`,
    corePath: `${VENDOR_PATH}/tesseract-core-simd-lstm.wasm.js`,
    langPath: `${VENDOR_PATH}/lang`,
    gzip: true,
    logger: (m) => {
      if (onProgress) onProgress(m);
    },
  });

  try {
    const { data } = await worker.recognize(imageSource);
    return (data.text || '').trim();
  } finally {
    await worker.terminate();
  }
}
