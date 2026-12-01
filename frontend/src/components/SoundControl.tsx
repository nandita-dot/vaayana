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
    <div className={`relative inline-flex items-center gap-2.5 bg-[#20252C] border border-[#3D4652] rounded-xl px-2.5 py-1.5 min-h-[44px] ${className}`}>
      <button
        onClick={handleToggle}
        className={`w-9 h-9 rounded-lg transition-colors flex items-center justify-center cursor-pointer border ${
          isMuted
            ? 'bg-[#E99A83]/20 text-[#E99A83] border-[#E99A83]/50 hover:bg-[#E99A83]/30'
            : 'bg-[#2B323B] text-[#9BC9AE] border-[#3D4652] hover:bg-[#353D48]'
        }`}
        title={isMuted ? 'ശബ്ദം ഓണാക്കുക (Unmute)' : 'ശബ്ദം ഓഫാക്കുക (Mute)'}
        aria-label="Sound Toggle"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>

      {showSlider && (
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-16 sm:w-20 h-1.5 bg-[#3D4652] rounded-lg appearance-none cursor-pointer accent-[#B9A4E8]"
            title={`വോളിയം (Volume): ${Math.round((isMuted ? 0 : volume) * 100)}%`}
            aria-label="Sound volume"
          />
          <span className="text-xs font-bold text-[#C5C9C3] w-9 text-right tabular-nums">
            {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
          </span>
        </div>
      )}
    </div>
  );
};
