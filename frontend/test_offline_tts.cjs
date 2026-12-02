/**
 * Automated Verification Suite for Offline Bundled Piper TTS & Desktop Integration
 * Verifies English passages, individual words, syllables, Malayalam narration,
 * temp-file cleanup, process shutdown, ASAR exclusions, and frontend decoupling.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const os = require('os');

const rootDir = path.resolve(__dirname, '..');
const ttsManagerPath = path.join(rootDir, 'electron', 'tts-manager.cjs');
const ttsServicePath = path.join(__dirname, 'src', 'services', 'ttsService.ts');
const phonicsPath = path.join(__dirname, 'src', 'services', 'phonicsService.ts');
const kalariPath = path.join(__dirname, 'src', 'components', 'activities', 'VaayanaKalariStudio.tsx');
const slideViewPath = path.join(__dirname, 'src', 'components', 'InteractiveSlideView.tsx');
const controlsPath = path.join(__dirname, 'src', 'components', 'SmartboardControls.tsx');
const pkgPath = path.join(rootDir, 'package.json');
const mainCjsPath = path.join(rootDir, 'electron', 'main.cjs');
const stageScriptPath = path.join(rootDir, 'scripts', 'stage-piper-tts.mjs');
const noticesPath = path.join(rootDir, 'THIRD_PARTY_LICENSES.txt');
const ciWorkflowPath = path.join(rootDir, '.github', 'workflows', 'build-ubuntu-appimage.yml');
const releaseWorkflowPath = path.join(rootDir, '.github', 'workflows', 'release.yml');

async function runTests() {
  console.log('==================================================================');
  console.log('TESTING OFFLINE BUNDLED SPEECH & PRONUNCIATION AUDIO (PIPER TTS)');
  console.log('==================================================================');

  // 1. Verify frontend speech modules use unified ttsService without raw Chromium speechSynthesis dependency
  console.log('\n1. Verifying frontend speech unification & online-free guarantees...');
  const ttsServiceSrc = fs.readFileSync(ttsServicePath, 'utf8');
  const phonicsSrc = fs.readFileSync(phonicsPath, 'utf8');
  const kalariSrc = fs.readFileSync(kalariPath, 'utf8');
  const slideViewSrc = fs.readFileSync(slideViewPath, 'utf8');
  const controlsSrc = fs.readFileSync(controlsPath, 'utf8');

  assert(ttsServiceSrc.includes('synthesizeSpeech'), 'ttsService must integrate Electron Piper IPC');
  assert(ttsServiceSrc.includes('getUsableBrowserVoices'), 'ttsService must verify usable browser voices instead of faking speech');
  assert(!ttsServiceSrc.includes('https://') && !ttsServiceSrc.includes('http://'), 'ttsService must contain zero cloud URLs');
  assert(phonicsSrc.includes('ttsService.speak'), 'phonicsService must delegate pronunciation to ttsService');
  assert(!phonicsSrc.includes('SpeechSynthesisUtterance'), 'phonicsService must not call SpeechSynthesisUtterance directly');
  assert(!kalariSrc.includes('SpeechSynthesisUtterance'), 'VaayanaKalariStudio must not depend directly on SpeechSynthesisUtterance');
  assert(!slideViewSrc.includes('SpeechSynthesisUtterance'), 'InteractiveSlideView must not depend directly on SpeechSynthesisUtterance');
  assert(!controlsSrc.includes('SpeechSynthesisUtterance'), 'SmartboardControls must not depend directly on SpeechSynthesisUtterance');
  assert(kalariSrc.includes('MediaRecorder') && kalariSrc.includes('ttsService.stop'), 'Recording and TTS stop lifecycle remain cleanly integrated');
  console.log('   ✓ All frontend speech callers unified through offline ttsService.');

  // 2. Verify Packaging, Production Cleanup, Licensing & Linux Release Configuration
  console.log('\n2. Verifying Electron packaging, Linux CI/release workflows, and notices...');
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const mainSrc = fs.readFileSync(mainCjsPath, 'utf8');
  const stageSrc = fs.readFileSync(stageScriptPath, 'utf8');
  const noticesSrc = fs.readFileSync(noticesPath, 'utf8');
  const ciSrc = fs.readFileSync(ciWorkflowPath, 'utf8');
  const releaseSrc = fs.readFileSync(releaseWorkflowPath, 'utf8');

  assert(!mainSrc.includes('VAAYANA_CDP_PORT') && !mainSrc.includes('remote-debugging-port'),
    'electron/main.cjs must not retain test-only CDP remote debugging switches');
  assert(pkg.build.files.includes('!electron/bin/**/*'), 'electron/bin must be excluded from ASAR packaging');
  const linuxTargets = (pkg.build.linux.target || []).map((t) => (typeof t === 'string' ? t : t.target));
  assert(linuxTargets.includes('AppImage') && linuxTargets.includes('deb'),
    'Linux targets must include both AppImage and deb');
  const linuxExtras = pkg.build.linux.extraResources.map((e) => `${e.from}->${e.to}`);
  assert(linuxExtras.includes('electron/bin/piper->bin/piper'), 'Linux extraResources must bundle electron/bin/piper');
  assert(linuxExtras.includes('THIRD_PARTY_LICENSES.txt->THIRD_PARTY_LICENSES.txt'),
    'Linux extraResources must bundle THIRD_PARTY_LICENSES.txt');
  assert(ciSrc.includes('stage-piper-tts.mjs --platform=linux'),
    'Ubuntu AppImage CI workflow must stage Linux Piper binary & voices');
  assert(releaseSrc.includes('stage-piper-tts.mjs --platform=linux') && releaseSrc.includes('espeak-ng-COPYING.txt'),
    'Release workflow must stage and verify Linux Piper binary, voices, and license notices');
  assert(stageSrc.includes('verifyStaging') && stageSrc.includes('libonnxruntime.so.1.14.1'),
    'stage-piper-tts.mjs must verify required Linux shared libraries and licenses');
  assert(noticesSrc.includes('GPL-3.0') && noticesSrc.includes('CC-BY-SA-4.0') && noticesSrc.includes('Indic-TTS'),
    'THIRD_PARTY_LICENSES.txt must document GPL-3.0, CC-BY-SA-4.0, and Indic-TTS attribution');
  console.log('   ✓ Production cleanup, ASAR exclusions, deb/AppImage targets, workflows, and license notices verified.');

  // 3. Verify Runtime Bundled Piper TTS Synthesis (English passage, word, syllable, Malayalam)
  console.log('\n3. Verifying real offline Piper WAV synthesis & temp-file cleanup...');
  const ttsManager = require(ttsManagerPath);
  const status = ttsManager.getStatus();
  assert(status.available === true, `Expected bundled Piper TTS to be available, got reason: ${status.reason}`);
  assert(status.voices.en === true, 'English voice model (en_US-amy-low.onnx) must be staged');
  assert(status.voices.ml === true, 'Malayalam voice model (ml_IN-meera-medium.onnx) must be staged');

  const verifyWav = (res, label) => {
    assert(res && res.ok === true, `${label} synthesis failed: ${res?.error}`);
    assert(res.engine === 'piper', `${label} should use piper engine`);
    assert(res.audioData && res.audioData.length > 44, `${label} WAV buffer too small`);
    const header = Buffer.from(res.audioData.slice(0, 4)).toString('ascii');
    assert(header === 'RIFF', `${label} output must start with RIFF WAV header, got '${header}'`);
  };

  try {
    // Complete English passage
    const passageRes = await ttsManager.synthesize(
      'A tiny raindrop lives in a big, fluffy cloud. Now he is ready to fall and refresh the thirsty earth.',
      'en-US'
    );
    verifyWav(passageRes, 'English passage');
    console.log(`   ✓ Complete English passage synthesized (${passageRes.audioData.length} WAV bytes).`);

    // Individual English word & LRU cache check
    const wordRes1 = await ttsManager.synthesize('proclamation', 'en-US');
    verifyWav(wordRes1, 'English word');
    const wordRes2 = await ttsManager.synthesize('proclamation', 'en-US');
    verifyWav(wordRes2, 'English word cached');
    assert(wordRes2.cached === true, 'Repeated word pronunciation should hit in-memory cache');
    console.log(`   ✓ Individual English word synthesized & cached (${wordRes1.audioData.length} WAV bytes).`);

    // Syllable pronunciation
    const sylRes = await ttsManager.synthesize('cla', 'en-US');
    verifyWav(sylRes, 'English syllable');
    console.log(`   ✓ English syllable synthesized (${sylRes.audioData.length} WAV bytes).`);

    // Malayalam narration
    const mlRes = await ttsManager.synthesize('നമസ്കാരം കുട്ടികളേ, ഇന്നത്തെ പാഠം പഠിക്കാം.', 'ml-IN');
    verifyWav(mlRes, 'Malayalam narration');
    assert(mlRes.lang === 'ml', 'Malayalam text must route to Malayalam voice');
    console.log(`   ✓ Malayalam passage synthesized via ${mlRes.voice} (${mlRes.audioData.length} WAV bytes).`);

    // Verify zero stale temp WAV files remain after synthesis
    const tempDir = path.join(os.tmpdir(), 'vaayana-tts');
    const leftover = fs.existsSync(tempDir) ? fs.readdirSync(tempDir) : [];
    assert(leftover.length === 0, `Expected 0 leftover temp WAV files in ${tempDir}, found ${leftover.join(', ')}`);
    console.log('   ✓ Verified zero leftover temporary WAV files after synthesis.');
  } finally {
    ttsManager.stop();
  }

  console.log('\n==================================================================');
  console.log('ALL OFFLINE BUNDLED TTS VERIFICATION CHECKS PASSED!');
  console.log('==================================================================');
}

runTests().catch((err) => {
  console.error('\nTEST FAILED:', err);
  process.exit(1);
});
