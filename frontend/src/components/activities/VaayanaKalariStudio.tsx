import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lesson } from '../../types';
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
  CheckCircle2, 
  MessageSquareQuote,
  Headphones,
  X,
  Volume1,
  ArrowRight,
  Repeat,
  Zap,
  HelpCircle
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

export interface VaayanaKalariStudioProps {
  lesson?: Lesson;
}

interface ReadingPassage {
  id: string;
  category: 'English' | 'Vocabulary';
  titleEn: string;
  titleMl: string;
  source: string;
  textEn: string;
  textMl?: string;
  targetWords?: string[];
}

const DEFAULT_PASSAGES: ReadingPassage[] = [
  {
    id: 'seed-truth-1',
    category: 'English',
    titleEn: "The King's Proclamation",
    titleMl: 'രാജാവിന്റെ വിളംബരം (The King\'s Proclamation)',
    source: 'Class 4 English — Unit 1: The Seed of Truth',
    textEn: 'A long time ago, King Vidyadhara ruled Gandhara. He was an avid gardener and loved flowers and plants. As he had no children, the king made a proclamation across the kingdom to distribute seeds to all children.',
    targetWords: ['proclamation', 'kingdom', 'gardener', 'distribute']
  },
  {
    id: 'seed-truth-2',
    category: 'English',
    titleEn: "Pingala's Daily Care",
    titleMl: 'പിംഗളയുടെ പരിചരണം (Pingala\'s Daily Care)',
    source: 'Class 4 English — Unit 1: The Seed of Truth',
    textEn: 'Pingala took great care of his seed. He sowed it in rich soil and watered it daily, but the seed did not sprout. Weeks passed, yet nothing emerged from the fertile pot.',
    targetWords: ['sprout', 'sowed', 'fertile', 'emerged']
  },
  {
    id: 'seed-truth-3',
    category: 'English',
    titleEn: "The Courage of Pingala",
    titleMl: 'പിംഗളയുടെ ധീരത (The Courage of Pingala)',
    source: 'Class 4 English — Unit 1: The Seed of Truth',
    textEn: 'All the other children went to the palace with pots full of bright, colourful flowers. Pingala was sad, but his father encouraged him. With immense courage and honesty, Pingala carried his empty pot to the royal court.',
    targetWords: ['courage', 'honesty', 'palace', 'encouraged']
  },
  {
    id: 'seed-truth-4',
    category: 'English',
    titleEn: 'The Reward of Truth',
    titleMl: 'സത്യത്തിന്റെ വിജയം (The Reward of Truth)',
    source: 'Class 4 English — Unit 1: The Seed of Truth',
    textEn: '"I admire your honesty, young boy!" smiled the king with great affection. "All other seeds given out were roasted and could never grow. You alone spoke the truth. You shall be my successor and the crown prince of Gandhara!"',
    targetWords: ['admire', 'roasted', 'affection', 'successor']
  }
];

type KalariMode = 'studio' | 'echo' | 'shadow';
type EchoStep = 'model_listening' | 'countdown' | 'student_recording' | 'review';

export const VaayanaKalariStudio: React.FC<VaayanaKalariStudioProps> = ({ lesson }) => {
  const { language } = useLanguage();

  // Active Kalari mode: Solo Studio, Echo Reading ("കൂടെ വായിക്കാം"), Shadow Reading ("നിഴൽ വായന")
  const [activeMode, setActiveMode] = useState<KalariMode>('studio');

  // Dynamically extract reading passages from the active English lesson
  const availablePassages = useMemo(() => {
    if (!lesson) return DEFAULT_PASSAGES;

    const lessonPassages: ReadingPassage[] = [];
    const vocabWords = (lesson.vocabulary || []).map(v => v.word.trim());

    // 1. Extract from lesson slides
    (lesson.slides || []).forEach((s, idx) => {
      const text = s.contentEn || '';
      if (text.trim().length > 15) {
        const relevantVocab = vocabWords.filter(vw => 
          text.toLowerCase().includes(vw.toLowerCase())
        );
        const targetWords = relevantVocab.length > 0 
          ? relevantVocab 
          : (vocabWords.length > 0 ? vocabWords.slice(0, 4) : ['honesty', 'truth', 'courage']);

        lessonPassages.push({
          id: `lesson-slide-${idx}`,
          category: 'English',
          titleEn: s.titleEn || `${lesson.titleEn} (Part ${idx + 1})`,
          titleMl: s.titleMl || `${lesson.titleMl || lesson.titleEn} (ഭാഗം ${idx + 1})`,
          source: lesson.titleEn,
          textEn: text,
          textMl: s.contentMl,
          targetWords
        });
      }
    });

    // 2. If no slides or very few, supplement from concepts
    if (lessonPassages.length === 0 && lesson.concepts && lesson.concepts.length > 0) {
      lesson.concepts.forEach((c, idx) => {
        const text = c.explanationEn || '';
        if (text.trim().length > 15) {
          lessonPassages.push({
            id: `lesson-concept-${idx}`,
            category: 'English',
            titleEn: c.titleEn || `Concept ${idx + 1}`,
            titleMl: c.titleMl || `ആശയം ${idx + 1}`,
            source: lesson.titleEn,
            textEn: text,
            textMl: c.explanationMl,
            targetWords: vocabWords.slice(0, 4)
          });
        }
      });
    }

    return lessonPassages.length > 0 ? lessonPassages : DEFAULT_PASSAGES;
  }, [lesson]);

  // Passage state
  const [selectedPassage, setSelectedPassage] = useState<ReadingPassage>(() => availablePassages[0] || DEFAULT_PASSAGES[0]);
  const [customText, setCustomText] = useState('');
  const [isCustomMode, setIsCustomMode] = useState(false);

  // Active reading text string
  const activeText = isCustomMode 
    ? customText 
    : (selectedPassage.textEn || '');
  
  const words = useMemo(() => activeText.split(/\s+/).filter(Boolean), [activeText]);

  // Break active passage into sentences for Echo Mode
  const sentences = useMemo(() => {
    const raw = activeText.match(/[^.!?]+[.!?]+|\s*[^.!?]+$/g);
    return raw ? raw.map(s => s.trim()).filter(Boolean) : [activeText];
  }, [activeText]);

  // Phonics Explorer modal state
  const [selectedPhonicsWord, setSelectedPhonicsWord] = useState<WordPhonicsInfo | null>(null);

  // Speed mode for Solo Studio & Shadow Reading: 'slow' (0.75x) | 'normal' (1.0x) | 'fast' (1.25x)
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
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);

  // Celebration state
  const [showStarBadge, setShowStarBadge] = useState(false);

  // =========================================================================
  // ECHO READING MODE STATE ("കൂടെ വായിക്കാം")
  // =========================================================================
  const [echoSentenceIndex, setEchoSentenceIndex] = useState(0);
  const [echoStep, setEchoStep] = useState<EchoStep>('model_listening');
  const [echoCountdown, setEchoCountdown] = useState(3);
  const [echoActiveWordIndex, setEchoActiveWordIndex] = useState<number | null>(null);

  // Audio refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const studentAudioRef = useRef<HTMLAudioElement | null>(null);
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Reset passage if available passages list changes
  useEffect(() => {
    if (availablePassages.length > 0 && !isCustomMode) {
      setSelectedPassage(availablePassages[0]);
    }
  }, [availablePassages]);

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
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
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
    setIsPlayingStudent(false);
    setActiveWordIndex(null);
    setEchoActiveWordIndex(null);
  };

  // Open Phonics & Syllable Explorer for any tapped word (or difficult target word)
  const handleOpenPhonics = (rawWord: string) => {
    soundService.play('click');
    const info = getWordPhonicsInfo(rawWord);
    setSelectedPhonicsWord(info);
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

  // Play student's recorded audio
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
  // 2. Model Audio Reading (SpeechSynthesis with Karaoke highlight)
  // =========================================================================
  const toggleModelAudio = () => {
    soundService.play('click');
    if (isPlayingModel) {
      window.speechSynthesis.cancel();
      setIsPlayingModel(false);
      setActiveWordIndex(null);
      return;
    }

    stopAllMedia();

    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis not supported in this browser.');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(activeText);
    utterance.rate = playbackSpeed === 'slow' ? 0.75 : playbackSpeed === 'fast' ? 1.2 : 0.95;
    utterance.pitch = 1.05;
    utterance.lang = 'en-US';

    utterance.onboundary = (e) => {
      if (e.name === 'word') {
        const textUpToChar = activeText.substring(0, e.charIndex);
        const wordIdx = textUpToChar.split(/\s+/).filter(Boolean).length;
        setActiveWordIndex(wordIdx);
      }
    };

    utterance.onend = () => {
      setIsPlayingModel(false);
      setActiveWordIndex(null);
    };

    utterance.onerror = () => {
      setIsPlayingModel(false);
      setActiveWordIndex(null);
    };

    window.speechSynthesis.speak(utterance);
    setIsPlayingModel(true);
  };

  // =========================================================================
  // 3. ECHO READING ENGINE WORKFLOW ("കൂടെ വായിക്കാം")
  // =========================================================================
  const currentEchoSentence = sentences[echoSentenceIndex] || sentences[0] || '';
  const echoWords = useMemo(() => currentEchoSentence.split(/\s+/).filter(Boolean), [currentEchoSentence]);

  // Step 1: Model voice reads the current sentence
  const playEchoModelSentence = () => {
    stopAllMedia();
    setEchoStep('model_listening');
    setEchoActiveWordIndex(null);

    const utterance = new SpeechSynthesisUtterance(currentEchoSentence);
    utterance.rate = 0.85; // Clear model pace for Class 4 students
    utterance.pitch = 1.05;
    utterance.lang = 'en-US';

    utterance.onboundary = (e) => {
      if (e.name === 'word') {
        const textUpToChar = currentEchoSentence.substring(0, e.charIndex);
        const wordIdx = textUpToChar.split(/\s+/).filter(Boolean).length;
        setEchoActiveWordIndex(wordIdx);
      }
    };

    utterance.onend = () => {
      setIsPlayingModel(false);
      setEchoActiveWordIndex(null);
      // Auto-trigger countdown to student's echo
      startEchoCountdown();
    };

    utterance.onerror = () => {
      setIsPlayingModel(false);
      setEchoActiveWordIndex(null);
    };

    window.speechSynthesis.speak(utterance);
    setIsPlayingModel(true);
  };

  // Step 2: 3-second visual countdown to recording
  const startEchoCountdown = () => {
    setEchoStep('countdown');
    setEchoCountdown(3);

    let count = 3;
    const cdInterval = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setEchoCountdown(count);
        soundService.play('click');
      } else {
        clearInterval(cdInterval);
        startRecording();
        setEchoStep('student_recording');
      }
    }, 1000);
  };

  // Step 4: Advance to next sentence
  const handleNextEchoSentence = () => {
    soundService.play('correct');
    if (echoSentenceIndex < sentences.length - 1) {
      setEchoSentenceIndex(prev => prev + 1);
      setEchoStep('model_listening');
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
        setRecordedAudioUrl(null);
      }
    } else {
      // Completed all sentences in passage
      handleClaimStarReader();
    }
  };

  // =========================================================================
  // 4. Star Reader Award Celebration
  // =========================================================================
  const handleClaimStarReader = () => {
    setShowStarBadge(true);
    triggerSuccessCelebration({ intensity: 'milestone', y: 0.45 });
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-6 select-none font-sans max-w-5xl mx-auto">
      
      {/* Top Banner: Kalari Studio Identity & Reading Mode Selector */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-[#0C1024] via-[#121630] to-[#0C1024] border border-violet-500/30 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-cyan-500 text-white flex items-center justify-center font-black shadow-lg shadow-violet-900/40">
            <Mic className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300 bg-cyan-950/80 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                {language === 'ml' ? 'ഇംഗ്ലീഷ് വായനാ കളരി' : 'Kalari: English Reading'}
              </span>
              <span className="text-[11px] font-bold text-amber-300 bg-amber-950/80 border border-amber-500/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>Class 4 SCERT</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
              {language === 'ml' ? 'വായനാ കളരി & എക്കോ സ്റ്റുഡിയോ' : 'Vaayana Kalari Reading Studio'}
            </h2>
            <p className="text-xs text-slate-300">
              {language === 'ml' 
                ? 'വാക്കുകൾ തൊട്ട് ഉച്ചാരണം കേൾക്കാം, മാതൃകയ്ക്കൊപ്പം കൂടെ വായിക്കാം!' 
                : 'Tap words for phonics, echo with model voice, and celebrate fluency!'}
            </p>
          </div>
        </div>

        {/* Reading Mode Switcher Tabs */}
        <div className="flex items-center gap-2 bg-[#070A14] p-1.5 rounded-2xl border border-white/10">
          <button
            onClick={() => {
              soundService.play('click');
              stopAllMedia();
              setActiveMode('studio');
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeMode === 'studio' 
                ? 'bg-violet-600 text-white shadow-md' 
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {language === 'ml' ? 'സ്വതന്ത്ര വായന' : 'Solo Studio'}
          </button>

          <button
            onClick={() => {
              soundService.play('click');
              stopAllMedia();
              setActiveMode('echo');
              setEchoStep('model_listening');
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeMode === 'echo' 
                ? 'bg-emerald-600 text-white shadow-md' 
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Repeat className="w-3.5 h-3.5 text-emerald-300" />
            <span>{language === 'ml' ? 'കൂടെ വായിക്കാം (Echo)' : 'Echo Reading'}</span>
          </button>

          <button
            onClick={() => {
              soundService.play('click');
              stopAllMedia();
              setActiveMode('shadow');
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeMode === 'shadow' 
                ? 'bg-cyan-600 text-white shadow-md' 
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-cyan-300" />
            <span>{language === 'ml' ? 'നിഴൽ വായന (Shadow)' : 'Shadow Reading'}</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          MODE 1 & 3: SOLO STUDIO & SHADOW READING VIEW
         ========================================================================= */}
      {activeMode !== 'echo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left Column: Passage Selector & Active Reading Stage (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">

            {/* Passage Quick-Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {availablePassages.map((p) => {
                const isSelected = !isCustomMode && selectedPassage.id === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      soundService.play('click');
                      setIsCustomMode(false);
                      setSelectedPassage(p);
                      stopAllMedia();
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all cursor-pointer border ${
                      isSelected 
                        ? 'bg-violet-600 text-white border-violet-400 shadow-md shadow-violet-950/60' 
                        : 'bg-[#0E1326] text-slate-300 hover:text-white border-white/10 hover:border-violet-500/40'
                    }`}
                  >
                    📖 {language === 'ml' ? p.titleMl : p.titleEn}
                  </button>
                );
              })}
              
              {/* Custom Teacher Text Toggle */}
              <button
                onClick={() => {
                  soundService.play('click');
                  setIsCustomMode(true);
                  stopAllMedia();
                }}
                className={`px-3 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all cursor-pointer border flex items-center gap-1.5 ${
                  isCustomMode 
                    ? 'bg-amber-600 text-white border-amber-400 shadow-md' 
                    : 'bg-[#0E1326] text-slate-300 hover:text-white border-white/10'
                }`}
              >
                <MessageSquareQuote className="w-3.5 h-3.5 text-amber-300" />
                <span>{language === 'ml' ? 'സ്വന്തം വാചകം' : 'Custom Text'}</span>
              </button>
            </div>

            {/* Big Reading Teleprompter Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#090D1E] border-2 border-violet-500/30 shadow-2xl relative overflow-hidden">
              
              {/* Source Badge & Speed Control */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs font-bold text-slate-400">
                <span className="flex items-center gap-2 text-cyan-300">
                  <BookOpen className="w-4 h-4 text-cyan-300" />
                  <span>{isCustomMode ? (language === 'ml' ? 'അധ്യാപിക നൽകിയ വാചകം' : 'Teacher Custom Passage') : selectedPassage.source}</span>
                </span>
                
                {/* Speed selector */}
                <div className="flex items-center gap-1.5 bg-[#050814] px-2.5 py-1 rounded-xl border border-white/10">
                  <Gauge className="w-3.5 h-3.5 text-slate-400" />
                  <button
                    onClick={() => setPlaybackSpeed('slow')}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${playbackSpeed === 'slow' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-400'}`}
                  >
                    0.75x
                  </button>
                  <button
                    onClick={() => setPlaybackSpeed('normal')}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${playbackSpeed === 'normal' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-400'}`}
                  >
                    1.0x
                  </button>
                  <button
                    onClick={() => setPlaybackSpeed('fast')}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${playbackSpeed === 'fast' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-400'}`}
                  >
                    1.25x
                  </button>
                </div>
              </div>

              {/* Reading Content */}
              <div className="py-6 min-h-[160px] flex items-center justify-center">
                {isCustomMode ? (
                  <textarea
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder={language === 'ml' ? 'സ്മാർട്ട്ബോർഡിൽ കുട്ടികൾക്ക് വായിക്കാനുള്ള വാചകം ഇവിടെ ടൈപ്പ് ചെയ്യുക...' : 'Type or paste any sentence for children to read aloud on the smartboard...'}
                    rows={4}
                    className="w-full bg-[#050711] text-white text-lg sm:text-xl font-bold p-4 rounded-2xl border border-violet-500/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 resize-none"
                  />
                ) : (
                  <p className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-relaxed tracking-wide text-center font-malayalam select-text">
                    {words.map((word, idx) => {
                      const isWordActive = activeWordIndex === idx;
                      const cleanWord = word.replace(/[.,!?"']/g, '').toLowerCase();
                      const isTargetWord = selectedPassage.targetWords?.some(tw => tw.toLowerCase() === cleanWord);

                      return (
                        <span
                          key={idx}
                          onClick={() => handleOpenPhonics(cleanWord)}
                          className={`inline-block mx-1.5 my-1 px-2 py-0.5 rounded-lg transition-all duration-150 cursor-pointer ${
                            isWordActive 
                              ? 'bg-amber-400 text-slate-950 scale-110 shadow-lg shadow-amber-500/50 font-black' 
                              : isTargetWord 
                                ? 'text-cyan-300 border-b-2 border-cyan-400 bg-cyan-950/40 hover:bg-cyan-500/30 font-bold' 
                                : 'text-slate-100 hover:text-cyan-200 hover:bg-white/5'
                          }`}
                          title={`Tap to explore phonics & pronunciation for "${cleanWord}"`}
                        >
                          {word}
                        </span>
                      );
                    })}
                  </p>
                )}
              </div>

              {/* Target Vocabulary Chips (Tap to open Phonics card) */}
              {selectedPassage.targetWords && selectedPassage.targetWords.length > 0 && !isCustomMode && (
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400" />
                    <span>{language === 'ml' ? 'പ്രധാന വാക്കുകൾ (ശബ്ദവും അർത്ഥവും):' : 'Key Vocabulary & Phonics:'}</span>
                  </span>
                  {selectedPassage.targetWords.map((tw, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleOpenPhonics(tw)}
                      className="text-xs font-bold px-3 py-1.5 rounded-full bg-cyan-950/70 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-200 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-sm"
                      title={`Click to open Phonics Explorer for "${tw}"`}
                    >
                      <Volume2 className="w-3 h-3 text-cyan-300" />
                      <span>{tw}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Model Voice Playback Strip */}
            <div className="p-4 rounded-2xl bg-[#0D1226] border border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold">
                  <Volume2 className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {activeMode === 'shadow'
                      ? (language === 'ml' ? 'നിഴൽ വായന (Shadow Reading with Model)' : 'Shadow Reading: Read Along')
                      : (language === 'ml' ? 'അധ്യാപികയുടെ മാതൃകാ വായന (Model Voice)' : 'Teacher Model Reading')}
                  </h4>
                  <p className="text-xs text-slate-300">
                    {activeMode === 'shadow'
                      ? (language === 'ml' ? 'മോഡൽ ശബ്ദത്തോടൊപ്പം ഒരേ താളത്തിൽ ഉറക്കെ വായിക്കാം' : 'Read aloud simultaneously as words light up')
                      : (language === 'ml' ? 'ശരിയായ ഉച്ചാരണവും താളവും ശ്രദ്ധിക്കുക' : 'Listen to clear pronunciation and word rhythm')}
                  </p>
                </div>
              </div>

              <button
                onClick={toggleModelAudio}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  isPlayingModel 
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/40 animate-pulse' 
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/50'
                }`}
              >
                {isPlayingModel ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>{language === 'ml' ? 'നിർത്തുക' : 'Pause'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{activeMode === 'shadow' ? (language === 'ml' ? 'കൂടെ വായിക്കാം' : 'Start Shadowing') : (language === 'ml' ? 'മാതൃക കേൾക്കാം' : 'Listen Model')}</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Right Column: Microphone Deck & Student Echo Station (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">

            {/* Microphone Live Console */}
            <div className="p-6 rounded-3xl bg-[#0B0F22] border-2 border-violet-500/40 shadow-xl flex flex-col items-center justify-center text-center space-y-5">
              
              <div>
                <span className="text-xs font-mono font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-violet-950/80 border border-violet-500/40 text-violet-300">
                  {isRecording 
                    ? (language === 'ml' ? '🔴 റെക്കോർഡിംഗ് നടക്കുന്നു...' : '🔴 Recording Live...') 
                    : (recordedAudioUrl ? (language === 'ml' ? '✅ റെക്കോർഡിംഗ് തയ്യാറാണ്' : '✅ Audio Ready') : (language === 'ml' ? 'മൈക്ക് തയ്യാറാണ്' : 'Ready to Read'))}
                </span>
                <div className="text-3xl font-mono font-black text-white mt-2">
                  {formatTime(recordDuration)}
                </div>
              </div>

              {/* Giant Tactile Mic Button */}
              <div className="relative flex items-center justify-center my-2">
                {isRecording && (
                  <>
                    <motion.div 
                      animate={{ scale: [1, 1.45, 1], opacity: [0.6, 0.1, 0.6] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute w-36 h-36 rounded-full bg-rose-500/30 pointer-events-none"
                    />
                    <motion.div 
                      animate={{ scale: [1, 1.25, 1], opacity: [0.8, 0.2, 0.8] }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute w-32 h-32 rounded-full bg-rose-500/40 pointer-events-none"
                    />
                  </>
                )}

                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all shadow-2xl cursor-pointer active:scale-95 border-4 ${
                    isRecording 
                      ? 'bg-gradient-to-tr from-rose-600 to-red-500 border-white text-white shadow-rose-900/80 scale-105' 
                      : 'bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-500 border-violet-300/40 hover:border-white text-white shadow-violet-950/90 hover:scale-105'
                  }`}
                  title={isRecording ? 'Stop Recording' : 'Start Recording'}
                >
                  {isRecording ? (
                    <>
                      <Square className="w-9 h-9 fill-current text-white mb-1" />
                      <span className="text-[11px] font-black uppercase tracking-wider">{language === 'ml' ? 'നിർത്തുക' : 'STOP'}</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-10 h-10 text-white mb-1" />
                      <span className="text-[11px] font-black uppercase tracking-wider">{language === 'ml' ? 'വായിക്കാം' : 'RECORD'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Live Volume Waveform Meter */}
              <div className="w-full space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 px-1">
                  <span>{language === 'ml' ? 'ശബ്ദ തരംഗം' : 'Voice Signal'}</span>
                  <span className="font-mono text-cyan-300">{isRecording ? `${micVolume}%` : 'Idle'}</span>
                </div>
                <div className="h-3 w-full bg-[#050814] rounded-full overflow-hidden border border-white/10 flex items-center p-0.5">
                  <motion.div
                    className={`h-full rounded-full transition-all duration-75 ${
                      micVolume > 70 
                        ? 'bg-gradient-to-r from-cyan-400 to-rose-500' 
                        : 'bg-gradient-to-r from-violet-500 to-cyan-400'
                    }`}
                    style={{ width: `${isRecording ? Math.max(8, micVolume) : 0}%` }}
                  />
                </div>
              </div>

              {micError && (
                <p className="text-xs text-rose-300 bg-rose-950/80 border border-rose-600/60 p-2.5 rounded-xl">
                  {micError}
                </p>
              )}

              {/* Echo Playback Controls */}
              {recordedAudioUrl && !isRecording && (
                <div className="w-full pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={toggleStudentAudio}
                      className={`flex-1 py-3 px-4 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg ${
                        isPlayingStudent 
                          ? 'bg-amber-400 text-slate-950 shadow-amber-500/40 animate-pulse' 
                          : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-cyan-950/80 active:scale-95'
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
                      className="p-3 rounded-xl bg-[#121832] hover:bg-violet-900/50 text-slate-200 border border-white/10 transition-all cursor-pointer"
                      title={language === 'ml' ? 'വീണ്ടും റെക്കോർഡ് ചെയ്യുക' : 'Re-record'}
                    >
                      <RotateCcw className="w-4 h-4 text-violet-300" />
                    </button>
                  </div>

                  <button
                    onClick={handleClaimStarReader}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-950/60 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer border border-amber-300/40"
                  >
                    <Trophy className="w-4 h-4 text-slate-950" />
                    <span>{language === 'ml' ? 'നക്ഷത്ര വായനക്കാരൻ അവാർഡ്! 🌟' : 'Claim Star Reader Award! 🌟'}</span>
                  </button>
                </div>
              )}

              <p className="text-[10px] text-slate-400 leading-tight">
                🔒 {language === 'ml' 
                  ? 'ശബ്ദം സേവ് ചെയ്യപ്പെടുന്നില്ല. ക്ലാസ്സ്‌റൂം പരിശീലനത്തിനായി മാത്രം.' 
                  : '100% Ephemeral: Audio is never saved to disk and clears when closed.'}
              </p>
            </div>

          </div>

        </div>
      )}

      {/* =========================================================================
          MODE 2: GUIDED ECHO READING WORKFLOW ("കൂടെ വായിക്കാം")
         ========================================================================= */}
      {activeMode === 'echo' && (
        <div className="space-y-6">
          
          {/* Progress Header */}
          <div className="p-4 rounded-2xl bg-[#090D1E] border border-emerald-500/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 flex items-center justify-center text-xs font-black">
                {echoSentenceIndex + 1}
              </span>
              <span className="text-xs font-bold text-white">
                {language === 'ml' ? `വാചകം ${echoSentenceIndex + 1} / ${sentences.length}` : `Sentence ${echoSentenceIndex + 1} of ${sentences.length}`}
              </span>
            </div>

            {/* Stepper indicator */}
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className={`px-2.5 py-1 rounded-full ${echoStep === 'model_listening' ? 'bg-cyan-500 text-slate-950' : 'bg-white/10 text-slate-400'}`}>
                1. Listen
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              <span className={`px-2.5 py-1 rounded-full ${echoStep === 'countdown' || echoStep === 'student_recording' ? 'bg-rose-500 text-white' : 'bg-white/10 text-slate-400'}`}>
                2. Your Turn
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              <span className={`px-2.5 py-1 rounded-full ${echoStep === 'review' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-400'}`}>
                3. Compare
              </span>
            </div>
          </div>

          {/* Large Sentence Display */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#0A0E24] border-2 border-emerald-500/40 shadow-2xl text-center space-y-6">
            
            <p className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-relaxed tracking-wide font-malayalam">
              {echoWords.map((word, idx) => {
                const isActive = echoActiveWordIndex === idx;
                const cleanWord = word.replace(/[.,!?"']/g, '').toLowerCase();

                return (
                  <span
                    key={idx}
                    onClick={() => handleOpenPhonics(cleanWord)}
                    className={`inline-block mx-1.5 my-1 px-2.5 py-1 rounded-xl transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-amber-400 text-slate-950 scale-110 shadow-lg shadow-amber-500/50 font-black' 
                        : 'text-slate-100 hover:text-cyan-300 hover:bg-white/5'
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </p>

            {/* STEP 1: Listen to Model */}
            {echoStep === 'model_listening' && (
              <div className="space-y-4 pt-4 border-t border-white/10">
                <button
                  onClick={playEchoModelSentence}
                  className={`px-8 py-4 rounded-2xl text-base font-black transition-all cursor-pointer inline-flex items-center gap-3 ${
                    isPlayingModel
                      ? 'bg-amber-400 text-slate-950 shadow-xl shadow-amber-500/50 animate-pulse'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-950/60 active:scale-95'
                  }`}
                >
                  <Volume2 className="w-6 h-6" />
                  <span>
                    {isPlayingModel 
                      ? (language === 'ml' ? 'ശ്രദ്ധിച്ചു കേൾക്കൂ...' : 'Listening to Teacher...') 
                      : (language === 'ml' ? 'മാതൃകാ വായന കേൾക്കാം' : 'Listen to Model Voice')}
                  </span>
                </button>
                <p className="text-xs text-slate-400">
                  {language === 'ml' ? 'മാതൃക കഴിഞ്ഞയുടൻ നിങ്ങൾക്കുള്ള ഊഴം വരും!' : 'After listening, it will automatically be your turn to echo!'}
                </p>
              </div>
            )}

            {/* STEP 2: Countdown */}
            {echoStep === 'countdown' && (
              <div className="py-6 space-y-3">
                <div className="w-20 h-20 mx-auto rounded-full bg-rose-500/20 text-rose-400 border-2 border-rose-400 flex items-center justify-center text-4xl font-black font-mono animate-ping">
                  {echoCountdown}
                </div>
                <h4 className="text-xl font-bold text-rose-300">
                  {language === 'ml' ? 'തയ്യാറാവൂ! നിങ്ങളുടെ ഊഴം...' : 'Get Ready to Echo!'}
                </h4>
              </div>
            )}

            {/* STEP 3: Student Recording */}
            {echoStep === 'student_recording' && (
              <div className="py-6 space-y-5">
                <div className="relative inline-flex items-center justify-center">
                  <motion.div 
                    animate={{ scale: [1, 1.4, 1], opacity: [0.7, 0.1, 0.7] }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute w-36 h-36 rounded-full bg-rose-500/30 pointer-events-none"
                  />
                  <button
                    onClick={stopRecording}
                    className="w-28 h-28 rounded-full bg-gradient-to-tr from-rose-600 to-red-500 text-white font-black flex flex-col items-center justify-center shadow-2xl cursor-pointer active:scale-95 border-4 border-white"
                  >
                    <Square className="w-8 h-8 fill-current mb-1" />
                    <span className="text-xs uppercase">{language === 'ml' ? 'പൂർത്തിയായി' : 'DONE'}</span>
                  </button>
                </div>
                <div>
                  <h4 className="text-lg font-black text-rose-300 animate-pulse">
                    {language === 'ml' ? 'ഉറക്കെ വായിക്കൂ! റെക്കോർഡ് ചെയ്യുന്നു...' : 'Read Aloud! Your voice is echoing...'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    {language === 'ml' ? 'വായിച്ചു കഴിഞ്ഞാൽ DONE ബട്ടൺ അമർത്തുക' : 'Tap DONE when you finish the sentence'}
                  </p>
                </div>
              </div>
            )}

            {/* STEP 4: Review & Compare Side-by-Side */}
            {echoStep === 'review' && (
              <div className="pt-6 border-t border-white/10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                  
                  {/* Model Voice Button */}
                  <button
                    onClick={playEchoModelSentence}
                    className="p-4 rounded-2xl bg-[#121630] border border-cyan-500/40 text-cyan-200 flex items-center justify-center gap-2 font-bold text-sm hover:bg-cyan-950/50 cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5 text-cyan-400" />
                    <span>{language === 'ml' ? 'മാതൃക വീണ്ടും കേൾക്കാം' : 'Listen Model'}</span>
                  </button>

                  {/* Student Echo Button */}
                  <button
                    onClick={toggleStudentAudio}
                    className={`p-4 rounded-2xl border font-bold text-sm flex items-center justify-center gap-2 cursor-pointer ${
                      isPlayingStudent
                        ? 'bg-amber-400 text-slate-950 border-amber-300 animate-pulse'
                        : 'bg-emerald-600 text-white border-emerald-400 hover:bg-emerald-500'
                    }`}
                  >
                    <Headphones className="w-5 h-5" />
                    <span>{isPlayingStudent ? 'Listening...' : (language === 'ml' ? 'എന്റെ ശബ്ദം കേൾക്കാം' : 'Play My Echo')}</span>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={startRecording}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{language === 'ml' ? 'വീണ്ടും പറയാം' : 'Try Again'}</span>
                  </button>

                  <button
                    onClick={handleNextEchoSentence}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 text-sm font-black flex items-center gap-2 cursor-pointer shadow-lg active:scale-95"
                  >
                    <span>{echoSentenceIndex < sentences.length - 1 ? (language === 'ml' ? 'അടുത്ത വാചകം →' : 'Next Sentence →') : (language === 'ml' ? 'അവാർഡ് നേടൂ! 🌟' : 'Claim Award! 🌟')}</span>
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* =========================================================================
          PHONICS & SYLLABLE EXPLORER MODAL CARD
          Interactive syllable breakdown & pronunciation card
         ========================================================================= */}
      <AnimatePresence>
        {selectedPhonicsWord && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 15 }}
              className="max-w-md w-full p-6 sm:p-7 rounded-3xl bg-[#0F142E] border-2 border-cyan-400 shadow-2xl text-left space-y-5 relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhonicsWord(null)}
                className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Word Header */}
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300 bg-cyan-950 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                  Phonics & Syllable Explorer
                </span>
                <div className="flex items-center justify-between gap-3 mt-2">
                  <h3 className="text-3xl font-black text-white capitalize">
                    {selectedPhonicsWord.word}
                  </h3>
                  <button
                    onClick={() => pronounceWord(selectedPhonicsWord.word)}
                    className="p-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-transform active:scale-95 cursor-pointer shadow-lg shadow-cyan-950/80"
                    title="Hear whole word pronunciation"
                  >
                    <Volume2 className="w-6 h-6" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-mono text-cyan-300 font-bold">
                    {selectedPhonicsWord.phonetic}
                  </span>
                  {selectedPhonicsWord.ipa && (
                    <span className="text-xs font-mono text-slate-400">
                      {selectedPhonicsWord.ipa}
                    </span>
                  )}
                </div>
              </div>

              {/* Syllable Breakdown Buttons */}
              <div className="p-4 rounded-2xl bg-[#090D1E] border border-violet-500/30 space-y-2">
                <span className="text-xs font-bold text-slate-300 block">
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
                      className="px-4 py-2.5 rounded-xl bg-violet-950/80 hover:bg-violet-900 border-2 border-violet-400/60 text-white font-mono font-black text-base flex items-center gap-2 cursor-pointer shadow-md hover:scale-105 active:scale-95 transition-all"
                      title={`Tap to hear syllable "${syl}"`}
                    >
                      <Volume1 className="w-4 h-4 text-violet-300" />
                      <span>{syl}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Malayalam Meaning */}
              {selectedPhonicsWord.meaningMl && (
                <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
                  <span className="text-[11px] font-bold text-emerald-300 block mb-0.5">
                    മലയാള അർത്ഥം (Meaning):
                  </span>
                  <p className="text-sm font-bold text-emerald-100 font-malayalam">
                    {selectedPhonicsWord.meaningMl}
                  </p>
                </div>
              )}

              {/* Example Sentence */}
              {selectedPhonicsWord.exampleEn && (
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10">
                  <span className="text-[11px] font-bold text-slate-400 block mb-0.5">
                    Example Sentence:
                  </span>
                  <p className="text-xs font-medium text-slate-200 italic">
                    "{selectedPhonicsWord.exampleEn}"
                  </p>
                </div>
              )}

              {/* Action */}
              <button
                onClick={() => {
                  pronounceWord(selectedPhonicsWord.word);
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95"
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
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-[#060814]/90 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="max-w-md w-full p-8 rounded-3xl bg-gradient-to-b from-[#161D3B] to-[#0A0D1E] border-2 border-amber-400 shadow-2xl text-center space-y-6 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-radial from-amber-500/20 via-transparent to-transparent pointer-events-none" />

              <div className="relative space-y-3">
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 via-orange-400 to-amber-200 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/50"
                >
                  <Trophy className="w-12 h-12 text-slate-950 fill-current" />
                </motion.div>

                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-widest text-amber-300">
                    CLASS 4 ENGLISH • VAAYANA KALARI
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white font-malayalam">
                    {language === 'ml' ? 'നക്ഷത്ര വായനക്കാരൻ! 🌟' : 'Star Reader of the Day! 🌟'}
                  </h3>
                </div>

                <p className="text-sm text-slate-200 leading-relaxed">
                  {language === 'ml' 
                    ? 'വളരെ മനോഹരമായി വായിച്ചു! ശബ്ദ വ്യക്തതയ്ക്കും ധൈര്യത്തിനും വലിയൊരു കൈയടി!' 
                    : 'Outstanding reading! A huge round of applause for your confidence, pronunciation, and expression!'}
                </p>

                <div className="p-4 rounded-2xl bg-[#090D1E] border border-amber-400/30 text-xs font-bold text-amber-200 flex items-center justify-center gap-2">
                  <Star className="w-4 h-4 fill-current text-amber-400" />
                  <span>{selectedPassage.titleEn} ({selectedPassage.source})</span>
                </div>
              </div>

              <button
                onClick={() => {
                  soundService.play('click');
                  setShowStarBadge(false);
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 text-slate-950 font-black text-sm shadow-xl shadow-amber-950/60 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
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
