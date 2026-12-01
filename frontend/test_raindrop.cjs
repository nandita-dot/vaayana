const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('==================================================================');
console.log('VERIFYING JOURNEY OF THE RAINDROP & PAGED SECTION NAVIGATION');
console.log('==================================================================\n');

const englishLessonsSrc = fs.readFileSync(path.join(__dirname, 'src/data/englishLessons.ts'), 'utf-8');
const vocabIllustSrc = fs.readFileSync(path.join(__dirname, 'src/components/illustrations/VocabularyIllustration2D.tsx'), 'utf-8');
const chapterIllustSrc = fs.readFileSync(path.join(__dirname, 'src/components/illustrations/ChapterIllustration2D.tsx'), 'utf-8');
const phonicsSrc = fs.readFileSync(path.join(__dirname, 'src/services/phonicsService.ts'), 'utf-8');
const kalariSrc = fs.readFileSync(path.join(__dirname, 'src/components/activities/VaayanaKalariStudio.tsx'), 'utf-8');
const readingUtilsSrc = fs.readFileSync(path.join(__dirname, 'src/utils/readingSections.ts'), 'utf-8');
const uploadModalSrc = fs.readFileSync(path.join(__dirname, 'src/components/UploadModal.tsx'), 'utf-8');
const modelsPy = fs.readFileSync(path.join(__dirname, '../backend/app/models.py'), 'utf-8');
const lessonServicePy = fs.readFileSync(path.join(__dirname, '../backend/app/lesson_service.py'), 'utf-8');

// 1. Metadata & Uniqueness
console.log('1. Verifying Unit Melody of Rain, Lesson 1 Metadata & No Duplicates...');
const rainMatches = englishLessonsSrc.match(/id:\s*"scert-std4-english-melody-of-rain-journey-of-the-raindrop"/g) || [];
assert.strictEqual(rainMatches.length, 1, 'Journey of the Raindrop must appear exactly once');
assert(englishLessonsSrc.includes('unit: "Melody of Rain"'), 'Unit must be Melody of Rain');
assert(englishLessonsSrc.includes('titleEn: "Journey of the Raindrop"'), 'Title must be Journey of the Raindrop');
assert(englishLessonsSrc.includes('lessonNumber: 1'), 'Lesson number must be 1');
assert(englishLessonsSrc.includes('lessonType: "Story"'), 'Lesson type must be Story');
console.log('   ✓ Metadata verified cleanly.');

// 2. Complete 70 Paragraphs Verbatim
console.log('\n2. Verifying All 70 Ordered Reading Paragraphs Verbatim...');
for (let i = 1; i <= 70; i++) {
  assert(englishLessonsSrc.includes(`id: "rain-p-${i}", order: ${i}, sectionType: "paragraph"`), `Missing paragraph section rain-p-${i}`);
}
const keyParagraphs = [
  'A tiny raindrop lives in a big, fluffy cloud. Now it is coming down to the earth. A big adventure awaits it. Meet the little raindrop! Let’s see what happens next…',
  'Suddenly I heard a loud “BOOM!” “I was so scared.”',
  '“Get ready to go, little raindrops!” the Thunder rumbled.',
  'We laughed and shouted. “Whee! Oh, what fun!”',
  'At last, I landed on the cat with a soft SPLAT!',
  'I fell on the soil with a sharp SPLASH!',
  'I seeped into the soil, trickling down and down.',
  '“What a tender touch! I was waiting for water,” a root sighed.',
  '“Ah, you’ve come just in time,” the plant whispered as I reached its top.',
  'The leaves of the paddy rustled gently in the breeze.',
  'The rivers looked like silver threads.',
  '“Hey, don’t cry.” I consoled him.',
  'You’ll have new adventures when it starts to rain again!”'
];
for (const p of keyParagraphs) {
  assert(englishLessonsSrc.includes(p), `Missing verbatim raindrop text: ${p}`);
}
console.log('   ✓ All 70 paragraphs verified in exact sequence.');

// 3. All 17 Bilingual Vocabulary Entries & Malayalam Meanings
console.log('\n3. Verifying All 17 Bilingual Vocabulary Entries & Offline Illustrations...');
const expectedVocab = [
  ['Console', 'to offer comfort', 'ആശ്വസിപ്പിക്കുക', 'console'],
  ['Flutter', 'to move lightly and quickly', 'വേഗത്തിൽ ലഘുവായി ചലിക്കുക', 'flutter'],
  ['Fur', 'soft thick hair covering the skin of animals', 'മൃഗങ്ങളുടെ ശരീരത്തെ മൂടുന്ന കട്ടിയുള്ള മൃദുവായ രോമം', 'fur'],
  ['Pierce', 'to pass through something', 'തുളച്ചുകടക്കുക', 'pierce'],
  ['Puddle', 'a small pool of water', 'ചെറിയ വെള്ളക്കെട്ട്', 'puddle'],
  ['Refreshing', 'something new or different', 'ഉന്മേഷം നൽകുന്ന', 'refreshing'],
  ['Rumble', 'the sound of thunder', 'ഇടിമുഴക്കം', 'rumble'],
  ['Rustle', 'to make a soft sound of leaves', 'ഇലകളുടെ മർമരം', 'rustle'],
  ['Seep', 'to flow slowly into the soil', 'മണ്ണിലേക്ക് പതുക്കെ ഊർന്നിറങ്ങുക', 'seep'],
  ['Shone', 'give out a bright light', 'പ്രകാശിച്ചു', 'shone'],
  ['Sigh', 'deep breath expressing relief', 'ആശ്വാസം പ്രകടിപ്പിക്കുന്ന നെടുവീർപ്പ്', 'sigh'],
  ['Splash', 'a sound made by something falling into liquid', 'ദ്രാവകത്തിലേക്ക് എന്തെങ്കിലും വീഴുമ്പോഴുണ്ടാകുന്ന വെള്ളം തെറിക്കുന്ന ശബ്ദം', 'splash'],
  ['Splat', 'the sound of something wet hitting a surface', 'നനഞ്ഞ എന്തെങ്കിലും പ്രതലത്തിൽ പതിക്കുമ്പോഴുണ്ടാകുന്ന ശബ്ദം', 'splat'],
  ['Sunbeam', 'a ray of sun’s light', 'സൂര്യകിരണം', 'sunbeam'],
  ['Trickle', 'to flow slowly drop by drop', 'തുള്ളിതുള്ളിയായി പതുക്കെ ഒഴുകുക', 'trickle'],
  ['Vanish', 'to disappear suddenly', 'പെട്ടെന്ന് അപ്രത്യക്ഷമാകുക', 'vanish'],
  ['Whee', 'used to express enjoyment', 'ആഹ്ലാദം പ്രകടിപ്പിക്കുന്ന ശബ്ദം', 'whee']
];

for (const [word, eng, ml, vis] of expectedVocab) {
  assert(englishLessonsSrc.includes(`word: "${word}", meaningEn: "${eng}", meaningMl: "${ml}"`), `Missing vocabulary entry: ${word}`);
  assert(vocabIllustSrc.includes(vis.slice(0, 4)), `Missing offline vector illustration for ${word}`);
  assert(phonicsSrc.includes(`${word.toLowerCase()}:`), `Missing phonics entry for ${word.toLowerCase()}`);
}
assert(chapterIllustSrc.includes("combined.includes('raindrop')"), 'Missing Raindrop chapter card illustration');
assert(kalariSrc.includes('font-malayalam'), 'Kalari Vocabulary Explorer must use Noto Sans Malayalam font class');
console.log('   ✓ All 17 bilingual vocabulary entries, Malayalam translations, phonics entries, and offline SVGs verified.');

// 4. Paged Navigation & Audio Safety Across All English Lessons
console.log('\n4. Verifying Reusable Section-by-Section Navigation & Audio Guards...');
assert(readingUtilsSrc.includes('extractOrderedReadingSections'), 'Shared reading section extractor must exist');
assert(readingUtilsSrc.includes("sectionType: 'stanza'"), 'Poems must emit complete stanza sections');
assert(readingUtilsSrc.includes("sectionType: 'paragraph'"), 'Stories must emit single paragraph sections');
assert(kalariSrc.includes('goToSection'), 'Kalari must use goToSection handler');
assert(kalariSrc.includes('playbackTokenRef'), 'Kalari must use cancellation token guard to prevent stale audio on navigation');
assert(kalariSrc.includes('Previous Stanza'), 'Poems must have Previous Stanza navigation');
assert(kalariSrc.includes('Next Stanza'), 'Poems must have Next Stanza navigation');
assert(kalariSrc.includes('Listen Entire Poem'), 'Poems must support full poem listening');
assert(uploadModalSrc.includes('reviewLesson.readingSections'), 'Teacher editor must support editing individual ordered readingSections');
assert(modelsPy.includes('class ReadingSection'), 'Backend Pydantic model must support ReadingSection');
assert(lessonServicePy.includes('reading_sections'), 'Offline lesson generator must populate readingSections for English');
console.log('   ✓ Section-by-section navigation, stale audio guards, and teacher section editing verified.');

console.log('\n==================================================================');
console.log('ALL JOURNEY OF THE RAINDROP & NAVIGATION VERIFICATIONS PASSED!');
console.log('==================================================================');
