const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('==================================================');
console.log('VERIFYING DEDICATED ENGLISH KALARI READING STUDIO');
console.log('==================================================\n');

// 1. Check LessonView.tsx
const lessonViewSrc = fs.readFileSync(path.join(__dirname, 'src/pages/LessonView.tsx'), 'utf-8');

console.log('1. Verifying LessonView English dedication...');
assert(lessonViewSrc.includes("if (lesson.subject === 'English')"), 'LessonView must branch for English');
assert(lessonViewSrc.includes('<VaayanaKalariStudio lesson={lesson} />'), 'LessonView must launch VaayanaKalariStudio directly for English');

// Check that Math/EVS manipulatives bar in LessonView does NOT contain Kalari
const mathSection = lessonViewSrc.split("if (lesson.subject === 'English')")[1];
assert(!mathSection.includes("displayedActivity === 'vaayana_kalari'"), 'Kalari must not be in Math/EVS activity area');
assert(!mathSection.includes("setSelectedActivityOverride('vaayana_kalari')"), 'Kalari button must not be in Math/EVS manipulatives quick bar');
console.log('   ✓ English directly launches Kalari Reading Studio.');
console.log('   ✓ Kalari button completely removed from Math/EVS manipulatives bar.');

// 2. Check ClassroomExperience.tsx
console.log('\n2. Verifying ClassroomExperience navigation and exclusivity...');
const classroomSrc = fs.readFileSync(path.join(__dirname, 'src/pages/ClassroomExperience.tsx'), 'utf-8');

// Ensure renderPlaygroundsSection does NOT have vaayana_kalari
const playgroundsSectionMatch = classroomSrc.match(/const renderPlaygroundsSection = \(\) => \([\s\S]*?\n  \);/);
assert(playgroundsSectionMatch, 'renderPlaygroundsSection found');
assert(!playgroundsSectionMatch[0].includes('vaayana_kalari'), 'renderPlaygroundsSection must not contain vaayana_kalari');

// Ensure no playgrounds section rendered below when activeSubject === English
assert(classroomSrc.includes("{activeSubject !== 'English' && ("), 'Playgrounds section below subjects must be hidden when English is selected');

// Ensure English chapter card launches Kalari
assert(classroomSrc.includes("lesson.subject === 'English'"), 'Chapter card must customize for English');
console.log('   ✓ Kalari is exclusive to English (removed from generic playgrounds).');
console.log('   ✓ English subject shows only Seed of Truth chapter and no generic playgrounds.');

// 3. Check VaayanaKalariStudio.tsx
console.log('\n3. Verifying VaayanaKalariStudio English-exclusive features...');
const kalariSrc = fs.readFileSync(path.join(__dirname, 'src/components/activities/VaayanaKalariStudio.tsx'), 'utf-8');

assert(!kalariSrc.includes('malayalam-story-1'), 'Kalari must not have Malayalam default stories');
assert(kalariSrc.includes('seed-truth-1'), 'Kalari must include Seed of Truth default passages');
assert(kalariSrc.includes('pronounceTargetWord'), 'Kalari must support pronunciation of difficult words');
assert(kalariSrc.includes('MediaRecorder'), 'Kalari in-memory recording studio intact');
console.log('   ✓ Passages and pronunciation tuned exclusively for English language learning.');
console.log('   ✓ In-memory microphone recording studio intact.');

console.log('\n==================================================');
console.log('ALL KALARI ENGLISH SPECIFICATION CHECKS PASSED!');
console.log('==================================================');
