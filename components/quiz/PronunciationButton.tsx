'use client';

import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakEnglishWord } from '@/lib/speech';

interface PronunciationButtonProps {
  word: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const PronunciationButton: React.FC<PronunciationButtonProps> = ({
  word,
  size = 'md',
  label,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(true);
    speakEnglishWord(word);
    setTimeout(() => setIsPlaying(false), 1200);
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <button
      onClick={handleSpeak}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-skycraft-50 hover:bg-skycraft-100 text-skycraft-700 border border-skycraft-200 transition-transform ${
        isPlaying ? 'scale-110 shadow-md ring-2 ring-skycraft-400' : 'active:scale-95'
      }`}
      title="Dengarkan pengucapan kata"
    >
      <Volume2 className={`${iconSizes[size]} ${isPlaying ? 'animate-bounce text-skycraft-600' : ''}`} />
      {label && <span className="text-xs font-semibold">{label}</span>}
    </button>
  );
};
