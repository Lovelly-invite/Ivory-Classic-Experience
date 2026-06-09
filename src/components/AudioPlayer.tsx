import React, { useEffect, useRef } from 'react';
import { Disc } from 'lucide-react';
import { CONFIG } from '../config';

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isPlaying, onToggle }) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.error("Audio playback failed:", err);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  if (!CONFIG.musikUrl) return null;

  return (
    <>
      <audio ref={audioRef} src={CONFIG.musikUrl} loop />
      <button 
        onClick={onToggle}
        className="audio-btn"
        aria-label="Toggle audio"
      >
        <Disc className={`audio-icon ${isPlaying ? 'spin' : ''}`} size={24} />
      </button>
    </>
  );
};
