
'use client';

import { useState, useEffect } from 'react';
import { useSettings } from '@/contexts/settings-context';

export function useTypewriter(text: string, speed: number = 50) {
  const [displayText, setDisplayText] = useState('');
  const { animationsEnabled } = useSettings();

  useEffect(() => {
    if (!animationsEnabled || !text) {
      setDisplayText(text);
      return;
    }
    
    setDisplayText('');
    let i = 0;
    const intervalId = setInterval(() => {
      if (i < text.length) {
        setDisplayText(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(intervalId);
      }
    }, speed);

    return () => clearInterval(intervalId);
    
  }, [text, speed, animationsEnabled]);

  return displayText;
}
