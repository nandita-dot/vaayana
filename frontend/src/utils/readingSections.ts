import { Lesson, ReadingSection } from '../types';

/**
 * Extracts ordered reading sections (individual paragraphs for stories, complete stanzas for poems)
 * uniformly from any Lesson structure (`readingSections`, `slides`, or `concepts`).
 * Never splits a sentence or stanza across multiple sections.
 */
export function extractOrderedReadingSections(lesson?: Lesson | null): ReadingSection[] {
  if (!lesson) return [];

  // 1. Direct ordered readingSections take highest priority
  if (lesson.readingSections && lesson.readingSections.length > 0) {
    return [...lesson.readingSections]
      .filter(s => s.text && s.text.trim().length > 0)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }

  const isPoem = lesson.lessonType === 'Poem';
  const sections: ReadingSection[] = [];
  let orderCounter = 1;

  // 2. Unpack slides into single-paragraph or single-stanza sections
  if (lesson.slides && lesson.slides.length > 0) {
    lesson.slides.forEach((slide, sIdx) => {
      const content = (slide.contentEn || '').trim();
      if (!content) return;

      if (isPoem) {
        // Each block separated by blank line (\n\n) is one complete stanza with line breaks preserved
        const stanzas = content.split(/\n{2,}/).map(st => st.trim()).filter(Boolean);
        stanzas.forEach((stText, stIdx) => {
          sections.push({
            id: stanzas.length === 1 ? (slide.id || `stanza-${sIdx + 1}`) : `${slide.id || `s-${sIdx}`}-${stIdx + 1}`,
            order: orderCounter++,
            sectionType: 'stanza',
            title: stanzas.length === 1 ? (slide.titleEn || `Stanza ${orderCounter - 1}`) : `Stanza ${orderCounter - 1}`,
            text: stText,
            visualRef: slide.visualDescriptionEn || undefined
          });
        });
      } else {
        // Each paragraph separated by blank line (\n\n) or newline is one reading section
        const paragraphs = content.split(/\n{2,}|\r?\n/).map(p => p.trim()).filter(Boolean);
        paragraphs.forEach((pText, pIdx) => {
          sections.push({
            id: `${slide.id || `slide-${sIdx}`}-p-${pIdx + 1}`,
            order: orderCounter++,
            sectionType: 'paragraph',
            title: slide.titleEn || `Paragraph ${orderCounter - 1}`,
            text: pText,
            visualRef: slide.visualDescriptionEn || undefined
          });
        });
      }
    });
  }

  // 3. Fallback to concepts if no slides or sections exist
  if (sections.length === 0 && lesson.concepts && lesson.concepts.length > 0) {
    lesson.concepts.forEach((c, cIdx) => {
      const text = (c.explanationEn || '').trim();
      if (!text) return;
      sections.push({
        id: c.id || `concept-${cIdx + 1}`,
        order: orderCounter++,
        sectionType: isPoem ? 'stanza' : 'paragraph',
        title: c.titleEn || `Section ${orderCounter - 1}`,
        text
      });
    });
  }

  return sections;
}
