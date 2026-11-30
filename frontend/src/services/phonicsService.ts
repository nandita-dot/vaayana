/**
 * Phonics and Syllable Explorer Service
 * Local offline syllabification, phonetics, and pronunciation engine for Kerala Class 4 English.
 * 100% offline, zero cloud API dependencies.
 */

export interface WordPhonicsInfo {
  word: string;
  syllables: string[];
  phonetic: string;
  ipa?: string;
  meaningMl?: string;
  exampleEn?: string;
  partOfSpeech?: string;
}

// Curated dictionary for Kerala SCERT Class 4 English (The Seed of Truth & core curriculum)
const CURATED_PHONICS_DICT: Record<string, WordPhonicsInfo> = {
  proclamation: {
    word: 'proclamation',
    syllables: ['pro', 'cla', 'ma', 'tion'],
    phonetic: 'prok-luh-MAY-shun',
    ipa: '/ˌprɒk.ləˈmeɪ.ʃən/',
    meaningMl: 'വിളംബരം / രാജകീയ ഔദ്യോഗിക അറിയിപ്പ്',
    exampleEn: 'The king made a proclamation across the kingdom to distribute seeds.',
    partOfSpeech: 'noun'
  },
  successor: {
    word: 'successor',
    syllables: ['suc', 'ces', 'sor'],
    phonetic: 'suhk-SES-er',
    ipa: '/səkˈses.ər/',
    meaningMl: 'പിൻഗാമി / അടുത്ത രാജാവ്',
    exampleEn: 'You shall be my successor and the crown prince of Gandhara.',
    partOfSpeech: 'noun'
  },
  gardener: {
    word: 'gardener',
    syllables: ['gar', 'den', 'er'],
    phonetic: 'GAR-duh-ner',
    ipa: '/ˈɡɑːr.dən.ər/',
    meaningMl: 'തോട്ടക്കാരൻ',
    exampleEn: 'King Vidyadhara was an avid gardener who loved flowers and plants.',
    partOfSpeech: 'noun'
  },
  kingdom: {
    word: 'kingdom',
    syllables: ['king', 'dom'],
    phonetic: 'KING-duhm',
    ipa: '/ˈkɪŋ.dəm/',
    meaningMl: 'രാജ്യം / സാമ്രാജ്യം',
    exampleEn: 'The king ruled the kingdom of Gandhara with justice.',
    partOfSpeech: 'noun'
  },
  distribute: {
    word: 'distribute',
    syllables: ['dis', 'trib', 'ute'],
    phonetic: 'dih-STRIB-yoot',
    ipa: '/dɪˈstrɪb.juːt/',
    meaningMl: 'വിതരണം ചെയ്യുക / പങ്കിടുക',
    exampleEn: 'The king ordered his ministers to distribute seeds to all children.',
    partOfSpeech: 'verb'
  },
  honesty: {
    word: 'honesty',
    syllables: ['hon', 'es', 'ty'],
    phonetic: 'ON-is-tee',
    ipa: '/ˈɒn.ɪ.sti/',
    meaningMl: 'സത്യസന്ധത',
    exampleEn: 'I admire your honesty and courage, young boy!',
    partOfSpeech: 'noun'
  },
  courage: {
    word: 'courage',
    syllables: ['cour', 'age'],
    phonetic: 'KUR-ij',
    ipa: '/ˈkʌr.ɪdʒ/',
    meaningMl: 'ധൈര്യം / ആത്മവിശ്വാസം',
    exampleEn: 'Pingala gathered all his courage and took his empty pot to the palace.',
    partOfSpeech: 'noun'
  },
  fertile: {
    word: 'fertile',
    syllables: ['fer', 'tile'],
    phonetic: 'FUR-tyl',
    ipa: '/ˈfɜːr.taɪl/',
    meaningMl: 'ഫലഭൂയിഷ്ഠമായ മണ്ണ്',
    exampleEn: 'He placed the royal seed into rich and fertile soil.',
    partOfSpeech: 'adjective'
  },
  sprout: {
    word: 'sprout',
    syllables: ['sprout'],
    phonetic: 'SPROWT',
    ipa: '/spraʊt/',
    meaningMl: 'മുളയ്ക്കുക',
    exampleEn: 'He watered the pot daily, but the seed did not sprout.',
    partOfSpeech: 'verb'
  },
  emerged: {
    word: 'emerged',
    syllables: ['e', 'merged'],
    phonetic: 'ih-MURJD',
    ipa: '/ɪˈmɜːdʒd/',
    meaningMl: 'പുറത്തുവന്നു / ഉയർന്നു',
    exampleEn: 'Weeks passed, yet nothing emerged from the fertile pot.',
    partOfSpeech: 'verb'
  },
  affection: {
    word: 'affection',
    syllables: ['af', 'fec', 'tion'],
    phonetic: 'uh-FEK-shun',
    ipa: '/əˈfek.ʃən/',
    meaningMl: 'സ്നേഹം / വാത്സല്യം',
    exampleEn: 'The king smiled at the boy with great affection.',
    partOfSpeech: 'noun'
  },
  roasted: {
    word: 'roasted',
    syllables: ['roast', 'ed'],
    phonetic: 'ROH-stid',
    ipa: '/ˈroʊ.stɪd/',
    meaningMl: 'വറുത്ത / വേവിച്ച',
    exampleEn: 'All the seeds given out were roasted and could never grow.',
    partOfSpeech: 'adjective'
  },
  palace: {
    word: 'palace',
    syllables: ['pal', 'ace'],
    phonetic: 'PAL-is',
    ipa: '/ˈpæl.ɪs/',
    meaningMl: 'രാജകൊട്ടാരം',
    exampleEn: 'All the other children went to the palace with beautiful flowers.',
    partOfSpeech: 'noun'
  },
  encouraged: {
    word: 'encouraged',
    syllables: ['en', 'cour', 'aged'],
    phonetic: 'en-KUR-ijd',
    ipa: '/ɪnˈkʌr.ɪdʒd/',
    meaningMl: 'പ്രോത്സാഹിപ്പിച്ചു / ധൈര്യം പകർന്നു',
    exampleEn: 'His father encouraged him to take the truth to the king.',
    partOfSpeech: 'verb'
  },
  admire: {
    word: 'admire',
    syllables: ['ad', 'mire'],
    phonetic: 'ad-MY-er',
    ipa: '/ədˈmaɪər/',
    meaningMl: 'അഭിനന്ദിക്കുക / ആദരിക്കുക',
    exampleEn: 'I admire your courage to stand by truth.',
    partOfSpeech: 'verb'
  },
  truth: {
    word: 'truth',
    syllables: ['truth'],
    phonetic: 'TROOTH',
    ipa: '/truːθ/',
    meaningMl: 'സത്യം',
    exampleEn: 'You alone spoke the truth, Pingala.',
    partOfSpeech: 'noun'
  },
  disappointed: {
    word: 'disappointed',
    syllables: ['dis', 'ap', 'point', 'ed'],
    phonetic: 'dis-uh-POYN-tid',
    ipa: '/ˌdɪs.əˈpɔɪn.tɪd/',
    meaningMl: 'നിരാശനായ / ദുഃഖിതനായ',
    exampleEn: 'Pingala was disappointed when nothing grew in his pot.',
    partOfSpeech: 'adjective'
  },
  vidyadhara: {
    word: 'vidyadhara',
    syllables: ['vid', 'ya', 'dha', 'ra'],
    phonetic: 'vid-yah-DHAH-rah',
    ipa: '/vɪd.jɑː.dʱɑː.rə/',
    meaningMl: 'വിദ്യാധരൻ (രാജാവ്)',
    exampleEn: 'King Vidyadhara ruled Gandhara.',
    partOfSpeech: 'proper noun'
  },
  gandhara: {
    word: 'gandhara',
    syllables: ['gan', 'dha', 'ra'],
    phonetic: 'gahn-DHAH-rah',
    ipa: '/ɡɑːnˈdʱɑː.rə/',
    meaningMl: 'ഗാന്ധാരം (പുരാതന രാജ്യം)',
    exampleEn: 'Gandhara was a peaceful and prosperous land.',
    partOfSpeech: 'proper noun'
  },
  pingala: {
    word: 'pingala',
    syllables: ['pin', 'ga', 'la'],
    phonetic: 'PIN-guh-luh',
    ipa: '/pɪŋ.ɡə.lə/',
    meaningMl: 'പിംഗളൻ (കുട്ടി)',
    exampleEn: 'Pingala was an honest and dedicated boy.',
    partOfSpeech: 'proper noun'
  },
  colourful: {
    word: 'colourful',
    syllables: ['col', 'our', 'ful'],
    phonetic: 'KUL-er-fuhl',
    ipa: '/ˈkʌl.ə.fʊl/',
    meaningMl: 'വർണ്ണാഭമായ',
    exampleEn: 'The children carried pots full of colourful flowers.',
    partOfSpeech: 'adjective'
  },
  prince: {
    word: 'prince',
    syllables: ['prince'],
    phonetic: 'PRINS',
    ipa: '/prɪns/',
    meaningMl: 'രാജകുമാരൻ',
    exampleEn: 'Pingala became the crown prince of Gandhara.',
    partOfSpeech: 'noun'
  },
  flourished: {
    word: 'flourished',
    syllables: ['flour', 'ished'],
    phonetic: 'FLUR-isht',
    ipa: '/ˈflʌr.ɪʃt/',
    meaningMl: 'തഴച്ചുവളർന്നു / സമൃദ്ധമായി',
    exampleEn: 'Plants flourished under the care of the king.',
    partOfSpeech: 'verb'
  },
  tender: {
    word: 'tender',
    syllables: ['ten', 'der'],
    phonetic: 'TEN-der',
    ipa: '/ˈten.dər/',
    meaningMl: 'ലോലമായ / മൃദുവായ',
    exampleEn: 'He placed the tender shoot into fertile soil.',
    partOfSpeech: 'adjective'
  },
  whispered: {
    word: 'whispered',
    syllables: ['whis', 'pered'],
    phonetic: 'WISS-perd',
    ipa: '/ˈwɪs.pəd/',
    meaningMl: 'മന്ത്രിച്ചു / പതുക്കെ പറഞ്ഞു',
    exampleEn: 'The crowd whispered as the boy walked by.',
    partOfSpeech: 'verb'
  }
};

/**
 * Algorithmic rule-based syllabification for any arbitrary English word.
 * Divides words based on phonetic morphology, prefixes, suffixes, and vowel-consonant clusters.
 */
export function syllabifyWord(rawWord: string): string[] {
  const clean = rawWord.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return [rawWord];
  if (clean.length <= 3) return [clean];

  // Check curated dictionary first
  if (CURATED_PHONICS_DICT[clean]) {
    return CURATED_PHONICS_DICT[clean].syllables;
  }

  // Morphological prefix extraction
  const prefixes = ['pro', 'pre', 'dis', 'mis', 'un', 're', 'in', 'im', 'sub', 'inter', 'over', 'under'];
  // Morphological suffix extraction
  const suffixes = ['tion', 'sion', 'ment', 'ness', 'able', 'ible', 'less', 'ful', 'ing', 'est', 'ity'];

  let remaining = clean;
  const leadSyllables: string[] = [];
  const trailSyllables: string[] = [];

  for (const pref of prefixes) {
    if (remaining.startsWith(pref) && remaining.length > pref.length + 3) {
      leadSyllables.push(pref);
      remaining = remaining.substring(pref.length);
      break;
    }
  }

  for (const suff of suffixes) {
    if (remaining.endsWith(suff) && remaining.length > suff.length + 2) {
      trailSyllables.unshift(suff);
      remaining = remaining.substring(0, remaining.length - suff.length);
      break;
    }
  }

  // Syllable division on core
  const vowels = 'aeiouy';
  const syllables: string[] = [];
  let current = '';

  for (let i = 0; i < remaining.length; i++) {
    current += remaining[i];
    const isVowel = vowels.includes(remaining[i]);
    const nextChar = remaining[i + 1];
    const nextNextChar = remaining[i + 2];

    if (isVowel && nextChar) {
      const nextIsVowel = vowels.includes(nextChar);
      const nextNextIsVowel = nextNextChar ? vowels.includes(nextNextChar) : false;

      // Rule: V-C-V (open syllable before single consonant if followed by vowel)
      if (!nextIsVowel && nextNextIsVowel) {
        syllables.push(current);
        current = '';
      }
      // Rule: V-C-C-V (split between consonants, unless common blend like th, ch, sh, ph, wh)
      else if (!nextIsVowel && nextNextChar && !nextNextIsVowel) {
        const blend = nextChar + nextNextChar;
        const commonBlends = ['th', 'ch', 'sh', 'ph', 'wh', 'ck', 'ng', 'tr', 'st', 'br', 'cr', 'pr', 'gr'];
        if (!commonBlends.includes(blend)) {
          current += nextChar;
          syllables.push(current);
          current = '';
          i++; // consumed nextChar
        }
      }
    }
  }

  if (current) {
    if (syllables.length > 0 && current.length <= 2 && !vowels.split('').some(v => current.includes(v))) {
      syllables[syllables.length - 1] += current;
    } else {
      syllables.push(current);
    }
  }

  const result = [...leadSyllables, ...syllables, ...trailSyllables].filter(Boolean);
  return result.length > 0 ? result : [clean];
}

/**
 * Returns full phonics information for a word.
 */
export function getWordPhonicsInfo(word: string): WordPhonicsInfo {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '').trim();
  if (CURATED_PHONICS_DICT[clean]) {
    return CURATED_PHONICS_DICT[clean];
  }

  const syllables = syllabifyWord(clean);
  // Construct phonetic spelling: uppercase the 2nd syllable (or 1st if only 1-2) as stressed
  const stressIdx = syllables.length > 2 ? 1 : 0;
  const phonetic = syllables
    .map((s, idx) => (idx === stressIdx ? s.toUpperCase() : s.toLowerCase()))
    .join('-');

  return {
    word: clean,
    syllables,
    phonetic,
    ipa: `/${syllables.join('.')}/`
  };
}

/**
 * Pronounce a full word using local SpeechSynthesis.
 */
export function pronounceWord(word: string, rate: number = 0.85): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const clean = word.replace(/[^a-zA-Z]/g, '').trim();
  if (!clean) return;

  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  utterance.pitch = 1.05;
  window.speechSynthesis.speak(utterance);
}

/**
 * Pronounce a specific syllable segment distinctly with clear phonetic phoneme timing.
 */
export function pronounceSyllable(syllable: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const clean = syllable.replace(/[^a-zA-Z]/g, '').trim();
  if (!clean) return;

  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = 'en-US';
  utterance.rate = 0.75; // Slower rate for distinct phoneme hearing
  utterance.pitch = 1.1;
  window.speechSynthesis.speak(utterance);
}
