/**
 * VAAYANA Desktop — Bundled Offline TTS Manager (Piper TTS)
 *
 * Synthesizes high-clarity offline English and Malayalam speech to WAV buffers
 * using the standalone Piper binary and bundled ONNX voice models.
 *
 * Key guarantees:
 * - Zero internet or cloud dependencies.
 * - Zero system-wide package requirements on clean Ubuntu Linux or Windows.
 * - Resolves binary/library/model paths inside ASAR-excluded extraResources.
 * - Serializes warm worker synthesis per voice with automatic crash recovery.
 * - Cleans up temporary WAV files immediately after reading and kills workers on quit.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');

let electronApp = null;
try {
  electronApp = require('electron').app;
} catch {
  electronApp = null;
}

const VOICE_MODEL_FILES = {
  en: 'en_US-amy-low.onnx',
  ml: 'ml_IN-meera-medium.onnx'
};

const MALAYALAM_CHAR_RE = /[\u0D00-\u0D7F]/;
const MAX_CACHE_ENTRIES = 48;
const REQUEST_TIMEOUT_MS = 18000;

class TtsManager {
  constructor() {
    this.workers = new Map(); // voiceKey -> { proc, queue, busy, ... }
    this.cache = new Map();   // `${voiceKey}:${text}` -> { audioData, mimeType, voice, lang }
    this.reqCounter = 0;
    this.tempDir = path.join(os.tmpdir(), 'vaayana-tts');
    this.cleanTempDir();
  }

  /**
   * Ensure temp directory exists and purge any stale WAV files from earlier runs.
   */
  cleanTempDir() {
    try {
      fs.mkdirSync(this.tempDir, { recursive: true });
      for (const entry of fs.readdirSync(this.tempDir)) {
        try {
          fs.unlinkSync(path.join(this.tempDir, entry));
        } catch {
          // ignore locked/in-use files
        }
      }
    } catch {
      // non-fatal
    }
  }

  /**
   * Resolve base directory for Piper runtime and voices.
   */
  getPiperBaseDir() {
    if (process.env.VAAYANA_PIPER_DIR && fs.existsSync(process.env.VAAYANA_PIPER_DIR)) {
      return process.env.VAAYANA_PIPER_DIR;
    }

    if (electronApp && electronApp.isPackaged) {
      const packagedDir = path.join(process.resourcesPath, 'bin', 'piper');
      if (fs.existsSync(packagedDir)) {
        return packagedDir;
      }
    }

    return path.join(__dirname, 'bin', 'piper');
  }

  /**
   * Resolve executable, espeak-ng-data, and voice model paths cleanly.
   */
  getPaths() {
    const baseDir = this.getPiperBaseDir();
    const exeName = process.platform === 'win32' ? 'piper.exe' : 'piper';
    const exePath = path.join(baseDir, exeName);
    const espeakDataDir = path.join(baseDir, 'espeak-ng-data');
    const voicesDir = path.join(baseDir, 'voices');

    const voiceModels = {};
    for (const [key, filename] of Object.entries(VOICE_MODEL_FILES)) {
      const modelPath = path.join(voicesDir, filename);
      const configPath = `${modelPath}.json`;
      voiceModels[key] = {
        key,
        filename,
        modelPath,
        configPath,
        available: fs.existsSync(modelPath) && fs.existsSync(configPath)
      };
    }

    return {
      baseDir,
      exePath,
      espeakDataDir,
      voicesDir,
      hasBinary: fs.existsSync(exePath),
      hasEspeakData: fs.existsSync(path.join(espeakDataDir, 'phontab')),
      voiceModels
    };
  }

  /**
   * Return honest status of the bundled offline TTS engine.
   */
  getStatus() {
    const paths = this.getPaths();
    const enReady = paths.hasBinary && paths.hasEspeakData && Boolean(paths.voiceModels.en?.available);
    const mlReady = paths.hasBinary && paths.hasEspeakData && Boolean(paths.voiceModels.ml?.available);

    let reason = null;
    if (!paths.hasBinary) {
      reason = `Bundled Piper binary not found at ${paths.exePath}`;
    } else if (!paths.hasEspeakData) {
      reason = `Bundled espeak-ng-data not found at ${paths.espeakDataDir}`;
    } else if (!enReady && !mlReady) {
      reason = `No offline Piper ONNX voice models found in ${paths.voicesDir}`;
    }

    return {
      available: enReady || mlReady,
      engine: 'piper',
      voices: {
        en: enReady,
        ml: mlReady
      },
      baseDir: paths.baseDir,
      reason
    };
  }

  /**
   * Choose appropriate bundled voice ('en' or 'ml') for the requested language and text.
   */
  resolveVoiceKey(lang, text, paths) {
    const hasMlScript = MALAYALAM_CHAR_RE.test(text || '');
    const prefersMl = (lang || '').toLowerCase().startsWith('ml') || hasMlScript;

    if (prefersMl && paths.voiceModels.ml?.available) {
      return 'ml';
    }
    if (paths.voiceModels.en?.available) {
      return 'en';
    }
    if (paths.voiceModels.ml?.available) {
      return 'ml';
    }
    return null;
  }

  /**
   * Spawn or reuse the warm Piper worker for a given voice key.
   */
  getOrCreateWorker(voiceKey, paths) {
    const existing = this.workers.get(voiceKey);
    if (existing && existing.proc && !existing.proc.killed && existing.proc.exitCode === null) {
      return existing;
    }

    const modelInfo = paths.voiceModels[voiceKey];
    if (!modelInfo || !modelInfo.available) {
      throw new Error(`Offline voice model '${voiceKey}' is not bundled.`);
    }

    if (process.platform !== 'win32') {
      try {
        fs.chmodSync(paths.exePath, 0o755);
      } catch {
        // Ignore on read-only AppImage squashfs mounts
      }
    }

    const args = [
      '--model', modelInfo.modelPath,
      '--config', modelInfo.configPath,
      '--espeak_data', paths.espeakDataDir,
      '--json-input'
    ];

    const env = { ...process.env };
    if (process.platform !== 'win32') {
      env.LD_LIBRARY_PATH = env.LD_LIBRARY_PATH
        ? `${paths.baseDir}:${env.LD_LIBRARY_PATH}`
        : paths.baseDir;
    }

    const proc = spawn(paths.exePath, args, {
      cwd: paths.baseDir,
      env,
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true
    });

    const worker = {
      voiceKey,
      proc,
      queue: Promise.resolve(),
      lineBuffer: '',
      stderrTail: '',
      activeResolve: null,
      activeReject: null,
      activeTargetPath: null
    };

    proc.stdout.on('data', (chunk) => {
      worker.lineBuffer += chunk.toString('utf8');
      const lines = worker.lineBuffer.split(/\r?\n/);
      worker.lineBuffer = lines.pop() || '';

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || !worker.activeTargetPath) continue;
        if (path.resolve(line) === path.resolve(worker.activeTargetPath)) {
          const resolve = worker.activeResolve;
          worker.activeResolve = null;
          worker.activeReject = null;
          worker.activeTargetPath = null;
          if (resolve) resolve(line);
        }
      }
    });

    proc.stderr.on('data', (chunk) => {
      worker.stderrTail = (worker.stderrTail + chunk.toString('utf8')).slice(-1200);
    });

    proc.on('error', (err) => {
      const reject = worker.activeReject;
      worker.activeResolve = null;
      worker.activeReject = null;
      worker.activeTargetPath = null;
      if (this.workers.get(voiceKey) === worker) {
        this.workers.delete(voiceKey);
      }
      if (reject) reject(err);
    });

    proc.on('exit', (code, signal) => {
      const reject = worker.activeReject;
      worker.activeResolve = null;
      worker.activeReject = null;
      worker.activeTargetPath = null;
      if (this.workers.get(voiceKey) === worker) {
        this.workers.delete(voiceKey);
      }
      if (reject) {
        reject(new Error(`Piper worker '${voiceKey}' exited unexpectedly (code=${code}, signal=${signal}): ${worker.stderrTail}`));
      }
    });

    this.workers.set(voiceKey, worker);
    return worker;
  }

  /**
   * Run one serialized synthesis request against a warm Piper worker.
   */
  runOnWorker(voiceKey, text, paths) {
    const worker = this.getOrCreateWorker(voiceKey, paths);

    const task = worker.queue.then(() => new Promise((resolve, reject) => {
      if (!worker.proc || worker.proc.exitCode !== null || worker.proc.killed) {
        reject(new Error('Piper worker terminated before handling request.'));
        return;
      }

      fs.mkdirSync(this.tempDir, { recursive: true });
      const reqId = `${process.pid}-${++this.reqCounter}-${Date.now()}`;
      const tmpWav = path.join(this.tempDir, `vaayana-tts-${reqId}.wav`);

      let timer = null;
      const cleanup = () => {
        if (timer) {
          clearTimeout(timer);
          timer = null;
        }
      };

      worker.activeTargetPath = tmpWav;
      worker.activeResolve = () => {
        cleanup();
        try {
          if (!fs.existsSync(tmpWav)) {
            reject(new Error('Piper finished without creating output audio file.'));
            return;
          }
          const wavBuffer = fs.readFileSync(tmpWav);
          if (!wavBuffer || wavBuffer.length < 44) {
            reject(new Error('Generated WAV audio is empty.'));
            return;
          }
          resolve(wavBuffer);
        } catch (err) {
          reject(err);
        } finally {
          try {
            if (fs.existsSync(tmpWav)) fs.unlinkSync(tmpWav);
          } catch {
            // ignore unlink error
          }
        }
      };

      worker.activeReject = (err) => {
        cleanup();
        try {
          if (fs.existsSync(tmpWav)) fs.unlinkSync(tmpWav);
        } catch {
          // ignore
        }
        reject(err);
      };

      timer = setTimeout(() => {
        const rej = worker.activeReject;
        worker.activeResolve = null;
        worker.activeReject = null;
        worker.activeTargetPath = null;
        this.killWorker(voiceKey);
        if (rej) rej(new Error(`Offline TTS timed out after ${REQUEST_TIMEOUT_MS}ms`));
      }, REQUEST_TIMEOUT_MS);

      try {
        const payload = JSON.stringify({
          text,
          output_file: tmpWav
        }) + '\n';
        worker.proc.stdin.write(payload, 'utf8');
      } catch (err) {
        const rej = worker.activeReject;
        worker.activeResolve = null;
        worker.activeReject = null;
        worker.activeTargetPath = null;
        if (rej) rej(err);
      }
    }));

    // Keep queue moving even if one request rejects
    worker.queue = task.catch(() => {});
    return task;
  }

  /**
   * Synthesize spoken WAV bytes for text in English or Malayalam.
   */
  async synthesize(rawText, lang = 'en-US') {
    const cleanText = String(rawText || '')
      .replace(/[\r\n\t]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) {
      return { ok: false, error: 'Empty text provided for speech synthesis.' };
    }

    const paths = this.getPaths();
    if (!paths.hasBinary || !paths.hasEspeakData) {
      const status = this.getStatus();
      return { ok: false, error: status.reason || 'Bundled Piper TTS runtime unavailable.' };
    }

    const voiceKey = this.resolveVoiceKey(lang, cleanText, paths);
    if (!voiceKey) {
      return { ok: false, error: 'No matching offline voice model found for requested language.' };
    }

    const cacheKey = `${voiceKey}:${cleanText}`;
    if (this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey);
      // Refresh LRU insertion order
      this.cache.delete(cacheKey);
      this.cache.set(cacheKey, cached);
      return {
        ok: true,
        audioData: cached.audioData,
        mimeType: 'audio/wav',
        engine: 'piper',
        voice: cached.voice,
        lang: voiceKey,
        cached: true
      };
    }

    let wavBuffer;
    try {
      wavBuffer = await this.runOnWorker(voiceKey, cleanText, paths);
    } catch (firstErr) {
      // One automatic worker respawn retry on unexpected crash
      this.killWorker(voiceKey);
      try {
        wavBuffer = await this.runOnWorker(voiceKey, cleanText, paths);
      } catch (secondErr) {
        return {
          ok: false,
          error: secondErr?.message || firstErr?.message || 'Offline speech synthesis failed.'
        };
      }
    }

    const audioData = new Uint8Array(wavBuffer);
    const voiceName = VOICE_MODEL_FILES[voiceKey];

    if (cleanText.length <= 120) {
      if (this.cache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = this.cache.keys().next().value;
        this.cache.delete(oldestKey);
      }
      this.cache.set(cacheKey, {
        audioData,
        voice: voiceName
      });
    }

    return {
      ok: true,
      audioData,
      mimeType: 'audio/wav',
      engine: 'piper',
      voice: voiceName,
      lang: voiceKey,
      cached: false
    };
  }

  killWorker(voiceKey) {
    const worker = this.workers.get(voiceKey);
    if (!worker) return;
    this.workers.delete(voiceKey);
    try {
      worker.proc.stdin.end();
    } catch {
      // ignore
    }
    try {
      worker.proc.kill('SIGTERM');
    } catch {
      // ignore
    }
  }

  /**
   * Stop all warm Piper child processes and remove temporary audio files.
   */
  stop() {
    for (const key of Array.from(this.workers.keys())) {
      this.killWorker(key);
    }
    this.cleanTempDir();
  }
}

module.exports = new TtsManager();
module.exports.TtsManager = TtsManager;
