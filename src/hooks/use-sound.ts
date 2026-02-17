
'use client';

import { useMemo } from 'react';
import { useSettings } from '@/contexts/settings-context';

// This is a browser-only hook
const canUseAudio = typeof window !== 'undefined' && typeof Audio !== 'undefined';

export function useSound(soundUrl: string, volume: number = 0.5) {
  const { soundEnabled } = useSettings();

  const audio = useMemo(() => {
    if (!canUseAudio) return null;
    try {
        const a = new Audio(soundUrl);
        a.volume = volume;
        return a;
    } catch(e) {
        console.error(`Could not create audio for ${soundUrl}`, e);
        return null;
    }
  }, [soundUrl, volume]);

  const play = () => {
    if (soundEnabled && audio) {
        audio.currentTime = 0;
        audio.play().catch(err => {
            // This error often happens on first load before a user interaction.
            // It's safe to ignore it as subsequent plays will work.
            // console.error(`Failed to play sound: ${soundUrl}`, err);
        });
    }
  };

  return play;
}
