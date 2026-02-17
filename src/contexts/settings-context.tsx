
'use client';

import React, { createContext, useContext } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';

interface Settings {
  soundEnabled: boolean;
  animationsEnabled: boolean;
}

interface SettingsContextType extends Settings {
  setSoundEnabled: (enabled: boolean | ((val: boolean) => boolean)) => void;
  setAnimationsEnabled: (enabled: boolean | ((val: boolean) => boolean)) => void;
}

const SettingsContext = createContext<SettingsContextType | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useLocalStorage<boolean>('settings-sound-enabled', true);
  const [animationsEnabled, setAnimationsEnabled] = useLocalStorage<boolean>('settings-animations-enabled', true);

  return (
    <SettingsContext.Provider value={{ soundEnabled, setSoundEnabled, animationsEnabled, setAnimationsEnabled }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
