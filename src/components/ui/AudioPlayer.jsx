import React, { useEffect, useRef, useState } from 'react';
import { useSpaceStore } from '../../store/useSpaceStore';
import { VscUnmute, VscMute } from "react-icons/vsc";

export const AudioPlayer = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3'); // Ambient placeholder
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    const handleInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.error("Audio playback failed", e));
      }
    };

    window.addEventListener('click', handleInteraction);
    return () => {
      window.removeEventListener('click', handleInteraction);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [hasInteracted]);

  const toggleMute = (e) => {
    e.stopPropagation();
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="absolute top-6 left-6 z-20">
      <button 
        onClick={toggleMute}
        className="glass-panel p-3 rounded-full text-white/70 hover:text-white transition-colors"
      >
        {isPlaying ? <VscUnmute size={24} /> : <VscMute size={24} />}
      </button>
    </div>
  );
};
