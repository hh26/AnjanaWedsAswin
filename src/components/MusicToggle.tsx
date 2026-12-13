import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import bgMusicUrl from '../assets/custom/bg-music.mp3';

interface MusicToggleProps {
  autoStartSignal: boolean;
}

const START_OFFSET_SECONDS = 5;

/**
 * Plays the background music (from https://youtu.be/PEZ3OP6LDTo) via native HTML5 Audio
 * starting at 0:05 directly when the temple doors open.
 */
export const MusicToggle: React.FC<MusicToggleProps> = ({ autoStartSignal }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasStartedOnceRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(bgMusicUrl);
    audio.loop = true;
    audio.volume = 0.55;
    audio.preload = 'auto';
    audio.addEventListener(
      'loadedmetadata',
      () => {
        if (!hasStartedOnceRef.current && audio.duration > START_OFFSET_SECONDS) {
          audio.currentTime = START_OFFSET_SECONDS;
        }
      },
      { once: true }
    );
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!hasStartedOnceRef.current) {
      hasStartedOnceRef.current = true;
      try {
        audio.currentTime = START_OFFSET_SECONDS;
      } catch {
        // If metadata isn't loaded yet, loadedmetadata handler sets it
      }
    }
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const stopMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  };

  useEffect(() => {
    if (autoStartSignal && !isPlaying) {
      startMusic();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartSignal]);

  const toggle = () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
      title={isPlaying ? 'Mute wedding music' : 'Play wedding music'}
      className="btn-temple fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#ebd38a]/85 bg-[#042244]/90 text-[#ebd38a] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd38a]"
    >
      {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 opacity-80" />}
    </button>
  );
};
