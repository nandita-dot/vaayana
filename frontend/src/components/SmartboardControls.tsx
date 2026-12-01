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

  // Magnify font size (100% -> 115% -> 130% -> 100%) for back row projector visibility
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
    <div className="flex flex-wrap items-center gap-1.5 bg-[#20252C] p-1.5 rounded-xl border border-[#3D4652]">
      <button
        onClick={toggleFullscreen}
        className={`flex items-center gap-1.5 px-3 min-h-[42px] rounded-lg text-sm font-bold whitespace-nowrap transition-colors cursor-pointer border ${
          isFullscreen
            ? 'bg-[#B9A4E8] text-[#172D2A] border-[#B9A4E8]'
            : 'bg-[#2B323B] text-[#F4EEDC] hover:bg-[#353D48] border-[#3D4652]'
        }`}
        title={isFullscreen ? t('exitFullscreen') : t('fullscreen')}
      >
        {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4 text-[#EBCB78]" />}
        <span className="hidden lg:inline">
          {isFullscreen ? t('exitFullscreen') : t('fullscreen')}
        </span>
      </button>

      <button
        onClick={cycleFontSize}
        className={`flex items-center gap-1.5 px-3 min-h-[42px] rounded-lg text-sm font-bold whitespace-nowrap border transition-colors cursor-pointer ${
          fontScale > 1
            ? 'bg-[#F4EEDC] text-[#172D2A] border-[#CFC6B0]'
            : 'bg-[#2B323B] hover:bg-[#353D48] text-[#F4EEDC] border-[#3D4652]'
        }`}
        title="Cycle Text Size (100% -> 115% -> 130%) for projector visibility"
      >
        <Type className={`w-4 h-4 ${fontScale > 1 ? 'text-[#203B35]' : 'text-[#B9A4E8]'}`} />
        <span className="font-mono text-xs sm:text-sm font-extrabold">{Math.round(fontScale * 100)}%</span>
      </button>

      <button
        onClick={toggleAudioNarration}
        className={`flex items-center gap-1.5 px-3 min-h-[42px] rounded-lg text-sm font-bold whitespace-nowrap transition-colors cursor-pointer border ${
          isPlayingAudio
            ? 'bg-[#9BC9AE] text-[#172D2A] border-[#9BC9AE]'
            : 'bg-[#2B323B] text-[#F4EEDC] hover:bg-[#353D48] border-[#3D4652]'
        }`}
        title="Offline Audio Read-Aloud / ശബ്ദ വായന"
      >
        {isPlayingAudio ? (
          <>
            <VolumeX className="w-4 h-4" />
            <span className="hidden md:inline font-malayalam text-xs sm:text-sm font-bold">
              {language === 'ml' ? 'നിർത്തുക' : 'Stop'}
            </span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4 text-[#9BC9AE]" />
            <span className="hidden md:inline font-malayalam text-xs sm:text-sm font-bold">
              {language === 'ml' ? 'വായിക്കുക' : 'Read Aloud'}
            </span>
          </>
        )}
      </button>

      {onToggleDrawing && (
        <button
          onClick={onToggleDrawing}
          className={`flex items-center gap-1.5 px-3 min-h-[42px] rounded-lg text-sm font-bold whitespace-nowrap transition-colors cursor-pointer border ${
            isDrawingEnabled
              ? 'bg-[#EBCB78] text-[#172D2A] border-[#EBCB78]'
              : 'bg-[#2B323B] text-[#F4EEDC] hover:bg-[#353D48] border-[#3D4652]'
          }`}
          title="Annotate on screen / സ്ക്രീനിൽ വരയ്ക്കുക"
        >
          <PenTool className={`w-4 h-4 ${isDrawingEnabled ? 'text-[#172D2A]' : 'text-[#E99A83]'}`} />
          <span className="hidden md:inline text-xs sm:text-sm font-bold">
            {isDrawingEnabled ? 'Pen ON' : 'Pen'}
          </span>
        </button>
      )}
    </div>
  );
};
