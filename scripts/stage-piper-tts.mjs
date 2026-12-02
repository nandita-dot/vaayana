#!/usr/bin/env node
/**
 * Stages standalone offline Piper TTS binary, shared libraries, espeak-ng-data,
 * English + Malayalam ONNX voice models, and third-party license notices into
 * electron/bin/piper/.
 *
 * Safe to run repeatedly (skips already verified files unless --force is passed).
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PIPER_DIR = path.join(ROOT_DIR, 'electron', 'bin', 'piper');
const VOICES_DIR = path.join(PIPER_DIR, 'voices');
const LICENSES_DIR = path.join(PIPER_DIR, 'licenses');
const ROOT_NOTICE_PATH = path.join(ROOT_DIR, 'THIRD_PARTY_LICENSES.txt');

const args = process.argv.slice(2);
const force = args.includes('--force');
const platformArg = args.find((a) => a.startsWith('--platform='));
const targetPlatform = platformArg ? platformArg.split('=')[1] : process.platform;

const PIPER_VERSION = '2023.11.14-2';
const BINARY_ASSETS = {
  win32: {
    url: `https://github.com/rhasspy/piper/releases/download/${PIPER_VERSION}/piper_windows_amd64.zip`,
    archiveName: 'piper_windows_amd64.zip',
    exeName: 'piper.exe',
    requiredEntries: [
      'piper.exe',
      'onnxruntime.dll',
      'onnxruntime_providers_shared.dll',
      'espeak-ng.dll',
      'piper_phonemize.dll',
      path.join('espeak-ng-data', 'phontab'),
    ],
  },
  linux: {
    url: `https://github.com/rhasspy/piper/releases/download/${PIPER_VERSION}/piper_linux_x86_64.tar.gz`,
    archiveName: 'piper_linux_x86_64.tar.gz',
    exeName: 'piper',
    requiredEntries: [
      'piper',
      'piper_phonemize',
      'espeak-ng',
      'libpiper_phonemize.so.1',
      'libpiper_phonemize.so.1.2.0',
      'libonnxruntime.so.1.14.1',
      'libespeak-ng.so.1',
      'libespeak-ng.so.1.52.0.1',
      path.join('espeak-ng-data', 'phontab'),
    ],
  },
};

const VOICE_FILES = [
  {
    name: 'en_US-amy-low.onnx',
    url: 'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/amy/low/en_US-amy-low.onnx?download=true',
    minBytes: 60_000_000,
    md5: '3c3f6a6ec605f3a59763256d3b2db012',
  },
  {
    name: 'en_US-amy-low.onnx.json',
    url: 'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/amy/low/en_US-amy-low.onnx.json?download=true',
    minBytes: 3_000,
    md5: '85a339b51379b13bbbb0784382ca75bc',
  },
  {
    name: 'ml_IN-meera-medium.onnx',
    url: 'https://huggingface.co/rhasspy/piper-voices/resolve/main/ml/ml_IN/meera/medium/ml_IN-meera-medium.onnx?download=true',
    minBytes: 60_000_000,
    md5: '3eb7b05d25c1551f7a7cec1e1c153b1f',
  },
  {
    name: 'ml_IN-meera-medium.onnx.json',
    url: 'https://huggingface.co/rhasspy/piper-voices/resolve/main/ml/ml_IN/meera/medium/ml_IN-meera-medium.onnx.json?download=true',
    minBytes: 3_000,
    md5: '64c2eee28c62e3a072ccc2ea3d812748',
  },
];

const UPSTREAM_LICENSE_FILES = [
  {
    name: 'piper-LICENSE.md',
    url: `https://raw.githubusercontent.com/rhasspy/piper/${PIPER_VERSION}/LICENSE.md`,
    minBytes: 500,
  },
  {
    name: 'onnxruntime-LICENSE.txt',
    url: 'https://raw.githubusercontent.com/microsoft/onnxruntime/v1.14.1/LICENSE',
    minBytes: 500,
  },
  {
    name: 'espeak-ng-COPYING.txt',
    url: 'https://raw.githubusercontent.com/espeak-ng/espeak-ng/master/COPYING',
    minBytes: 10_000,
  },
  {
    name: 'en_US-amy-low.MODEL_CARD.txt',
    url: 'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/amy/low/MODEL_CARD?download=true',
    minBytes: 100,
  },
  {
    name: 'ml_IN-meera-medium.MODEL_CARD.txt',
    url: 'https://huggingface.co/rhasspy/piper-voices/resolve/main/ml/ml_IN/meera/medium/MODEL_CARD?download=true',
    minBytes: 100,
  },
];

function computeMd5(filePath) {
  const hash = crypto.createHash('md5');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

async function downloadFile(url, destPath, minBytes = 100, expectedMd5 = null) {
  console.log(`[stage-piper-tts] Downloading ${path.basename(destPath)}...`);
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${url}`);
  }
  const arrayBuf = await res.arrayBuffer();
  const buf = Buffer.from(arrayBuf);
  if (buf.length < minBytes) {
    throw new Error(`Downloaded ${destPath} is unexpectedly small (${buf.length} bytes < ${minBytes})`);
  }
  if (expectedMd5) {
    const actualMd5 = crypto.createHash('md5').update(buf).digest('hex');
    if (actualMd5 !== expectedMd5) {
      throw new Error(`MD5 mismatch for ${path.basename(destPath)}: expected ${expectedMd5}, got ${actualMd5}`);
    }
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, buf);
  console.log(`[stage-piper-tts] Saved ${path.basename(destPath)} (${(buf.length / (1024 * 1024)).toFixed(2)} MB)`);
}

function clearStaleRuntimeEntries(baseDir) {
  if (!fs.existsSync(baseDir)) return;
  for (const entry of fs.readdirSync(baseDir)) {
    if (entry === 'voices' || entry === 'licenses') continue;
    fs.rmSync(path.join(baseDir, entry), { recursive: true, force: true });
  }
}

function copyRecursive(src, dest) {
  const symlinks = [];

  function copyFilesAndDirs(currentSrc, currentDest) {
    const stat = fs.lstatSync(currentSrc);
    if (stat.isSymbolicLink()) {
      symlinks.push({ src: currentSrc, dest: currentDest });
      return;
    }
    if (stat.isDirectory()) {
      fs.mkdirSync(currentDest, { recursive: true });
      for (const entry of fs.readdirSync(currentSrc)) {
        copyFilesAndDirs(path.join(currentSrc, entry), path.join(currentDest, entry));
      }
      return;
    }
    fs.copyFileSync(currentSrc, currentDest);
  }

  copyFilesAndDirs(src, dest);

  for (const link of symlinks) {
    const linkTarget = fs.readlinkSync(link.src);
    try {
      fs.unlinkSync(link.dest);
    } catch {
      // ignore if destination does not exist
    }
    fs.symlinkSync(linkTarget, link.dest);
  }
}

function normalizeLinuxPermissions(baseDir) {
  const executableNames = new Set(['piper', 'piper_phonemize', 'espeak-ng']);

  function walk(dirPath, isRoot = false) {
    for (const entry of fs.readdirSync(dirPath)) {
      const fullPath = path.join(dirPath, entry);
      const stat = fs.lstatSync(fullPath);
      if (stat.isSymbolicLink()) continue;
      if (stat.isDirectory()) {
        fs.chmodSync(fullPath, 0o755);
        walk(fullPath, false);
        continue;
      }
      if (isRoot && (executableNames.has(entry) || entry.includes('.so'))) {
        fs.chmodSync(fullPath, 0o755);
      } else {
        fs.chmodSync(fullPath, 0o644);
      }
    }
  }

  fs.chmodSync(baseDir, 0o755);
  walk(baseDir, true);
}

function hasAllRequiredRuntimeEntries(asset) {
  return asset.requiredEntries.every((relPath) => fs.existsSync(path.join(PIPER_DIR, relPath)));
}

async function stageBinary() {
  const asset = BINARY_ASSETS[targetPlatform];
  if (!asset) {
    throw new Error(`Unsupported target platform for Piper binary staging: '${targetPlatform}'. Use 'linux' or 'win32'.`);
  }

  fs.mkdirSync(PIPER_DIR, { recursive: true });
  const targetExe = path.join(PIPER_DIR, asset.exeName);

  if (!force && hasAllRequiredRuntimeEntries(asset)) {
    if (targetPlatform === 'linux' && process.platform !== 'win32') {
      normalizeLinuxPermissions(PIPER_DIR);
    }
    console.log(`[stage-piper-tts] Piper runtime already staged at ${targetExe}`);
    return;
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vaayana-piper-'));
  const archivePath = path.join(tmpDir, asset.archiveName);
  const extractDir = path.join(tmpDir, 'extracted');
  fs.mkdirSync(extractDir, { recursive: true });

  try {
    await downloadFile(asset.url, archivePath, 5_000_000);
    clearStaleRuntimeEntries(PIPER_DIR);

    if (asset.archiveName.endsWith('.zip')) {
      execFileSync(
        'powershell.exe',
        ['-NoProfile', '-Command', `Expand-Archive -Path '${archivePath}' -DestinationPath '${extractDir}' -Force`],
        { stdio: 'inherit' }
      );
      const nestedPiperDir = path.join(extractDir, 'piper');
      const sourceRoot = fs.existsSync(nestedPiperDir) ? nestedPiperDir : extractDir;
      copyRecursive(sourceRoot, PIPER_DIR);
    } else if (process.platform !== 'win32') {
      execFileSync('tar', ['-xzf', archivePath, '--strip-components=1', '-C', PIPER_DIR], { stdio: 'inherit' });
    } else {
      execFileSync('tar', ['-xzf', archivePath, '-C', extractDir], { stdio: 'inherit' });
      const nestedPiperDir = path.join(extractDir, 'piper');
      const sourceRoot = fs.existsSync(nestedPiperDir) ? nestedPiperDir : extractDir;
      copyRecursive(sourceRoot, PIPER_DIR);
    }

    if (targetPlatform === 'linux' && process.platform !== 'win32') {
      normalizeLinuxPermissions(PIPER_DIR);
    }

    console.log(`[stage-piper-tts] Staged Piper runtime for ${targetPlatform} -> ${PIPER_DIR}`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function stageVoices() {
  fs.mkdirSync(VOICES_DIR, { recursive: true });
  for (const voice of VOICE_FILES) {
    const destPath = path.join(VOICES_DIR, voice.name);
    if (!force && fs.existsSync(destPath) && fs.statSync(destPath).size >= voice.minBytes) {
      if (!voice.md5 || computeMd5(destPath) === voice.md5) {
        console.log(`[stage-piper-tts] Voice already staged and verified: ${voice.name}`);
        continue;
      }
      console.warn(`[stage-piper-tts] Hash mismatch for cached ${voice.name}; re-downloading...`);
    }
    await downloadFile(voice.url, destPath, voice.minBytes, voice.md5);
  }
}

async function stageLicenses() {
  if (!fs.existsSync(ROOT_NOTICE_PATH)) {
    throw new Error(`Missing required root notice file: ${ROOT_NOTICE_PATH}`);
  }
  fs.copyFileSync(ROOT_NOTICE_PATH, path.join(PIPER_DIR, 'THIRD_PARTY_LICENSES.txt'));

  fs.mkdirSync(LICENSES_DIR, { recursive: true });
  for (const item of UPSTREAM_LICENSE_FILES) {
    const destPath = path.join(LICENSES_DIR, item.name);
    if (!force && fs.existsSync(destPath) && fs.statSync(destPath).size >= item.minBytes) {
      continue;
    }
    await downloadFile(item.url, destPath, item.minBytes);
  }
}

function verifyStaging() {
  const asset = BINARY_ASSETS[targetPlatform];
  for (const relPath of asset.requiredEntries) {
    const fullPath = path.join(PIPER_DIR, relPath);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Verification failed: missing required runtime entry '${relPath}' in ${PIPER_DIR}`);
    }
  }

  for (const voice of VOICE_FILES) {
    const fullPath = path.join(VOICES_DIR, voice.name);
    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).size < voice.minBytes) {
      throw new Error(`Verification failed: missing or invalid voice file '${voice.name}'`);
    }
    if (voice.md5 && computeMd5(fullPath) !== voice.md5) {
      throw new Error(`Verification failed: checksum mismatch for '${voice.name}'`);
    }
  }

  const noticeDest = path.join(PIPER_DIR, 'THIRD_PARTY_LICENSES.txt');
  if (!fs.existsSync(noticeDest)) {
    throw new Error(`Verification failed: missing THIRD_PARTY_LICENSES.txt in ${PIPER_DIR}`);
  }

  for (const item of UPSTREAM_LICENSE_FILES) {
    const licPath = path.join(LICENSES_DIR, item.name);
    if (!fs.existsSync(licPath) || fs.statSync(licPath).size < item.minBytes) {
      throw new Error(`Verification failed: missing upstream license notice '${item.name}'`);
    }
  }

  if (targetPlatform === 'linux' && process.platform !== 'win32') {
    fs.accessSync(path.join(PIPER_DIR, 'piper'), fs.constants.X_OK);
  }

  console.log(`[stage-piper-tts] Verified all ${targetPlatform} runtime files, ONNX voices, and license notices.`);
}

(async () => {
  try {
    await stageBinary();
    await stageVoices();
    await stageLicenses();
    verifyStaging();
    console.log('[stage-piper-tts] Offline Piper TTS staging complete.');
  } catch (err) {
    console.error('[stage-piper-tts] Failed:', err.message || err);
    process.exit(1);
  }
})();
