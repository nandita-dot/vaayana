import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Maximize2,
  Minimize2,
  Type,
  Volume2,
  VolumeX,
  PenTool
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
    utterance.rate = 0.9;

    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 bg-[#18171D] p-2 rounded-xl border border-[#2E2A38]">
      <button
        onClick={toggleFullscreen}
        className={`flex items-center gap-2 px-3.5 min-h-[42px] rounded-lg text-sm font-bold transition-colors cursor-pointer ${
          isFullscreen
            ? 'bg-[#7950B8] text-white border border-[#8B62CC]'
            : 'bg-[#211F28] text-[#EDE5F7] hover:bg-[#2B2836] border border-[#2E2A38]'
        }`}
        title={isFullscreen ? t('exitFullscreen') : t('fullscreen')}
      >
        {isFullscreen ? <Minimize2 className="w-4 h-4 text-[#65C7F7]" /> : <Maximize2 className="w-4 h-4 text-[#65C7F7]" />}
        <span className="hidden sm:inline">
          {isFullscreen ? t('exitFullscreen') : t('fullscreen')}
        </span>
      </button>

      <button
        onClick={cycleFontSize}
        className={`flex items-center gap-1.5 px-3.5 min-h-[42px] rounded-lg text-sm font-bold border transition-colors cursor-pointer ${
          fontScale > 1
            ? 'bg-[#F5F0E6] text-[#1B1922] border-[#D8CBB5]'
            : 'bg-[#211F28] hover:bg-[#2B2836] text-[#EDE5F7] border-[#2E2A38]'
        }`}
        title="Cycle Text Size (100% -> 115% -> 130%) for back-row visibility"
      >
        <Type className={`w-4 h-4 ${fontScale > 1 ? 'text-[#563580]' : 'text-[#FFD166]'}`} />
        <span className="font-mono text-xs font-extrabold">{Math.round(fontScale * 100)}%</span>
      </button>

      <button
        onClick={toggleAudioNarration}
        className={`flex items-center gap-2 px-3.5 min-h-[42px] rounded-lg text-sm font-bold transition-colors cursor-pointer border ${
          isPlayingAudio
            ? 'bg-[#72D6B0] text-[#1B1922] border-[#72D6B0]'
            : 'bg-[#211F28] text-[#EDE5F7] hover:bg-[#2B2836] border-[#2E2A38]'
        }`}
        title="Offline Audio Read-Aloud / ശബ്ദ വായന"
      >
        {isPlayingAudio ? (
          <>
            <VolumeX className="w-4 h-4" />
            <span className="hidden md:inline font-malayalam text-xs font-bold">
              {language === 'ml' ? 'നിർത്തുക' : 'Stop Audio'}
            </span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4 text-[#72D6B0]" />
            <span className="hidden md:inline font-malayalam text-xs font-bold">
              {language === 'ml' ? 'വായിക്കുക' : 'Read Aloud'}
            </span>
          </>
        )}
      </button>

      {onToggleDrawing && (
        <button
          onClick={onToggleDrawing}
          className={`flex items-center gap-2 px-3.5 min-h-[42px] rounded-lg text-sm font-bold transition-colors cursor-pointer border ${
            isDrawingEnabled
              ? 'bg-[#FFD166] text-[#1B1922] border-[#FFD166]'
              : 'bg-[#211F28] text-[#EDE5F7] hover:bg-[#2B2836] border-[#2E2A38]'
          }`}
          title="Annotate on screen / സ്ക്രീനിൽ വരയ്ക്കുക"
        >
          <PenTool className={`w-4 h-4 ${isDrawingEnabled ? 'text-[#1B1922]' : 'text-[#FFD166]'}`} />
          <span className="hidden md:inline text-xs font-bold">
            {isDrawingEnabled ? 'Pen ON' : 'Pen'}
          </span>
        </button>
      )}
    </div>
  );
};
