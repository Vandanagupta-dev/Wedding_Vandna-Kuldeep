import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

interface AudioContextType {
  isPlaying: boolean;
  toggleAudio: () => void;
  hasInteracted: boolean;
  showConsentPrompt: boolean;
  acceptMusic: () => void;
  declineMusic: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(() => {
    return localStorage.getItem('wedding_audio_prompted') === 'true';
  });
  const [showConsentPrompt, setShowConsentPrompt] = useState<boolean>(() => {
    return localStorage.getItem('wedding_audio_prompted') !== 'true';
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element with soothing royalty-free track
    const audio = new Audio(weddingConfig.general.audioTrack);
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((e) => {
        console.log("Audio play error, user interaction needed:", e);
      });
    }
  };

  const acceptMusic = () => {
    setShowConsentPrompt(false);
    setHasInteracted(true);
    localStorage.setItem('wedding_audio_prompted', 'true');
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn("Autoplay blocked:", err);
      });
    }
  };

  const declineMusic = () => {
    setShowConsentPrompt(false);
    setHasInteracted(true);
    localStorage.setItem('wedding_audio_prompted', 'true');
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        toggleAudio,
        hasInteracted,
        showConsentPrompt,
        acceptMusic,
        declineMusic,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
