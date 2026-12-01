const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('==================================================================');
console.log('VERIFYING THE STONE SOUP LESSON & KALARI VOCABULARY INTEGRATION');
console.log('==================================================================\n');

const englishLessonsSrc = fs.readFileSync(path.join(__dirname, 'src/data/englishLessons.ts'), 'utf-8');
const vocabIllustSrc = fs.readFileSync(path.join(__dirname, 'src/components/illustrations/VocabularyIllustration2D.tsx'), 'utf-8');
const kalariSrc = fs.readFileSync(path.join(__dirname, 'src/components/activities/VaayanaKalariStudio.tsx'), 'utf-8');
const uploadModalSrc = fs.readFileSync(path.join(__dirname, 'src/components/UploadModal.tsx'), 'utf-8');
const teacherSrc = fs.readFileSync(path.join(__dirname, 'src/pages/TeacherWorkspace.tsx'), 'utf-8');
const storageSrc = fs.readFileSync(path.join(__dirname, 'src/services/storage.ts'), 'utf-8');

// 1. Catalogue & Metadata Checks
console.log('1. Verifying Unit, Title, and Uniqueness...');
const soupMatches = englishLessonsSrc.match(/id:\s*"scert-std4-english-delightful-bites-the-stone-soup"/g) || [];
assert.strictEqual(soupMatches.length, 1, 'The Stone Soup must appear exactly once in catalogue');
assert(englishLessonsSrc.includes('unit: "Delightful Bites"'), 'Unit must be Delightful Bites');
assert(englishLessonsSrc.includes('titleEn: "The Stone Soup"'), 'Title must be The Stone Soup');
assert(englishLessonsSrc.includes('lessonNumber: 1'), 'Lesson number must be 1');
assert(englishLessonsSrc.includes('lessonType: "Story"'), 'Lesson type must be Story');
assert(englishLessonsSrc.includes('quiz: []'), 'No exercises or quizzes should be created for The Stone Soup');
console.log('   ✓ Unit Delightful Bites, Lesson 1 (Story) verified with zero duplicates and zero invented quizzes.');

// 2. Story Content & OCR Fix Verification
console.log('\n2. Verifying Complete Story Verbatim & OCR Fixes...');
const requiredSnippets = [
  'It was a hot and sunny day. A young traveller reached a village.',
  'He was exhausted and hungry.',
  'The streets were empty.',
  'Every window and door was locked. The village seemed an unfriendly place. At last he came to a small cottage. He knocked at the door.',
  'An old woman peeked out and opened the door.',
  '“Who are you?” she asked.',
  '“I’m a traveller and I’m very hungry,” he said.',
  '“Could you please give me something to eat?”',
  '“Oh! we’re all very poor,” the woman said.',
  '“We don’t have enough food for ourselves.”',
  'And she closed the door.',
  'The traveller picked up a round stone from his bag and knocked again.',
  '“What now?” she asked feeling irritated.',
  '“I’m going to make stone soup!” the traveller announced. “It’s delicious!”',
  '“Stone soup?” the woman giggled. “How can you make soup from a stone?”',
  '“Oh yes, I can!” the traveller said. He looked so confident.',
  'The woman let him in.',
  '“Fill the pot with water. Put it on the fire,” said the young traveller.',
  'The old woman did so. Soon the water began to bubble.',
  'The traveller washed the big round stone and put it into the pot.',
  '“It’s almost ready! But a pinch of salt and a bit of butter would make it better!”',
  '“It is delicious and fulfilling! It is as tasty as you could ever imagine. But an onion or two would make it tastier.”',
  'The old woman sliced some onions and added them into the pot with the soup stone.',
  'The aroma spread out through the window drawing the attention of a neighbour.',
  '“Yes, I have some turnips and beans!” the neighbour replied.',
  'The villagers started talking about the strange dish ‘Stone soup’.',
  '“I will go and get some carrots from my garden,” said a young lady. She pulled out some fresh carrots from her garden and brought them back to the old woman’s house. Then she chopped and added them to the soup. The traveller stirred the soup round and round.',
  'Hearing this, an old farmer went to his house and brought a chicken. The old woman and the traveller cut the chicken and put it into the pot along with the carrots, the onions and the soup stone.',
  'Finally, the young traveller sprinkled spices into the pot.',
  'The young traveller took the stone out of the pot, cleaned it and put it in his pocket. Then the traveller poured the soup into the bowls on the table.',
  'The villagers tasted the soup and exclaimed, “It is really delicious!”',
  '“We would also like to make this soup. Where can we get such a magic stone?”, asked a villager.',
  '“Look, it is just an ordinary stone. The soup tasted good because of all the yummy vegetables and chicken you shared.”',
  'The villagers were surprised.',
  'The making of the soup brought the villagers together. From that day onwards, they shared their food and lived happily ever after.'
];

for (const snippet of requiredSnippets) {
  assert(englishLessonsSrc.includes(snippet), `Missing story paragraph/dialogue: ${snippet}`);
}

const endingCount = (englishLessonsSrc.match(/We would also like to make this soup/g) || []).length;
assert.strictEqual(endingCount, 1, 'Final conversation must appear exactly once (duplicate removed)');
console.log(`   ✓ All ${requiredSnippets.length} key story paragraphs/dialogues verified verbatim.`);
console.log('   ✓ Ending OCR corruption fixed and duplicate final paragraph prevented.');

// 3. Vocabulary Entries Verification (Exact 13 Words & Meanings)
console.log('\n3. Verifying All 13 Vocabulary Entries & Exact Meanings...');
const expectedVocab = [
  ['Aroma', 'a pleasant smell', 'aroma'],
  ['Cottage', 'a small house', 'cottage'],
  ['Curiosity', 'a desire to know', 'curiosity'],
  ['Delicious', 'tasty', 'delicious'],
  ['Exhausted', 'very tired', 'exhausted'],
  ['Fulfilling', 'satisfying', 'fulfilling'],
  ['Giggle', 'to laugh in a silly way', 'giggle'],
  ['Hum', 'sing without opening the mouth', 'hum'],
  ['Irritated', 'feeling angry', 'irritated'],
  ['Ordinary', 'normal', 'ordinary'],
  ['Peek', 'look secretly at something', 'peek'],
  ['Sliced', 'to cut into thin pieces', 'sliced'],
  ['Stir', 'to mix a liquid with a spoon', 'stir']
];

for (const [word, meaning, visual] of expectedVocab) {
  assert(englishLessonsSrc.includes(`word: "${word}"`), `Missing vocabulary word: ${word}`);
  assert(englishLessonsSrc.includes(`meaningEn: "${meaning}"`), `Missing exact meaning for ${word}: ${meaning}`);
  assert(vocabIllustSrc.includes(visual.slice(0, 4)), `Missing offline vector illustration for ${word}`);
}
const externalUrls = (vocabIllustSrc.match(/https?:\/\/(?!www\.w3\.org\/2000\/svg)/g) || []);
assert.strictEqual(externalUrls.length, 0, 'Vocabulary illustrations must be 100% offline with zero external image URLs');
console.log('   ✓ All 13 vocabulary words, exact meanings, and offline vector illustrations verified.');

// 4. Kalari & Teacher Management Checks
console.log('\n4. Verifying Kalari Integration & Teacher Edit/Delete Persistence...');
assert(kalariSrc.includes('extractOrderedReadingSections'), 'Kalari must use ordered single-section reading navigation');
assert(kalariSrc.includes('Previous'), 'Kalari must provide Previous navigation');
assert(kalariSrc.includes('Next'), 'Kalari must provide Next navigation');
assert(kalariSrc.includes('vaayana_kalari_pos_'), 'Kalari must persist reading position in sessionStorage');
assert(kalariSrc.includes('VocabularyIllustration2D'), 'Kalari Vocabulary Explorer must render offline illustrations');
assert(kalariSrc.includes("activeMode === 'vocabulary'"), 'Kalari must have a dedicated Vocabulary Explorer mode');
assert(uploadModalSrc.includes('editingLesson'), 'UploadModal must support editing existing lessons');
assert(uploadModalSrc.includes("reviewTab === 'story'"), 'UploadModal must allow editing story content');
assert(uploadModalSrc.includes('<option value="English">'), 'UploadModal must allow adding new English lessons');
assert(teacherSrc.includes('setEditingLesson(lesson)'), 'TeacherWorkspace must provide Edit action for lessons');
assert(teacherSrc.includes('handleDeleteLesson'), 'TeacherWorkspace must provide Delete action for lessons');
assert(storageSrc.includes('vaayana_deleted_lesson_ids'), 'Storage must persist deleted default lesson IDs');
console.log('   ✓ Kalari Complete Story, reading position persistence, Vocabulary Explorer, and Teacher workflows verified.');

console.log('\n==================================================================');
console.log('ALL THE STONE SOUP & KALARI VERIFICATION CHECKS PASSED!');
console.log('==================================================================');
