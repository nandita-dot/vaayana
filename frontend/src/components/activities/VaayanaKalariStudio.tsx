import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lesson, ReadingSection, VocabularyItem } from '../../types';
import { extractOrderedReadingSections } from '../../utils/readingSections';
import { 
  Mic, 
  Square, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Sparkles, 
  Trophy, 
  Star, 
  BookOpen, 
  Gauge, 
  MessageSquareQuote,
  Headphones,
  X,
  Volume1,
  ArrowRight,
  ArrowLeft,
  Repeat,
  Zap,
  Bookmark,
  BookMarked,
  ChevronLeft,
  ChevronRight,
  CloudRain
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundService } from '../../services/soundService';
import { triggerSuccessCelebration } from '../common/CelebrationFeedback';
import { 
  getWordPhonicsInfo, 
  pronounceWord, 
  pronounceSyllable, 
  WordPhonicsInfo 
} from '../../services/phonicsService';
import { VocabularyIllustration2D } from '../illustrations/VocabularyIllustration2D';

export interface VaayanaKalariStudioProps {
  lesson?: Lesson;
}

interface IndexedUnit {
  text: string;
  unitIdx: number;
  words: string[];
  globalStartWordIdx: number;
}

const DEFAULT_SECTIONS: ReadingSection[] = [
  {
    id: 'seed-truth-1',
    order: 1,
    sectionType: 'paragraph',
    title: "The King's Proclamation",
    text: 'A long time ago, King Vidyadhara ruled Gandhara. He was an avid gardener and loved flowers and plants. As he had no children, the king made a proclamation across the kingdom to distribute seeds to all children.'
  },
  {
    id: 'seed-truth-2',
    order: 2,
    sectionType: 'paragraph',
    title: "Pingala's Daily Care",
    text: 'Pingala took great care of his seed. He sowed it in rich soil and watered it daily, but the seed did not sprout. Weeks passed, yet nothing emerged from the fertile pot.'
  },
  {
    id: 'seed-truth-3',
    order: 3,
    sectionType: 'paragraph',
    title: 'The Courage of Pingala',
    text: 'All the other children went to the palace with pots full of bright, colourful flowers. Pingala was sad, but his father encouraged him. With immense courage and honesty, Pingala carried his empty pot to the royal court.'
  },
  {
    id: 'seed-truth-4',
    order: 4,
    sectionType: 'paragraph',
    title: 'The Reward of Truth',
    text: '"I admire your honesty, young boy!" smiled the king with great affection. "All other seeds given out were roasted and could never grow. You alone spoke the truth. You shall be my successor and the crown prince of Gandhara!"'
  }
];

type KalariMode = 'studio' | 'echo' | 'shadow' | 'vocabulary';
type EchoStep = 'model_listening' | 'countdown' | 'student_recording' | 'review';

/**
 * Matches a surface word from a story or poem (e.g. "giggled", "consoled", "fluttering", "peeked")
 * against the lesson's vocabulary list (e.g. "Giggle", "Console", "Flutter", "Peek").
 */
function findMatchingVocabulary(word: string, vocabList: VocabularyItem[] = []): VocabularyItem | undefined {
  const clean = word.replace(/[^a-zA-Z]/g, '').toLowerCase();
  if (!clean) return undefined;

  return vocabList.find((v) => {
    const vw = v.word.replace(/[^a-zA-Z]/g, '').toLowerCase();
    if (!vw) return false;
    if (clean === vw) return true;
    if (clean === `${vw}ed` || clean === `${vw}d` || clean === `${vw}s` || clean === `${vw}ing`) return true;
    if (vw.endsWith('e') && (clean === `${vw.slice(0, -1)}ed` || clean === `${vw.slice(0, -1)}ing`)) return true;
    if (clean === `${vw}${vw.slice(-1)}ed` || clean === `${vw}${vw.slice(-1)}ing`) return true;
    return false;
  });
}

export const VaayanaKalariStudio: React.FC<VaayanaKalariStudioProps> = ({ lesson }) => {
  const { language } = useLanguage();
  const storageKey = `vaayana_kalari_pos_${lesson?.id || 'default'}`;

  // Restore saved reading position from sessionStorage
  const savedPosition = useMemo(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = sessionStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, [storageKey]);

  const [activeMode, setActiveMode] = useState<KalariMode>(() => savedPosition?.activeMode || 'studio');
  const isPoem = lesson?.lessonType === 'Poem';
  const isRainTheme =
    (lesson?.unit || '').toLowerCase().includes('rain') ||
    (lesson?.titleEn || '').toLowerCase().includes('raindrop');

  // Ordered reading sections (1 paragraph per section for stories; 1 complete stanza per section for poems)
  const sections = useMemo<ReadingSection[]>(() => {
    const extracted = extractOrderedReadingSections(lesson);
    return extracted.length > 0 ? extracted : DEFAULT_SECTIONS;
  }, [lesson]);

  // Current reading section index (0-based), restored from sessionStorage
  const [currentSectionIndex, setCurrentSectionIndex] = useState<number>(() => {
    if (typeof savedPosition?.currentSectionIndex === 'number') {
      return Math.max(0, Math.min(sections.length - 1, savedPosition.currentSectionIndex));
    }
    return 0;
  });

  // Clamp section index when sections array updates
  useEffect(() => {
    if (sections.length > 0 && currentSectionIndex >= sections.length) {
      setCurrentSectionIndex(0);
    }
  }, [sections.length, currentSectionIndex]);

  const currentSection = sections[currentSectionIndex] || sections[0];

  const [customText, setCustomText] = useState('');
  const [isCustomMode, setIsCustomMode] = useState(false);

  const activeText = isCustomMode ? customText : (currentSection?.text || '');

  // Tokenize ONLY the current section into Sentences/Lines -> Words
  const { units: currentUnits, totalWords } = useMemo(() => {
    const rawUnits = isPoem && !isCustomMode
      ? activeText.split(/\r?\n/).map(l => l.trim()).filter(Boolean)
      : (activeText.match(/[^.!?]+[.!?]+(?:["”’']+)?|[^.!?]+$/g) || [activeText]);

    const unitList: IndexedUnit[] = [];
    let globalWordCursor = 0;

    rawUnits.forEach((raw) => {
      const trimmed = raw.trim();
      if (!trimmed) return;
      const words = trimmed.split(/\s+/).filter(Boolean);
      unitList.push({
        text: trimmed,
        unitIdx: unitList.length,
        words,
        globalStartWordIdx: globalWordCursor
      });
      globalWordCursor += words.length;
    });

    return {
      units: unitList,
      totalWords: globalWordCursor
    };
  }, [activeText, isPoem, isCustomMode]);

  // Target vocabulary words appearing inside the active section
  const sectionTargetWords = useMemo(() => {
    const vocabList = lesson?.vocabulary || [];
    const matched = vocabList.filter(v => {
      const clean = v.word.replace(/[^a-zA-Z]/g, '').toLowerCase();
      if (!clean) return false;
      return currentUnits.some(u =>
        u.words.some(w => {
          const wClean = w.replace(/[^a-zA-Z]/g, '').toLowerCase();
          return Boolean(findMatchingVocabulary(wClean, [v]));
        })
      );
    });
    return matched.map(v => v.word);
  }, [lesson?.vocabulary, currentUnits]);

  // Phonics Explorer modal state
  const [selectedPhonicsWord, setSelectedPhonicsWord] = useState<(WordPhonicsInfo & { matchedVisual?: string }) | null>(null);

  // Speed mode: 'slow' (0.75x) | 'normal' (1.0x) | 'fast' (1.25x)
  const [playbackSpeed, setPlaybackSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');

  // Recording State (Strictly in-memory, zero persistent storage)
  const [isRecording, setIsRecording] = useState(false);
  const [recordDuration, setRecordDuration] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [micVolume, setMicVolume] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);

  // Playback State
  const [isPlayingStudent, setIsPlayingStudent] = useState(false);
  const [isPlayingModel, setIsPlayingModel] = useState(false);
  const [isPlayingFullPoem, setIsPlayingFullPoem] = useState(false);
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const [activeUnitIndex, setActiveUnitIndex] = useState<number | null>(null);

  // Celebration state
  const [showStarBadge, setShowStarBadge] = useState(false);

  // ECHO READING MODE STATE ("കൂടെ വായിക്കാം")
  const [echoSentenceIndex, setEchoSentenceIndex] = useState<number>(() => {
    return typeof savedPosition?.echoSentenceIndex === 'number' ? savedPosition.echoSentenceIndex : 0;
  });
  const [echoStep, setEchoStep] = useState<EchoStep>('model_listening');
  const [echoCountdown, setEchoCountdown] = useState(3);
  const [echoActiveWordIndex, setEchoActiveWordIndex] = useState<number | null>(null);

  // Audio & Navigation Refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const studentAudioRef = useRef<HTMLAudioElement | null>(null);
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const countdownIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const playbackTokenRef = useRef<number>(0);

  // Persist reading position automatically in sessionStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({
          activeMode,
          currentSectionIndex,
          echoSentenceIndex
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [storageKey, activeMode, currentSectionIndex, echoSentenceIndex]);

  // Clamp echoSentenceIndex if current section changes
  useEffect(() => {
    if (currentUnits.length > 0 && echoSentenceIndex >= currentUnits.length) {
      setEchoSentenceIndex(0);
    }
  }, [currentUnits.length, echoSentenceIndex]);

  // Cleanup on unmount or when recording changes
  useEffect(() => {
    return () => {
      stopAllMedia();
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
      }
    };
  }, [recordedAudioUrl]);

  const stopAllMedia = () => {
    playbackTokenRef.current += 1;
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach(t => t.stop());
      audioStreamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (studentAudioRef.current) {
      studentAudioRef.current.pause();
    }
    setIsRecording(false);
    setIsPlayingModel(false);
    setIsPlayingFullPoem(false);
    setIsPlayingStudent(false);
    setActiveWordIndex(null);
    setActiveUnitIndex(null);
    setEchoActiveWordIndex(null);
  };

  /**
   * Safe navigation between reading sections (paragraphs or stanzas).
   * Immediately cancels any active audio and resets highlighting before advancing.
   */
  const goToSection = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(sections.length - 1, targetIdx));
    soundService.play('click');
    stopAllMedia();
    setIsCustomMode(false);
    setCurrentSectionIndex(clamped);
    setEchoSentenceIndex(0);
    setEchoStep('model_listening');
  };

  // Open Phonics & Syllable Explorer for any tapped word
  const handleOpenPhonics = (rawWord: string) => {
    soundService.play('click');
    const info = getWordPhonicsInfo(rawWord);
    const matchedVocab = findMatchingVocabulary(rawWord, lesson?.vocabulary || []);
    setSelectedPhonicsWord({
      ...info,
      meaningEn: matchedVocab?.meaningEn || info.meaningEn,
      meaningMl: matchedVocab?.meaningMl || info.meaningMl,
      matchedVisual: matchedVocab?.suggestedVisual || matchedVocab?.word
    });
    pronounceWord(info.word);
  };

  const pronounceTargetWord = (word: string) => {
    handleOpenPhonics(word);
  };

  // =========================================================================
  // 1. Microphone Recording Flow (Ephemeral In-Memory Only)
  // =========================================================================
  const startRecording = async () => {
    soundService.play('click');
    setMicError(null);
    stopAllMedia();

    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioStreamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyserRef.current = analyser;

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const updateVolumeMeter = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        setMicVolume(Math.min(100, Math.round((avg / 255) * 100)));
        animFrameRef.current = requestAnimationFrame(updateVolumeMeter);
      };
      updateVolumeMeter();

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(url);
        setIsRecording(false);
        soundService.play('correct');

        if (activeMode === 'echo') {
          setEchoStep('review');
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordDuration(0);

      timerIntervalRef.current = setInterval(() => {
        setRecordDuration(prev => {
          if (prev >= 60) {
            stopRecording();
            return 60;
          }
          return prev + 1;
        });
      }, 1000);

    } catch (err: unknown) {
      console.warn('Microphone access issue:', err);
      setMicError(
        language === 'ml' 
          ? 'മൈക്രോഫോൺ അനുമതി ലഭ്യമായില്ല. ദയവായി ബ്രൗസർ ക്രമീകരണങ്ങളിൽ മൈക്ക് അനുമതി നൽകുക.' 
          : 'Could not access microphone. Please allow microphone permission in your browser.'
      );
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    soundService.play('click');
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach(t => t.stop());
      audioStreamRef.current = null;
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    setMicVolume(0);
    setIsRecording(false);
  };

  const toggleStudentAudio = () => {
    if (!recordedAudioUrl) return;

    if (isPlayingStudent) {
      studentAudioRef.current?.pause();
      setIsPlayingStudent(false);
    } else {
      stopAllMedia();
      const audio = new Audio(recordedAudioUrl);
      studentAudioRef.current = audio;
      audio.onended = () => setIsPlayingStudent(false);
      audio.onerror = () => setIsPlayingStudent(false);
      audio.play().then(() => setIsPlayingStudent(true)).catch(() => setIsPlayingStudent(false));
    }
  };

  // =========================================================================
  // 2. Model Reading (Current Section OR Full Poem Playback with Token Guard)
  // =========================================================================
  const speakUnitsSequence = (
    unitsToSpeak: IndexedUnit[],
    unitIdx: number,
    token: number,
    onSequenceDone?: () => void
  ) => {
    if (playbackTokenRef.current !== token || unitIdx >= unitsToSpeak.length) {
      if (playbackTokenRef.current === token && onSequenceDone) {
        onSequenceDone();
      } else if (playbackTokenRef.current === token) {
        setIsPlayingModel(false);
        setActiveWordIndex(null);
        setActiveUnitIndex(null);
      }
      return;
    }

    const u = unitsToSpeak[unitIdx];
    setActiveUnitIndex(u.unitIdx);

    const utterance = new SpeechSynthesisUtterance(u.text);
    utterance.rate = playbackSpeed === 'slow' ? 0.75 : playbackSpeed === 'fast' ? 1.2 : 0.95;
    utterance.pitch = 1.05;
    utterance.lang = 'en-US';

    utterance.onboundary = (e) => {
      if (playbackTokenRef.current !== token) return;
      if (e.name === 'word') {
        const textUpToChar = u.text.substring(0, e.charIndex);
        const localWordIdx = textUpToChar.split(/\s+/).filter(Boolean).length;
        setActiveWordIndex(u.globalStartWordIdx + localWordIdx);
      }
    };

    utterance.onend = () => {
      if (playbackTokenRef.current === token) {
        speakUnitsSequence(unitsToSpeak, unitIdx + 1, token, onSequenceDone);
      }
    };

    utterance.onerror = () => {
      if (playbackTokenRef.current === token) {
        setIsPlayingModel(false);
        setIsPlayingFullPoem(false);
        setActiveWordIndex(null);
        setActiveUnitIndex(null);
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  const toggleModelAudio = () => {
    soundService.play('click');
    if (isPlayingModel && !isPlayingFullPoem) {
      stopAllMedia();
      return;
    }

    stopAllMedia();
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis not supported in this browser.');
      return;
    }

    const token = ++playbackTokenRef.current;
    setIsPlayingModel(true);
    setIsPlayingFullPoem(false);
    speakUnitsSequence(currentUnits, 0, token);
  };

  // Reads the entire poem stanza-by-stanza, syncing the visible stanza as it progresses
  const playFullPoemStanza = (stanzaIdx: number, token: number) => {
    if (playbackTokenRef.current !== token || stanzaIdx >= sections.length) {
      if (playbackTokenRef.current === token) {
        setIsPlayingModel(false);
        setIsPlayingFullPoem(false);
        setActiveWordIndex(null);
        setActiveUnitIndex(null);
      }
      return;
    }

    setCurrentSectionIndex(stanzaIdx);
    const stanzaText = sections[stanzaIdx]?.text || '';
    const lines = stanzaText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    let cursor = 0;
    const stanzaUnits: IndexedUnit[] = lines.map((lineText, idx) => {
      const words = lineText.split(/\s+/).filter(Boolean);
      const u: IndexedUnit = {
        text: lineText,
        unitIdx: idx,
        words,
        globalStartWordIdx: cursor
      };
      cursor += words.length;
      return u;
    });

    speakUnitsSequence(stanzaUnits, 0, token, () => {
      if (playbackTokenRef.current === token) {
        playFullPoemStanza(stanzaIdx + 1, token);
      }
    });
  };

  const toggleFullPoemAudio = () => {
    soundService.play('click');
    if (isPlayingFullPoem) {
      stopAllMedia();
      return;
    }

    stopAllMedia();
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis not supported in this browser.');
      return;
    }

    const token = ++playbackTokenRef.current;
    setIsPlayingModel(true);
    setIsPlayingFullPoem(true);
    playFullPoemStanza(0, token);
  };

  // =========================================================================
  // 3. ECHO READING ENGINE FOR ACTIVE SECTION ("കൂടെ വായിക്കാം")
  // =========================================================================
  const echoSentences = useMemo(() => currentUnits.map(u => u.text), [currentUnits]);
  const currentEchoSentence = echoSentences[echoSentenceIndex] || echoSentences[0] || '';
  const echoWords = useMemo(() => currentEchoSentence.split(/\s+/).filter(Boolean), [currentEchoSentence]);

  const playEchoModelSentence = () => {
    stopAllMedia();
    const token = ++playbackTokenRef.current;
    setEchoStep('model_listening');
    setEchoActiveWordIndex(null);

    const utterance = new SpeechSynthesisUtterance(currentEchoSentence);
    utterance.rate = 0.85;
    utterance.pitch = 1.05;
    utterance.lang = 'en-US';

    utterance.onboundary = (e) => {
      if (playbackTokenRef.current !== token) return;
      if (e.name === 'word') {
        const textUpToChar = currentEchoSentence.substring(0, e.charIndex);
        const wordIdx = textUpToChar.split(/\s+/).filter(Boolean).length;
        setEchoActiveWordIndex(wordIdx);
      }
    };

    utterance.onend = () => {
      if (playbackTokenRef.current !== token) return;
      setIsPlayingModel(false);
      setEchoActiveWordIndex(null);
      startEchoCountdown(token);
    };

    utterance.onerror = () => {
      setIsPlayingModel(false);
      setEchoActiveWordIndex(null);
    };

    window.speechSynthesis.speak(utterance);
    setIsPlayingModel(true);
  };

  const startEchoCountdown = (token: number) => {
    setEchoStep('countdown');
    setEchoCountdown(3);

    let count = 3;
    countdownIntervalRef.current = setInterval(() => {
      if (playbackTokenRef.current !== token) {
        if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
        return;
      }
      count -= 1;
      if (count > 0) {
        setEchoCountdown(count);
        soundService.play('click');
      } else {
        if (countdownIntervalRef.current) {
          clearInterval(countdownIntervalRef.current);
          countdownIntervalRef.current = null;
        }
        startRecording();
        setEchoStep('student_recording');
      }
    }, 1000);
  };

  const handleNextEchoSentence = () => {
    soundService.play('correct');
    if (echoSentenceIndex < echoSentences.length - 1) {
      setEchoSentenceIndex(prev => prev + 1);
      setEchoStep('model_listening');
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
        setRecordedAudioUrl(null);
      }
    } else if (currentSectionIndex < sections.length - 1) {
      goToSection(currentSectionIndex + 1);
    } else {
      handleClaimStarReader();
    }
  };

  const handlePrevEchoSentence = () => {
    if (echoSentenceIndex > 0) {
      soundService.play('click');
      stopAllMedia();
      setEchoSentenceIndex(prev => prev - 1);
      setEchoStep('model_listening');
    } else if (currentSectionIndex > 0) {
      goToSection(currentSectionIndex - 1);
    }
  };

  const handleClaimStarReader = () => {
    setShowStarBadge(true);
    triggerSuccessCelebration({ intensity: 'milestone', y: 0.45 });
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const vocabCount = lesson?.vocabulary?.length || 0;
  const sectionLabel = isPoem ? 'Stanza' : 'Paragraph';
  const progressPercent = Math.round(((currentSectionIndex + 1) / Math.max(1, sections.length)) * 100);

  return (
    <div className="space-y-6 select-none font-sans max-w-6xl mx-auto">

      {/* Top Banner: Kalari Studio Identity & Reading Mode Selector */}
      <div className="p-5 sm:p-6 rounded-2xl border shadow-editorial flex flex-wrap items-center justify-between gap-4 bg-[#203B35] border-[#31544C]">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
            isRainTheme
              ? 'bg-[#9BC9AE] border-[#7FB596] text-[#172D2A]'
              : 'bg-[#EBCB78] border-[#D6B45B] text-[#172D2A]'
          }`}>
            {isRainTheme ? <CloudRain className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9BC9AE] bg-[#172D2A] border border-[#31544C] px-2.5 py-0.5 rounded-full">
                {language === 'ml' ? 'ഇംഗ്ലീഷ് വായനാ കളരി' : 'Kalari: English Reading'}
              </span>
              {lesson?.unit && (
                <span className="text-xs font-semibold text-[#EBCB78] bg-[#172D2A] border border-[#31544C] px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#EBCB78]" />
                  <span>{lesson.unit}{lesson.lessonNumber ? ` • Lesson ${lesson.lessonNumber}` : ''}{lesson.lessonType ? ` (${lesson.lessonType})` : ''}</span>
                </span>
              )}
              {!lesson?.unit && (
                <span className="text-xs font-semibold text-[#EBCB78] bg-[#172D2A] border border-[#31544C] px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#EBCB78]" />
                  <span>Class 4 SCERT</span>
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#F4EEDC] mt-1.5 flex flex-wrap items-baseline gap-2.5">
              <span>{lesson ? (language === 'ml' ? lesson.titleMl : lesson.titleEn) : 'Vaayana Kalari Reading Studio'}</span>
              {lesson?.author && (
                <span className="text-sm font-medium italic text-[#9BC9AE]">
                  by {lesson.author}
                </span>
              )}
            </h2>
            <p className="text-xs sm:text-sm text-[#C5C9C3] mt-0.5">
              {language === 'ml' 
                ? 'വാക്കുകൾ തൊട്ട് ഉച്ചാരണം കേൾക്കാം, മാതൃകയ്ക്കൊപ്പം കൂടെ വായിക്കാം!' 
                : (isPoem
                  ? 'Read one stanza at a time with line breaks preserved, or explore words & syllables.'
                  : 'Read step-by-step, one paragraph at a time, and tap any word for phonics & meaning!')}
            </p>
          </div>
        </div>

        {/* Reading Mode Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#20252C] p-1.5 rounded-xl border border-[#3D4652]">
          <button
            onClick={() => {
              soundService.play('click');
              stopAllMedia();
              setActiveMode('studio');
            }}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeMode === 'studio' 
                ? 'bg-[#B9A4E8] text-[#172D2A]' 
                : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
            }`}
          >
            {isPoem
              ? (language === 'ml' ? 'കവിത (Read Poem)' : 'Read Poem')
              : (language === 'ml' ? 'വായന (Read Story)' : 'Read Story')}
          </button>

          <button
            onClick={() => {
              soundService.play('click');
              stopAllMedia();
              setActiveMode('echo');
              setEchoStep('model_listening');
            }}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeMode === 'echo' 
                ? 'bg-[#9BC9AE] text-[#172D2A]' 
                : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
            <span>{language === 'ml' ? 'കൂടെ വായിക്കാം (Echo)' : 'Echo Reading'}</span>
          </button>

          <button
            onClick={() => {
              soundService.play('click');
              stopAllMedia();
              setActiveMode('shadow');
            }}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeMode === 'shadow' 
                ? 'bg-[#E99A83] text-[#172D2A]' 
                : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{language === 'ml' ? 'നിഴൽ വായന (Shadow)' : 'Shadow Reading'}</span>
          </button>

          {vocabCount > 0 && (
            <button
              onClick={() => {
                soundService.play('click');
                stopAllMedia();
                setActiveMode('vocabulary');
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeMode === 'vocabulary' 
                  ? 'bg-[#EBCB78] text-[#172D2A]' 
                  : 'text-[#EBCB78] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>Vocabulary ({vocabCount})</span>
            </button>
          )}
        </div>
      </div>

      {/* =========================================================================
          MODE 4: DEDICATED VOCABULARY EXPLORER
         ========================================================================= */}
      {activeMode === 'vocabulary' && (
        <div className="space-y-5 animate-fadeIn">
          <div className="p-5 rounded-2xl bg-[#20252C] border border-[#3D4652] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#EBCB78] text-[#172D2A] flex items-center justify-center shrink-0">
                <BookMarked className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-serif font-semibold text-[#F4EEDC]">Vocabulary Explorer</h3>
                <p className="text-xs sm:text-sm text-[#C5C9C3]">
                  Tap Pronounce to hear offline speech, or tap Syllables to explore phonics.
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveMode('studio')}
              className="px-4 py-2.5 rounded-xl bg-[#B9A4E8] hover:bg-[#AA91E0] text-[#172D2A] text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to {sectionLabel} {currentSectionIndex + 1}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(lesson?.vocabulary || []).map((voc, idx) => (
              <motion.div
                key={voc.id || idx}
                whileHover={{ y: -2 }}
                className="p-5 rounded-2xl surface-paper border border-[#CFC6B0] hover:border-[#B9A4E8] shadow-editorial flex flex-col justify-between gap-4 transition-all"
              >
                <div className="flex items-start gap-3.5">
                  {/* Offline Vector Illustration */}
                  <div className="w-20 h-20 rounded-xl bg-[#172D2A] border border-[#31544C] p-1.5 shrink-0 flex items-center justify-center">
                    <VocabularyIllustration2D
                      visualKey={voc.suggestedVisual || voc.word}
                      word={voc.word}
                      className="w-full h-full"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <span className="text-xs font-mono font-bold text-[#4A5954] uppercase tracking-wider">
                      Word {idx + 1}
                    </span>
                    <h4 className="text-xl font-serif font-semibold text-[#172D2A] capitalize leading-tight">
                      {voc.word}
                    </h4>
                    <p className="text-sm text-[#172D2A] font-semibold leading-snug">
                      {voc.meaningEn}
                    </p>
                    {voc.meaningMl && (
                      <div className="px-2.5 py-1.5 rounded-lg bg-[#E2F1E8] border border-[#9BC9AE]">
                        <p className="text-sm text-[#172D2A] font-malayalam font-semibold leading-snug">
                          {voc.meaningMl}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Audio Pronunciation & Phonics Actions */}
                <div className="flex items-center gap-2 pt-3 border-t border-[#CFC6B0]">
                  <button
                    onClick={() => {
                      soundService.play('click');
                      pronounceWord(voc.word);
                    }}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#172D2A] hover:bg-[#203B35] text-[#F4EEDC] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors active:scale-95"
                    title={`Hear pronunciation of "${voc.word}"`}
                  >
                    <Volume2 className="w-4 h-4 text-[#9BC9AE]" />
                    <span>Pronounce</span>
                  </button>

                  <button
                    onClick={() => handleOpenPhonics(voc.word)}
                    className="py-2.5 px-3 rounded-xl bg-[#EFEAF9] hover:bg-[#E4DCF7] border border-[#C9BCEB] text-[#172D2A] font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition-colors active:scale-95"
                    title={`Explore syllables for "${voc.word}"`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#5D4399]" />
                    <span>Syllables</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODE 1 & 3: PAGED READING STUDIO & SHADOW READING VIEW
         ========================================================================= */}
      {(activeMode === 'studio' || activeMode === 'shadow') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left Column: Paged Single-Section Reading Stage (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">

            {/* Section Progress Bar & Optional Jump Selector */}
            <div className="p-4 rounded-2xl bg-[#20252C] border border-[#3D4652] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                <span className="px-3 py-1 rounded-full bg-[#172D2A] border border-[#31544C] text-[#EBCB78] text-xs font-bold whitespace-nowrap">
                  {isCustomMode ? 'Custom Passage' : `${sectionLabel} ${currentSectionIndex + 1} of ${sections.length}`}
                </span>
                {!isCustomMode && (
                  <div className="flex-1 h-2.5 bg-[#172D2A] rounded-full overflow-hidden border border-[#31544C]">
                    <div
                      className={`h-full transition-all duration-300 rounded-full ${
                        isRainTheme
                          ? 'bg-[#9BC9AE]'
                          : 'bg-[#EBCB78]'
                      }`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {!isCustomMode && sections.length > 1 && (
                  <select
                    aria-label={`Jump to ${sectionLabel}`}
                    value={currentSectionIndex}
                    onChange={(e) => goToSection(parseInt(e.target.value, 10))}
                    className="px-3 py-1.5 rounded-xl bg-[#172D2A] border border-[#31544C] text-xs sm:text-sm font-semibold text-[#F4EEDC] focus:outline-none focus:ring-2 focus:ring-[#B9A4E8] cursor-pointer"
                  >
                    {sections.map((sec, idx) => (
                      <option key={sec.id} value={idx}>
                        {sectionLabel} {idx + 1}
                      </option>
                    ))}
                  </select>
                )}

                <button
                  onClick={() => {
                    soundService.play('click');
                    stopAllMedia();
                    setIsCustomMode(!isCustomMode);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer border flex items-center gap-1.5 ${
                    isCustomMode 
                      ? 'bg-[#EBCB78] text-[#172D2A] border-[#D6B45B]' 
                      : 'bg-[#172D2A] text-[#F4EEDC] hover:bg-[#2B323B] border-[#31544C]'
                  }`}
                >
                  <MessageSquareQuote className={`w-4 h-4 ${isCustomMode ? 'text-[#172D2A]' : 'text-[#EBCB78]'}`} />
                  <span>{isCustomMode ? 'Back to Lesson' : 'Custom Text'}</span>
                </button>
              </div>
            </div>

            {/* Focused Single-Section Reading Card (Warm Ivory Storybook Sheet) */}
            <div className={`p-6 sm:p-8 rounded-2xl border-2 shadow-paper relative overflow-hidden surface-paper ${
              isRainTheme
                ? 'border-[#9BC9AE]'
                : 'border-[#CFC6B0]'
            }`}>
              
              {/* Unit / Source + Tempo Control */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#CFC6B0] text-xs font-bold text-[#4A5954]">
                <div className="flex items-center gap-2 text-[#172D2A]">
                  <BookOpen className="w-4 h-4 text-[#203B35] shrink-0" />
                  <span>
                    {isCustomMode
                      ? 'Teacher Custom Passage'
                      : `${lesson?.unit ? `${lesson.unit} — ` : ''}${lesson?.titleEn || currentSection?.title || 'English Reading'}`}
                  </span>
                </div>
                
                {/* Speed selector */}
                <div className="flex items-center gap-1.5 bg-[#EAE2CC] px-2.5 py-1 rounded-xl border border-[#CFC6B0]">
                  <Gauge className="w-3.5 h-3.5 text-[#4A5954]" />
                  <button
                    onClick={() => setPlaybackSpeed('slow')}
                    className={`px-2 py-0.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${playbackSpeed === 'slow' ? 'bg-[#172D2A] text-[#F4EEDC]' : 'text-[#4A5954] hover:text-[#172D2A]'}`}
                  >
                    0.75x
                  </button>
                  <button
                    onClick={() => setPlaybackSpeed('normal')}
                    className={`px-2 py-0.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${playbackSpeed === 'normal' ? 'bg-[#172D2A] text-[#F4EEDC]' : 'text-[#4A5954] hover:text-[#172D2A]'}`}
                  >
                    1.0x
                  </button>
                  <button
                    onClick={() => setPlaybackSpeed('fast')}
                    className={`px-2 py-0.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${playbackSpeed === 'fast' ? 'bg-[#172D2A] text-[#F4EEDC]' : 'text-[#4A5954] hover:text-[#172D2A]'}`}
                  >
                    1.25x
                  </button>
                </div>
              </div>

              {/* Active Paragraph OR Stanza Content (ONLY 1 Section Displayed at a Time) */}
              <div className="py-8 min-h-[220px] flex items-center justify-center">
                {isCustomMode ? (
                  <textarea
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder={language === 'ml' ? 'സ്മാർട്ട്ബോർഡിൽ കുട്ടികൾക്ക് വായിക്കാനുള്ള വാചകം ഇവിടെ ടൈപ്പ് ചെയ്യുക...' : 'Type or paste any sentence for children to read aloud on the smartboard...'}
                    rows={5}
                    className="w-full bg-[#EAE2CC] text-[#172D2A] placeholder:text-[#4A5954] text-lg sm:text-xl font-reading font-medium p-4 rounded-xl border border-[#CFC6B0] focus:outline-none focus:ring-2 focus:ring-[#172D2A] resize-none"
                  />
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSection?.id || currentSectionIndex}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.18 }}
                      className="w-full flex flex-col sm:flex-row items-center justify-between gap-6"
                    >
                      <div className="flex-1 w-full">
                        {isPoem ? (
                          /* POEM STANZA: Preserves all original line breaks */
                          <div className="space-y-2.5">
                            <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E2F1E8] border border-[#9BC9AE] text-[#172D2A] mb-2">
                              Stanza {currentSectionIndex + 1} of {sections.length}
                            </span>

                            {currentUnits.map((line) => {
                              const isLineActive = activeUnitIndex === line.unitIdx;

                              return (
                                <div
                                  key={line.unitIdx}
                                  className={`px-3.5 py-2 rounded-xl transition-all text-xl sm:text-2xl font-reading font-medium leading-[1.7] ${
                                    isLineActive
                                      ? 'bg-[#E2F1E8] border-l-4 border-[#172D2A]'
                                      : 'border-l-4 border-transparent'
                                  }`}
                                >
                                  {line.words.map((word, wIdx) => {
                                    const gIdx = line.globalStartWordIdx + wIdx;
                                    const isWordActive = activeWordIndex === gIdx;
                                    const cleanWord = word.replace(/[^a-zA-Z]/g, '').toLowerCase();
                                    const isTargetWord = Boolean(findMatchingVocabulary(cleanWord, lesson?.vocabulary || []));

                                    return (
                                      <span
                                        key={gIdx}
                                        onClick={() => handleOpenPhonics(cleanWord)}
                                        className={`inline-block mx-1 px-1.5 rounded-md transition-all duration-150 cursor-pointer ${
                                          isWordActive
                                            ? 'bg-[#EBCB78] text-[#172D2A] scale-105 font-bold shadow-sm'
                                            : isTargetWord
                                              ? 'text-[#172D2A] border-b-2 border-[#B9A4E8] bg-[#EFEAF9] hover:bg-[#E4DCF7] font-semibold'
                                              : 'text-[#172D2A] hover:bg-[#EAE2CC]'
                                        }`}
                                        title={`Tap to explore phonics & meaning for "${cleanWord}"`}
                                      >
                                        {word}
                                      </span>
                                    );
                                  })}
                                </div>
                              );
                            })}

                            {lesson?.author && (
                              <div className="pt-3 text-right">
                                <span className="inline-block text-sm font-serif font-semibold italic text-[#172D2A] bg-[#EAE2CC] border border-[#CFC6B0] px-4 py-1 rounded-full">
                                  — {lesson.author}
                                </span>
                              </div>
                            )}
                          </div>
                        ) : (
                          /* STORY PARAGRAPH: Focused comfortable display */
                          <p className="text-xl sm:text-2xl md:text-[26px] font-reading font-medium text-[#172D2A] leading-[1.7] select-text">
                            {currentUnits.map((sent) => {
                              const isSentenceActive = activeUnitIndex === sent.unitIdx;

                              return (
                                <span
                                  key={sent.unitIdx}
                                  className={`rounded-lg px-0.5 transition-colors mr-1.5 ${isSentenceActive ? 'bg-[#E2F1E8]' : ''}`}
                                >
                                  {sent.words.map((word, wIdx) => {
                                    const gIdx = sent.globalStartWordIdx + wIdx;
                                    const isWordActive = activeWordIndex === gIdx;
                                    const cleanWord = word.replace(/[^a-zA-Z]/g, '').toLowerCase();
                                    const isTargetWord = Boolean(findMatchingVocabulary(cleanWord, lesson?.vocabulary || []));

                                    return (
                                      <span
                                        key={gIdx}
                                        onClick={() => handleOpenPhonics(cleanWord)}
                                        className={`inline-block mx-0.5 px-1 rounded-md transition-all duration-150 cursor-pointer ${
                                          isWordActive
                                            ? 'bg-[#EBCB78] text-[#172D2A] scale-105 font-bold shadow-sm'
                                            : isTargetWord
                                              ? 'text-[#172D2A] border-b-2 border-[#B9A4E8] bg-[#EFEAF9] hover:bg-[#E4DCF7] font-semibold'
                                              : 'text-[#172D2A] hover:bg-[#EAE2CC]'
                                        }`}
                                        title={`Tap to explore phonics & meaning for "${cleanWord}"`}
                                      >
                                        {word}
                                      </span>
                                    );
                                  })}
                                </span>
                              );
                            })}
                          </p>
                        )}
                      </div>

                      {/* Selective Offline Section Visual */}
                      {currentSection?.visualRef && (
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#172D2A] border border-[#31544C] p-2 shrink-0 flex items-center justify-center">
                          <VocabularyIllustration2D
                            visualKey={currentSection.visualRef}
                            word={currentSection.visualRef}
                            className="w-full h-full"
                          />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>

              {/* Vocabulary Words appearing in this section */}
              {sectionTargetWords.length > 0 && !isCustomMode && (
                <div className="pt-4 border-t border-[#CFC6B0] flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#4A5954] flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-[#172D2A] fill-[#EBCB78]" />
                    <span>Words in this {sectionLabel.toLowerCase()}:</span>
                  </span>
                  {sectionTargetWords.map((tw, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleOpenPhonics(tw)}
                      className="text-xs sm:text-sm font-bold px-3 py-1.5 rounded-full bg-[#EFEAF9] hover:bg-[#E4DCF7] border border-[#C9BCEB] text-[#172D2A] flex items-center gap-1.5 cursor-pointer transition-colors active:scale-95"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#5D4399]" />
                      <span>{tw}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Large Class 4 Friendly Previous / Next Section Controls */}
              {!isCustomMode && sections.length > 1 && (
                <div className="pt-5 mt-5 border-t border-[#CFC6B0] flex items-center justify-between gap-3">
                  <button
                    onClick={() => goToSection(currentSectionIndex - 1)}
                    disabled={currentSectionIndex === 0}
                    className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#EAE2CC] hover:bg-[#DFD5BA] disabled:opacity-40 text-[#172D2A] font-bold text-sm border border-[#CFC6B0] transition-colors active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5 text-[#172D2A]" />
                    <span>{isPoem ? 'Previous Stanza' : 'Previous'}</span>
                  </button>

                  <span className="text-sm font-bold text-[#4A5954] font-mono">
                    {currentSectionIndex + 1} / {sections.length}
                  </span>

                  <button
                    onClick={() => goToSection(currentSectionIndex + 1)}
                    disabled={currentSectionIndex >= sections.length - 1}
                    className="flex items-center gap-2 px-6 py-3.5 rounded-xl disabled:opacity-40 bg-[#172D2A] hover:bg-[#203B35] text-[#F4EEDC] font-bold text-sm transition-colors active:scale-95 cursor-pointer border border-[#31544C]"
                  >
                    <span>{isPoem ? 'Next Stanza' : 'Next'}</span>
                    <ChevronRight className="w-5 h-5 text-[#EBCB78]" />
                  </button>
                </div>
              )}
            </div>

            {/* Model Voice Playback Strip */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#203B35] border border-[#31544C] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#172D2A] text-[#9BC9AE] border border-[#31544C] flex items-center justify-center font-bold">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F4EEDC]">
                    {activeMode === 'shadow'
                      ? (language === 'ml' ? 'നിഴൽ വായന (Shadow Reading with Model)' : 'Shadow Reading: Read Along')
                      : (isPoem ? 'Model Poem Reading' : 'Model Reading Voice')}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#C5C9C3]">
                    {activeMode === 'shadow'
                      ? `Read aloud simultaneously with ${sectionLabel} ${currentSectionIndex + 1}`
                      : (isPoem
                        ? `Listen to Stanza ${currentSectionIndex + 1} or play the entire poem`
                        : `Listen to Paragraph ${currentSectionIndex + 1} with sentence highlighting`)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {isPoem && sections.length > 1 && (
                  <button
                    onClick={toggleFullPoemAudio}
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                      isPlayingFullPoem
                        ? 'bg-[#EBCB78] text-[#172D2A] border-[#D6B45B]'
                        : 'bg-[#172D2A] hover:bg-[#2B323B] text-[#F4EEDC] border-[#31544C]'
                    }`}
                  >
                    {isPlayingFullPoem ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    <span>{isPlayingFullPoem ? 'Stop Poem' : 'Listen Entire Poem'}</span>
                  </button>
                )}

                <button
                  onClick={toggleModelAudio}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center gap-2 ${
                    isPlayingModel && !isPlayingFullPoem
                      ? 'bg-[#EBCB78] text-[#172D2A]' 
                      : 'bg-[#9BC9AE] hover:bg-[#88BCA0] text-[#172D2A]'
                  }`}
                >
                  {isPlayingModel && !isPlayingFullPoem ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>
                        {activeMode === 'shadow'
                          ? 'Start Shadowing'
                          : isPoem
                            ? 'Listen Stanza'
                            : 'Listen Paragraph'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Microphone Deck & Student Echo Station (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">

            <div className="p-6 rounded-2xl bg-[#20252C] border border-[#3D4652] shadow-editorial flex flex-col items-center justify-center text-center space-y-5">
              
              <div>
                <span className="text-xs font-mono font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#172D2A] border border-[#31544C] text-[#B9A4E8]">
                  {isRecording 
                    ? (language === 'ml' ? '🔴 റെക്കോർഡിംഗ് നടക്കുന്നു...' : '🔴 Recording Live...') 
                    : (recordedAudioUrl ? (language === 'ml' ? '✅ റെക്കോർഡിംഗ് തയ്യാറാണ്' : '✅ Audio Ready') : (language === 'ml' ? 'മൈക്ക് തയ്യാറാണ്' : 'Ready to Read'))}
                </span>
                <div className="text-3xl font-mono font-bold text-[#F4EEDC] mt-2.5">
                  {formatTime(recordDuration)}
                </div>
              </div>

              {/* Giant Tactile Mic Button */}
              <div className="relative flex items-center justify-center my-2">
                {isRecording && (
                  <>
                    <motion.div 
                      animate={{ scale: [1, 1.38, 1], opacity: [0.55, 0.12, 0.55] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute w-36 h-36 rounded-full bg-[#E99A83]/30 pointer-events-none"
                    />
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], opacity: [0.7, 0.2, 0.7] }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute w-32 h-32 rounded-full bg-[#E99A83]/40 pointer-events-none"
                    />
                  </>
                )}

                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all shadow-lg cursor-pointer active:scale-95 border-4 ${
                    isRecording 
                      ? 'bg-[#E99A83] border-[#F4EEDC] text-[#172D2A] scale-105' 
                      : 'bg-[#B9A4E8] hover:bg-[#AA91E0] border-[#172D2A] text-[#172D2A] hover:scale-105'
                  }`}
                  title={isRecording ? 'Stop Recording' : 'Start Recording'}
                >
                  {isRecording ? (
                    <>
                      <Square className="w-8 h-8 fill-current mb-1" />
                      <span className="text-xs font-black uppercase tracking-wider">{language === 'ml' ? 'നിർത്തുക' : 'STOP'}</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-9 h-9 mb-1" />
                      <span className="text-xs font-black uppercase tracking-wider">{language === 'ml' ? 'വായിക്കാം' : 'RECORD'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Live Volume Waveform Meter */}
              <div className="w-full space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#C5C9C3] px-1">
                  <span>{language === 'ml' ? 'ശബ്ദ തരംഗം' : 'Voice Signal'}</span>
                  <span className="font-mono text-[#9BC9AE]">{isRecording ? `${micVolume}%` : 'Idle'}</span>
                </div>
                <div className="h-3 w-full bg-[#172D2A] rounded-full overflow-hidden border border-[#31544C] flex items-center p-0.5">
                  <motion.div
                    className={`h-full rounded-full transition-all duration-75 ${
                      micVolume > 70 
                        ? 'bg-[#E99A83]' 
                        : 'bg-[#9BC9AE]'
                    }`}
                    style={{ width: `${isRecording ? Math.max(8, micVolume) : 0}%` }}
                  />
                </div>
              </div>

              {micError && (
                <p className="text-xs text-[#E99A83] bg-[#172D2A] border border-[#E99A83]/50 p-2.5 rounded-xl">
                  {micError}
                </p>
              )}

              {recordedAudioUrl && !isRecording && (
                <div className="w-full pt-4 border-t border-[#3D4652] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={toggleStudentAudio}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        isPlayingStudent 
                          ? 'bg-[#EBCB78] text-[#172D2A]' 
                          : 'bg-[#9BC9AE] hover:bg-[#88BCA0] text-[#172D2A] active:scale-95'
                      }`}
                    >
                      {isPlayingStudent ? (
                        <>
                          <Pause className="w-4 h-4 fill-current" />
                          <span>{language === 'ml' ? 'കേൾക്കുന്നു...' : 'Listening...'}</span>
                        </>
                      ) : (
                        <>
                          <Headphones className="w-4 h-4" />
                          <span>{language === 'ml' ? 'എന്റെ വായന കേൾക്കാം' : 'Play My Voice'}</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        soundService.play('click');
                        startRecording();
                      }}
                      className="p-3 rounded-xl bg-[#2B323B] hover:bg-[#3D4652] text-[#F4EEDC] border border-[#3D4652] transition-colors cursor-pointer"
                      title={language === 'ml' ? 'വീണ്ടും റെക്കോർഡ് ചെയ്യുക' : 'Re-record'}
                    >
                      <RotateCcw className="w-4 h-4 text-[#B9A4E8]" />
                    </button>
                  </div>

                  <button
                    onClick={handleClaimStarReader}
                    className="w-full py-3 px-4 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
                  >
                    <Trophy className="w-4 h-4 text-[#172D2A]" />
                    <span>{language === 'ml' ? 'നക്ഷത്ര വായനക്കാരൻ അവാർഡ്! 🌟' : 'Claim Star Reader Award! 🌟'}</span>
                  </button>
                </div>
              )}

              <div className="text-xs text-[#C5C9C3] space-y-1">
                <p>Words in {sectionLabel}: <strong className="text-[#F4EEDC]">{totalWords}</strong></p>
                <p className="text-xs text-[#C5C9C3]/85">
                  {language === 'ml' 
                    ? 'ശബ്ദം സേവ് ചെയ്യപ്പെടുന്നില്ല. ക്ലാസ്സ്‌റൂം പരിശീലനത്തിനായി മാത്രം.' 
                    : '100% Ephemeral: Audio is never saved to disk and clears when closed.'}
                </p>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* =========================================================================
          MODE 2: GUIDED ECHO READING FOR CURRENT PARAGRAPH / STANZA
         ========================================================================= */}
      {activeMode === 'echo' && (
        <div className="space-y-6">
          
          {/* Progress & Section Sync Header */}
          <div className="p-4 rounded-2xl bg-[#20252C] border border-[#3D4652] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => goToSection(currentSectionIndex - 1)}
                disabled={currentSectionIndex === 0}
                className="p-2 rounded-lg bg-[#2B323B] hover:bg-[#3D4652] disabled:opacity-40 text-[#F4EEDC] cursor-pointer"
                title={`Previous ${sectionLabel}`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-3 py-1 rounded-full bg-[#172D2A] text-[#EBCB78] border border-[#31544C] text-xs font-bold">
                {sectionLabel} {currentSectionIndex + 1} of {sections.length}
              </span>
              <button
                onClick={() => goToSection(currentSectionIndex + 1)}
                disabled={currentSectionIndex >= sections.length - 1}
                className="p-2 rounded-lg bg-[#2B323B] hover:bg-[#3D4652] disabled:opacity-40 text-[#F4EEDC] cursor-pointer"
                title={`Next ${sectionLabel}`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-[#3D4652] mx-1">|</span>
              <span className="text-xs sm:text-sm font-bold text-[#9BC9AE]">
                {isPoem ? 'Line' : 'Sentence'} {echoSentenceIndex + 1} of {Math.max(1, echoSentences.length)}
              </span>
            </div>

            {/* Stepper indicator */}
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className={`px-3 py-1 rounded-full ${echoStep === 'model_listening' ? 'bg-[#9BC9AE] text-[#172D2A]' : 'bg-[#172D2A] text-[#C5C9C3]'}`}>
                1. Listen
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C5C9C3]" />
              <span className={`px-3 py-1 rounded-full ${echoStep === 'countdown' || echoStep === 'student_recording' ? 'bg-[#E99A83] text-[#172D2A]' : 'bg-[#172D2A] text-[#C5C9C3]'}`}>
                2. Your Turn
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C5C9C3]" />
              <span className={`px-3 py-1 rounded-full ${echoStep === 'review' ? 'bg-[#EBCB78] text-[#172D2A]' : 'bg-[#172D2A] text-[#C5C9C3]'}`}>
                3. Compare
              </span>
            </div>
          </div>

          {/* Large Sentence / Line Display (Warm Ivory Storybook Sheet) */}
          <div className="p-8 sm:p-10 rounded-2xl surface-paper border-2 border-[#CFC6B0] shadow-paper text-center space-y-6">
            
            <p className="text-2xl sm:text-3xl md:text-4xl font-reading font-semibold text-[#172D2A] leading-[1.6]">
              {echoWords.map((word, idx) => {
                const isActive = echoActiveWordIndex === idx;
                const cleanWord = word.replace(/[^a-zA-Z]/g, '').toLowerCase();

                return (
                  <span
                    key={idx}
                    onClick={() => handleOpenPhonics(cleanWord)}
                    className={`inline-block mx-1.5 my-1 px-2.5 py-1 rounded-xl transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-[#EBCB78] text-[#172D2A] scale-110 shadow-sm font-bold' 
                        : 'text-[#172D2A] hover:bg-[#EAE2CC]'
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </p>

            {/* STEP 1: Listen to Model */}
            {echoStep === 'model_listening' && (
              <div className="space-y-4 pt-4 border-t border-[#CFC6B0]">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {(echoSentenceIndex > 0 || currentSectionIndex > 0) && (
                    <button
                      onClick={handlePrevEchoSentence}
                      className="px-4 py-3.5 rounded-xl bg-[#EAE2CC] hover:bg-[#DFD5BA] border border-[#CFC6B0] text-[#172D2A] text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      ← Prev
                    </button>
                  )}

                  <button
                    onClick={playEchoModelSentence}
                    className={`px-8 py-4 rounded-xl text-base font-bold transition-colors cursor-pointer inline-flex items-center gap-3 ${
                      isPlayingModel
                        ? 'bg-[#EBCB78] text-[#172D2A]'
                        : 'bg-[#172D2A] hover:bg-[#203B35] text-[#F4EEDC] active:scale-95'
                    }`}
                  >
                    <Volume2 className={`w-6 h-6 ${isPlayingModel ? 'text-[#172D2A]' : 'text-[#9BC9AE]'}`} />
                    <span>
                      {isPlayingModel 
                        ? (language === 'ml' ? 'ശ്രദ്ധിച്ചു കേൾക്കൂ...' : 'Listening to Model...') 
                        : (language === 'ml' ? 'മാതൃകാ വായന കേൾക്കാം' : 'Listen to Model Voice')}
                    </span>
                  </button>

                  {(echoSentenceIndex < echoSentences.length - 1 || currentSectionIndex < sections.length - 1) && (
                    <button
                      onClick={handleNextEchoSentence}
                      className="px-4 py-3.5 rounded-xl bg-[#EAE2CC] hover:bg-[#DFD5BA] border border-[#CFC6B0] text-[#172D2A] text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      Skip to Next →
                    </button>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#4A5954]">
                  {language === 'ml' ? 'മാതൃക കഴിഞ്ഞയുടൻ നിങ്ങൾക്കുള്ള ഊഴം വരും!' : 'After listening, it will automatically be your turn to echo!'}
                </p>
              </div>
            )}

            {/* STEP 2: Countdown */}
            {echoStep === 'countdown' && (
              <div className="py-6 space-y-3">
                <div className="w-20 h-20 mx-auto rounded-full bg-[#FBEAE4] text-[#172D2A] border-2 border-[#E99A83] flex items-center justify-center text-4xl font-bold font-mono animate-ping">
                  {echoCountdown}
                </div>
                <h4 className="text-xl font-bold text-[#172D2A]">
                  {language === 'ml' ? 'തയ്യാറാവൂ! നിങ്ങളുടെ ഊഴം...' : 'Get Ready to Echo!'}
                </h4>
              </div>
            )}

            {/* STEP 3: Student Recording */}
            {echoStep === 'student_recording' && (
              <div className="py-6 space-y-5">
                <div className="relative inline-flex items-center justify-center">
                  <motion.div 
                    animate={{ scale: [1, 1.38, 1], opacity: [0.6, 0.15, 0.6] }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute w-36 h-36 rounded-full bg-[#E99A83]/45 pointer-events-none"
                  />
                  <button
                    onClick={stopRecording}
                    className="w-28 h-28 rounded-full bg-[#E99A83] text-[#172D2A] font-bold flex flex-col items-center justify-center shadow-lg cursor-pointer active:scale-95 border-4 border-[#172D2A]"
                  >
                    <Square className="w-8 h-8 fill-current mb-1" />
                    <span className="text-xs font-black uppercase">{language === 'ml' ? 'പൂർത്തിയായി' : 'DONE'}</span>
                  </button>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#172D2A]">
                    {language === 'ml' ? 'ഉറക്കെ വായിക്കൂ! റെക്കോർഡ് ചെയ്യുന്നു...' : 'Read Aloud! Your voice is echoing...'}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A5954] mt-1">
                    {language === 'ml' ? 'വായിച്ചു കഴിഞ്ഞാൽ DONE ബട്ടൺ അമർത്തുക' : 'Tap DONE when you finish'}
                  </p>
                </div>
              </div>
            )}

            {/* STEP 4: Review & Compare Side-by-Side */}
            {echoStep === 'review' && (
              <div className="pt-6 border-t border-[#CFC6B0] space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                  <button
                    onClick={playEchoModelSentence}
                    className="p-4 rounded-xl bg-[#172D2A] border border-[#31544C] text-[#F4EEDC] flex items-center justify-center gap-2 font-bold text-sm hover:bg-[#203B35] cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5 text-[#9BC9AE]" />
                    <span>{language === 'ml' ? 'മാതൃക വീണ്ടും കേൾക്കാം' : 'Listen Model'}</span>
                  </button>

                  <button
                    onClick={toggleStudentAudio}
                    className={`p-4 rounded-xl border font-bold text-sm flex items-center justify-center gap-2 cursor-pointer ${
                      isPlayingStudent
                        ? 'bg-[#EBCB78] text-[#172D2A] border-[#D6B45B]'
                        : 'bg-[#9BC9AE] text-[#172D2A] border-[#7FB596] hover:bg-[#88BCA0]'
                    }`}
                  >
                    <Headphones className="w-5 h-5" />
                    <span>{isPlayingStudent ? 'Listening...' : (language === 'ml' ? 'എന്റെ ശബ്ദം കേൾക്കാം' : 'Play My Echo')}</span>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={startRecording}
                    className="px-4 py-2.5 rounded-xl bg-[#EAE2CC] hover:bg-[#DFD5BA] border border-[#CFC6B0] text-[#172D2A] text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{language === 'ml' ? 'വീണ്ടും പറയാം' : 'Try Again'}</span>
                  </button>

                  <button
                    onClick={handleNextEchoSentence}
                    className="px-6 py-3 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A] text-sm font-bold flex items-center gap-2 cursor-pointer shadow-sm active:scale-95"
                  >
                    <span>
                      {echoSentenceIndex < echoSentences.length - 1
                        ? (isPoem ? 'Next Line →' : 'Next Sentence →')
                        : currentSectionIndex < sections.length - 1
                          ? `Next ${sectionLabel} →`
                          : 'Claim Award! 🌟'}
                    </span>
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* =========================================================================
          PHONICS & SYLLABLE EXPLORER MODAL CARD
         ========================================================================= */}
      <AnimatePresence>
        {selectedPhonicsWord && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#0F1E1C]/85" onClick={() => setSelectedPhonicsWord(null)}>
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full p-6 sm:p-7 rounded-2xl bg-[#20252C] border border-[#3D4652] shadow-editorial text-left space-y-5 relative"
            >
              <button
                onClick={() => setSelectedPhonicsWord(null)}
                className="absolute top-4 right-4 p-2 rounded-xl text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B] cursor-pointer"
                aria-label="Close Phonics Explorer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Word Header + Illustration if matched */}
              <div className="flex items-center gap-4">
                {selectedPhonicsWord.matchedVisual && (
                  <div className="w-16 h-16 rounded-xl bg-[#172D2A] border border-[#31544C] p-1 shrink-0">
                    <VocabularyIllustration2D
                      visualKey={selectedPhonicsWord.matchedVisual}
                      word={selectedPhonicsWord.word}
                      className="w-full h-full"
                    />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9BC9AE] bg-[#172D2A] border border-[#31544C] px-2.5 py-0.5 rounded-full">
                    Phonics & Syllable Explorer
                  </span>
                  <div className="flex items-center justify-between gap-2 mt-1.5">
                    <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#F4EEDC] capitalize truncate">
                      {selectedPhonicsWord.word}
                    </h3>
                    <button
                      onClick={() => pronounceWord(selectedPhonicsWord.word)}
                      className="p-2.5 rounded-xl bg-[#9BC9AE] hover:bg-[#88BCA0] text-[#172D2A] font-bold transition-transform active:scale-95 cursor-pointer shrink-0"
                      title="Hear whole word pronunciation"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs sm:text-sm font-mono text-[#EBCB78] font-semibold">
                      {selectedPhonicsWord.phonetic}
                    </span>
                    {selectedPhonicsWord.ipa && (
                      <span className="text-xs font-mono text-[#C5C9C3]">
                        {selectedPhonicsWord.ipa}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* English Meaning */}
              {selectedPhonicsWord.meaningEn && (
                <div className="p-3.5 rounded-xl surface-paper border border-[#CFC6B0]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4A5954] block mb-0.5">
                    English Meaning:
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#172D2A]">
                    {selectedPhonicsWord.meaningEn}
                  </p>
                </div>
              )}

              {/* Malayalam Meaning (Distinct Noto Sans Malayalam block) */}
              {selectedPhonicsWord.meaningMl && (
                <div className="p-3.5 rounded-xl bg-[#E2F1E8] border border-[#9BC9AE]">
                  <span className="text-xs font-bold text-[#172D2A] block mb-0.5">
                    മലയാളം അർത്ഥം (Malayalam Meaning):
                  </span>
                  <p className="text-base font-bold text-[#172D2A] font-malayalam">
                    {selectedPhonicsWord.meaningMl}
                  </p>
                </div>
              )}

              {/* Syllable Breakdown Buttons */}
              <div className="p-4 rounded-xl bg-[#172D2A] border border-[#31544C] space-y-2.5">
                <span className="text-xs font-bold text-[#C5C9C3] block">
                  {language === 'ml' ? 'അക്ഷരക്കൂട്ടങ്ങൾ തൊട്ടു കേൾക്കാം (Tap Syllables):' : 'Tap each syllable to hear individual sounds:'}
                </span>
                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedPhonicsWord.syllables.map((syl, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => {
                        soundService.play('click');
                        pronounceSyllable(syl);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#EFEAF9] hover:bg-[#E4DCF7] border border-[#C9BCEB] text-[#172D2A] font-mono font-bold text-base flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95 transition-all"
                      title={`Tap to hear syllable "${syl}"`}
                    >
                      <Volume1 className="w-4 h-4 text-[#5D4399]" />
                      <span>{syl}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  pronounceWord(selectedPhonicsWord.word);
                }}
                className="w-full py-3 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <Repeat className="w-4 h-4" />
                <span>{language === 'ml' ? 'വീണ്ടും ഉച്ചാരണം കേൾക്കാം' : 'Listen & Repeat'}</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          STAR READER CELEBRATION MODAL POPUP
         ========================================================================= */}
      <AnimatePresence>
        {showStarBadge && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-[#0F1E1C]/88">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 16 }}
              className="max-w-md w-full p-8 rounded-2xl bg-[#203B35] border-2 border-[#EBCB78] shadow-editorial text-center space-y-6 relative overflow-hidden"
            >
              <div className="relative space-y-3">
                <motion.div 
                  animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-24 h-24 mx-auto rounded-2xl bg-[#EBCB78] text-[#172D2A] flex items-center justify-center shadow-lg"
                >
                  <Trophy className="w-12 h-12 text-[#172D2A]" />
                </motion.div>

                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#9BC9AE]">
                    CLASS 4 ENGLISH • VAAYANA KALARI
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#F4EEDC] font-malayalam">
                    {language === 'ml' ? 'നക്ഷത്ര വായനക്കാരൻ! 🌟' : 'Star Reader of the Day! 🌟'}
                  </h3>
                </div>

                <p className="text-sm text-[#C5C9C3] leading-relaxed">
                  {language === 'ml' 
                    ? 'വളരെ മനോഹരമായി വായിച്ചു! ശബ്ദ വ്യക്തതയ്ക്കും ധൈര്യത്തിനും വലിയൊരു കൈയടി!' 
                    : 'Outstanding reading! A huge round of applause for your confidence, pronunciation, and expression!'}
                </p>

                <div className="p-4 rounded-xl bg-[#172D2A] border border-[#31544C] text-sm font-semibold text-[#EBCB78] flex items-center justify-center gap-2">
                  <Star className="w-4 h-4 fill-current text-[#EBCB78]" />
                  <span>{lesson?.titleEn || 'Reading Practice'}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  soundService.play('click');
                  setShowStarBadge(false);
                }}
                className="w-full py-3.5 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A] font-bold text-sm active:scale-95 transition-all cursor-pointer"
              >
                {language === 'ml' ? 'തുടരുക (Keep Reading)' : 'Awesome! Keep Reading'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default VaayanaKalariStudio;
