import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundService } from '../services/soundService';

interface SoundControlProps {
  className?: string;
  showSlider?: boolean;
}

export const SoundControl: React.FC<SoundControlProps> = ({ className = '', showSlider = true }) => {
  const [isMuted, setIsMuted] = useState(soundService.isMuted());
  const [volume, setVolume] = useState(soundService.getVolume());
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const unsubscribe = soundService.subscribe((settings) => {
      setIsMuted(settings.isMuted);
      setVolume(settings.volume);
    });
    return unsubscribe;
  }, []);

  const handleToggle = () => {
    const newMuted = soundService.toggleMute();
    setIsMuted(newMuted);
    if (!newMuted) {
      soundService.play('click');
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    soundService.setVolume(val);
    if (isMuted && val > 0) {
      soundService.toggleMute();
    }
  };

  return (
    <div className={`relative inline-flex items-center gap-2 bg-[#18171D] border border-[#2E2A38] rounded-xl px-2.5 py-1.5 ${className}`}>
      <button
        onClick={handleToggle}
        onMouseEnter={() => showSlider && setIsExpanded(true)}
        className={`w-9 h-9 rounded-lg transition-colors flex items-center justify-center cursor-pointer border ${
          isMuted
            ? 'bg-[#FF8066]/15 text-[#FF8066] border-[#FF8066]/40 hover:bg-[#FF8066]/25'
            : 'bg-[#211F28] text-[#65C7F7] border-[#2E2A38] hover:bg-[#2A2734]'
        }`}
        title={isMuted ? 'ശബ്ദം ഓണാക്കുക (Unmute)' : 'ശബ്ദം ഓഫാക്കുക (Mute)'}
        aria-label="Sound Toggle"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>

      {showSlider && (
        <div
          className={`flex items-center gap-2 transition-opacity ${
            isExpanded ? 'opacity-100' : 'opacity-90'
          }`}
          onMouseEnter={() => setIsExpanded(true)}
          onMouseLeave={() => setIsExpanded(false)}
        >
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-16 sm:w-20 h-1.5 bg-[#2E2A38] rounded-lg appearance-none cursor-pointer accent-[#7950B8]"
            title={`വോളിയം (Volume): ${Math.round((isMuted ? 0 : volume) * 100)}%`}
            aria-label="Sound volume"
          />
          <span className="text-xs font-bold text-[#BDB4CC] w-9 text-right tabular-nums">
            {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
          </span>
        </div>
      )}
    </div>
  );
};
