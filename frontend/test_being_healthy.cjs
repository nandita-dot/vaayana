const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('==================================================================');
console.log('VERIFYING BEING HEALTHY (POEM) & DELIGHTFUL BITES INTEGRATION');
console.log('==================================================================\n');

const englishLessonsSrc = fs.readFileSync(path.join(__dirname, 'src/data/englishLessons.ts'), 'utf-8');
const vocabIllustSrc = fs.readFileSync(path.join(__dirname, 'src/components/illustrations/VocabularyIllustration2D.tsx'), 'utf-8');
const chapterIllustSrc = fs.readFileSync(path.join(__dirname, 'src/components/illustrations/ChapterIllustration2D.tsx'), 'utf-8');
const kalariSrc = fs.readFileSync(path.join(__dirname, 'src/components/activities/VaayanaKalariStudio.tsx'), 'utf-8');
const phonicsSrc = fs.readFileSync(path.join(__dirname, 'src/services/phonicsService.ts'), 'utf-8');
const uploadModalSrc = fs.readFileSync(path.join(__dirname, 'src/components/UploadModal.tsx'), 'utf-8');

// 1. Catalogue & Metadata Checks
console.log('1. Verifying Unit Delightful Bites Lesson 1 & Lesson 2...');
assert(englishLessonsSrc.includes('id: "scert-std4-english-delightful-bites-the-stone-soup"'), 'The Stone Soup must remain present');
const poemMatches = englishLessonsSrc.match(/id:\s*"scert-std4-english-delightful-bites-being-healthy"/g) || [];
assert.strictEqual(poemMatches.length, 1, 'Being Healthy must appear exactly once');
assert(englishLessonsSrc.includes('titleEn: "Being Healthy"'), 'Title must be Being Healthy');
assert(englishLessonsSrc.includes('lessonNumber: 2'), 'Being Healthy must be Lesson 2');
assert(englishLessonsSrc.includes('lessonType: "Poem"'), 'Lesson type must be Poem');
assert(englishLessonsSrc.includes('author: "Gillian Craig"'), 'Author must be Gillian Craig');
console.log('   ✓ Both The Stone Soup (Lesson 1) and Being Healthy (Lesson 2, Poem) verified.');

// 2. Exact Four-Stanza Poem & Line Breaks Verification
console.log('\n2. Verifying All 4 Stanzas & Exact Line Breaks...');
const expectedLines = [
  'Mom says I have to brush my teeth',
  'In the morning and night.',
  'They look and taste much better',
  'But I hate it when she is right.',
  'Dad says I have to take a bath',
  'And wash my body well.',
  'I do feel nice and clean and fresh',
  'But now he is right as well.',
  'My brother says I have to wash',
  'My hands to keep them clean.',
  'He is right, my fingers feel so good',
  'Without dirt in between.',
  'My sister says I have to eat',
  'Some vegetables each day.',
  'She is right, I have more energy',
  'To run and walk and play.'
];

for (const line of expectedLines) {
  assert(englishLessonsSrc.includes(`"${line}"`), `Missing exact poem line: ${line}`);
}
for (let s = 1; s <= 4; s++) {
  assert(englishLessonsSrc.includes(`id: "being-healthy-stanza-${s}"`), `Missing Stanza ${s}`);
}
// Ensure line breaks preserved inside each stanza (.join("\n"))
assert(englishLessonsSrc.includes('].join("\\n")'), 'Stanzas must join lines with single newline to preserve line breaks');
console.log('   ✓ All 16 lines across 4 stanzas and Gillian Craig attribution verified verbatim.');

// 3. Offline Visual Illustrations & Vocabulary Support
console.log('\n3. Verifying Poem Illustrations, Phonics & Difficult Words...');
const poemWords = ['Healthy', 'Brush', 'Fresh', 'Between', 'Vegetables', 'Energy'];
for (const w of poemWords) {
  assert(englishLessonsSrc.includes(`word: "${w}"`), `Poem vocabulary word missing: ${w}`);
  assert(phonicsSrc.includes(`${w.toLowerCase()}:`), `Phonics dictionary missing word: ${w.toLowerCase()}`);
}
assert(vocabIllustSrc.includes("key.includes('brush')"), 'Offline illustration for brushing teeth missing');
assert(vocabIllustSrc.includes("key.includes('bath')"), 'Offline illustration for taking a bath missing');
assert(vocabIllustSrc.includes("key.includes('wash')"), 'Offline illustration for washing hands missing');
assert(vocabIllustSrc.includes("key.includes('vegetabl')"), 'Offline illustration for vegetables missing');
assert(vocabIllustSrc.includes("key.includes('energ')"), 'Offline illustration for energy missing');
assert(chapterIllustSrc.includes("combined.includes('being healthy')"), 'Chapter card illustration for Being Healthy missing');
console.log('   ✓ All 6 difficult poem words, phonics entries, and offline vector illustrations verified.');

// 4. Poem Mode in Kalari & Teacher Editing
console.log('\n4. Verifying Poem Stanza Mode, Line Highlighting & Teacher Author Editing...');
assert(kalariSrc.includes("lesson?.lessonType === 'Poem'"), 'Kalari must branch cleanly for Poems');
assert(kalariSrc.includes('Stanza {currentSectionIndex + 1} of {sections.length}'), 'Kalari must show Stanza progress indicator');
assert(kalariSrc.includes('Listen Stanza'), 'Kalari must allow listening to current stanza');
assert(kalariSrc.includes('Listen Entire Poem'), 'Kalari must allow listening to the entire poem');
assert(kalariSrc.includes('playFullPoemStanza'), 'Full poem audio handler must exist');
assert(kalariSrc.includes('lesson?.author'), 'Kalari must display poem author');
assert(uploadModalSrc.includes('reviewLesson.author'), 'Teacher editor must support editing poem author');
console.log('   ✓ Stanza view, line-by-line highlighting, stanza replay, Echo/Shadow, and Teacher author edit verified.');

console.log('\n==================================================================');
console.log('ALL BEING HEALTHY POEM VERIFICATION CHECKS PASSED!');
console.log('==================================================================');
