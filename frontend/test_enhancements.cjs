const assert = require('assert');
const fs = require('fs');
const path = require('path');

console.log('==================================================');
console.log('TESTING VAAYANA FRONTEND ENHANCEMENTS & CLEANUP');
console.log('==================================================\n');

// 1. Verify Unwanted Chapters Guard in storage.ts
console.log('1. Testing Unwanted Chapter Purge & Filter Logic...');
const storageSrc = fs.readFileSync(path.join(__dirname, 'src', 'services', 'storage.ts'), 'utf-8');

assert.ok(storageSrc.includes('isUnwantedChapter'), 'storage.ts must export isUnwantedChapter');
assert.ok(storageSrc.includes("'part 2'") || storageSrc.includes("part 2: english"), 'Must detect Part 2: English');
assert.ok(storageSrc.includes("cnr interactive") || storageSrc.includes("'cnr'"), 'Must detect CNR Interactive');
assert.ok(storageSrc.includes("04 english reader"), 'Must detect 04 English Reader');
assert.ok(storageSrc.includes("cursor.delete()"), 'Must actively purge matching records from IndexedDB cursor');
console.log('   ✓ Unwanted chapter signature detector & IndexedDB purge logic verified.');

// 2. Verify Valid English Lessons are Preserved
console.log('\n2. Verifying Legitimate English Lessons Preservation...');
const englishLessonsSrc = fs.readFileSync(path.join(__dirname, 'src', 'data', 'englishLessons.ts'), 'utf-8');
assert.ok(englishLessonsSrc.includes('scert-std4-english-ch1-the-seed-of-truth'), 'The Seed of Truth lesson must be present');
assert.ok(englishLessonsSrc.includes('The Seed of Truth'), 'Legitimate English lesson must be preserved');
assert.ok(!englishLessonsSrc.includes('04_English Reader'), 'No unwanted 04 English Reader in englishLessons');
assert.ok(!englishLessonsSrc.includes('CNR Interactive'), 'No CNR Interactive in englishLessons');
assert.ok(!englishLessonsSrc.includes('PART 2: ENGLISH'), 'No PART 2: ENGLISH in englishLessons');
console.log('   ✓ Legitimate English lesson "The Seed of Truth" intact with 0 unwanted references.');

// 3. Verify Smart Classroom Organization (Subjects Primary & Playgrounds)
console.log('\n3. Verifying Smart Classroom Organization...');
const classroomSrc = fs.readFileSync(path.join(__dirname, 'src', 'pages', 'ClassroomExperience.tsx'), 'utf-8');
assert.ok(classroomSrc.includes("activeTab === 'playgrounds'"), 'Must have Playgrounds tab');
assert.ok(classroomSrc.includes("activeTab === 'subjects'"), 'Must have Subjects tab');
assert.ok(classroomSrc.includes("grid grid-cols-2"), 'Must have exactly 2-column tab layout');
assert.ok(classroomSrc.includes("പാഠപുസ്തക വിഷയങ്ങൾ"), 'Subjects label present');
assert.ok(classroomSrc.includes("കളിക്കളങ്ങൾ"), 'Playgrounds label present');
console.log('   ✓ Smart Classroom organization (Subjects & Playgrounds) verified.');

// 4. Verify Chapter Completion Airplane Animation Isolation
console.log('\n4. Verifying Chapter Completion Airplane Animation...');
const transitionSrc = fs.readFileSync(path.join(__dirname, 'src', 'components', 'animations', 'ChapterTransition.tsx'), 'utf-8');
assert.ok(transitionSrc.includes("phase === 'flying'"), 'Must have dedicated flying phase');
assert.ok(transitionSrc.includes("phase === 'milestone'"), 'Must have milestone card phase');
assert.ok(transitionSrc.includes("z-[100]"), 'Must have elevated z-[100] full-screen overlay');
assert.ok(transitionSrc.includes("backdrop-blur"), 'Must have deep backdrop dimming hiding all underlying UI');
console.log('   ✓ Airplane animation isolation with phased presentation verified.');

// 5. Verify Complete Removal of 3D & Establishment of 2D Educational Artwork System
console.log('\n5. Verifying 100% 2D Dark Educational UI Architecture...');
assert.ok(!fs.existsSync(path.join(__dirname, 'src', 'components', '3d')), '3d directory must be completely removed');
assert.ok(!fs.existsSync(path.join(__dirname, 'src', 'components', 'illustrations', 'EducationalHeroArtwork.tsx')), 'EducationalHeroArtwork must be deleted');

const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf-8'));
assert.ok(!pkg.dependencies['three'], 'three dependency must be removed');
assert.ok(!pkg.dependencies['@react-three/fiber'], '@react-three/fiber dependency must be removed');
assert.ok(!pkg.dependencies['@react-three/drei'], '@react-three/drei dependency must be removed');

const landingSrc = fs.readFileSync(path.join(__dirname, 'src', 'pages', 'LandingPage.tsx'), 'utf-8');
assert.ok(landingSrc.includes('SubjectIllustration2D'), 'LandingPage must render SubjectIllustration2D');
assert.ok(!landingSrc.includes('SceneCanvas'), 'LandingPage must have zero 3D SceneCanvas references');
assert.ok(!landingSrc.includes('DecorativeScene'), 'LandingPage must have zero 3D DecorativeScene references');
assert.ok(!landingSrc.includes('EducationalHeroArtwork'), 'LandingPage must not reference EducationalHeroArtwork');

console.log('   ✓ Dark Educational 2D UI verified with 0 3D dependencies.');

console.log('\n==================================================');
console.log('ALL FRONTEND ENHANCEMENT CHECKS PASSED (5/5)!');
console.log('==================================================');

