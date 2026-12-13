import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  autoStartSignal: boolean;
}

/**
 * Generates a gentle, meditative Carnatic tanpura-inspired warm drone (Sa-Pa-Sa)
 * using Web Audio API so it requires no external audio files and respects user gesture rules.
 */
export const MusicToggle: React.FC<MusicToggleProps> = ({ autoStartSignal }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  const startDrone = () => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.connect(ctx.destination);

      // Warm tanpura-like drone frequencies: D3 (146.83), A3 (220), D4 (293.66)
      const freqs = [146.83, 220.0, 293.66];
      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const voiceGain = ctx.createGain();

        osc.type = i === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(520, ctx.currentTime);

        voiceGain.gain.setValueAtTime(i === 0 ? 0.38 : 0.22, ctx.currentTime);

        osc.connect(filter);
        filter.connect(voiceGain);
        voiceGain.connect(master);
        osc.start();
      });

      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.085, ctx.currentTime + 0.8);
      setIsPlaying(true);
    }
  };

  const stopDrone = () => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    if (autoStartSignal && !isPlaying) {
      startDrone();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartSignal]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  const toggle = () => {
    if (isPlaying) {
      stopDrone();
    } else {
      startDrone();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
      title={isPlaying ? 'Mute serene tanpura drone' : 'Play serene tanpura drone'}
      className="btn-temple fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#ebd38a]/80 bg-[#5a0f10]/90 text-[#ebd38a] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd38a]"
    >
      {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 opacity-80" />}
    </button>
  );
};
