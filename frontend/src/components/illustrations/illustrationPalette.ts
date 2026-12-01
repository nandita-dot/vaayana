/**
 * Shared Warm Chalkboard & Storybook Studio 2D Illustration Palette.
 * Used across SubjectIllustration2D, ChapterIllustration2D, VocabularyIllustration2D,
 * LibraryArtwork2D, and HomepageDoodleCanvas for cohesive hand-drawn classroom artwork.
 */
export const ILLUSTRATION_PALETTE = {
  charcoal: '#18171D',
  charcoalInset: '#211F28',
  charcoalBorder: '#2E2A38',
  paper: '#F5F0E6',
  paperWarm: '#EFE6D5',
  paperBorder: '#D8CBB5',
  ink: '#1B1922',
  inkMuted: '#524B63',
  purple: '#7950B8',
  deepPurple: '#563580',
  lavender: '#EDE5F7',
  yellow: '#FFD166',
  yellowInk: '#5C4308',
  coral: '#FF8066',
  coralInk: '#6B2416',
  sky: '#65C7F7',
  skyInk: '#0D4363',
  mint: '#72D6B0',
  mintInk: '#124D37',
} as const;

export const HAND_DRAWN_STROKE = {
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};
