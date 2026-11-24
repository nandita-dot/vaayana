import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Maximize2, 
  Minimize2, 
  Type, 
  Volume2, 
  VolumeX, 
  PenTool, 
  RefreshCcw 
} from 'lucide-react';

interface SmartboardControlsProps {
  onFontSizeChange: (scale: number) => void;
  audioTextEn?: string;
  audioTextMl?: string;
  onToggleDrawing?: () => void;
  isDrawingEnabled?: boolean;
}

export const SmartboardControls: React.FC<SmartboardControlsProps> = ({
  onFontSizeChange,
  audioTextEn = '',
  audioTextMl = '',
  onToggleDrawing,
  isDrawingEnabled = false
}) => {
  const { language, t } = useLanguage();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Fullscreen toggle for classroom smartboards
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Magnify font size (100% -> 115% -> 130% -> 100%) for back row visibility
  const cycleFontSize = () => {
    let newScale = 1;
    if (fontScale === 1) newScale = 1.15;
    else if (fontScale === 1.15) newScale = 1.3;
    else newScale = 1;

    setFontScale(newScale);
    onFontSizeChange(newScale);
  };

  // Browser offline speech synthesis (Bilingual Malayalam & English fallback)
  const toggleAudioNarration = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported on this browser.');
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    const textToSpeak = language === 'ml' 
      ? (audioTextMl || audioTextEn) 
      : (audioTextEn || audioTextMl);

    if (!textToSpeak) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = language === 'ml' ? 'ml-IN' : 'en-IN';
    utterance.rate = 0.9; // Clear, comfortable teaching pace for primary students

    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 bg-[#121630]/90 p-2 rounded-2xl border border-violet-500/25 shadow-xl backdrop-blur-xl">
      
      {/* Fullscreen Smartboard Mode */}
      <button
        onClick={toggleFullscreen}
        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
          isFullscreen 
            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-900/50 border border-violet-400/40' 
            : 'bg-[#070A14] text-[#F1F4FF] hover:bg-[#1A2044] border border-violet-500/20'
        }`}
        title={isFullscreen ? t('exitFullscreen') : t('fullscreen')}
      >
        {isFullscreen ? <Minimize2 className="w-4 h-4 text-cyan-300" /> : <Maximize2 className="w-4 h-4 text-cyan-300" />}
        <span className="hidden sm:inline">
          {isFullscreen ? t('exitFullscreen') : t('fullscreen')}
        </span>
      </button>

      {/* Font Size Scaling for Classroom Projectors */}
      <button
        onClick={cycleFontSize}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold bg-[#070A14] hover:bg-[#1A2044] text-[#F1F4FF] border border-violet-500/20 transition-all cursor-pointer active:scale-95"
        title="Cycle Text Size (100% -> 115% -> 130%) for back-row visibility"
      >
        <Type className="w-4 h-4 text-violet-300" />
        <span className="font-mono text-xs text-cyan-300 font-black">{Math.round(fontScale * 100)}%</span>
      </button>

      {/* Offline Speech Narration Toggle */}
      <button
        onClick={toggleAudioNarration}
        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
          isPlayingAudio 
            ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-950/60 border border-emerald-400/40 animate-pulse' 
            : 'bg-[#070A14] text-[#F1F4FF] hover:bg-[#1A2044] border border-violet-500/20'
        }`}
        title="Offline Audio Read-Aloud / ശബ്ദ വായന"
      >
        {isPlayingAudio ? (
          <>
            <VolumeX className="w-4 h-4 text-white" />
            <span className="hidden md:inline font-malayalam text-xs">{language === 'ml' ? 'നിർത്തുക' : 'Stop Narration'}</span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4 text-emerald-300" />
            <span className="hidden md:inline font-malayalam text-xs">{language === 'ml' ? 'വായിക്കുക' : 'Read Aloud'}</span>
          </>
        )}
      </button>

      {/* Smartboard Pen / Highlighter Tool */}
      {onToggleDrawing && (
        <button
          onClick={onToggleDrawing}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
            isDrawingEnabled 
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-950/60 border border-cyan-400/50' 
              : 'bg-[#070A14] text-[#F1F4FF] hover:bg-[#1A2044] border border-violet-500/20'
          }`}
          title="Annotate on screen / സ്ക്രീനിൽ വരയ്ക്കുക"
        >
          <PenTool className={`w-4 h-4 ${isDrawingEnabled ? 'text-white' : 'text-cyan-300'}`} />
          <span className="hidden md:inline text-xs font-bold">
            {isDrawingEnabled ? 'Highlighter ON' : 'Highlighter'}
          </span>
        </button>
      )}

    </div>
  );
};
