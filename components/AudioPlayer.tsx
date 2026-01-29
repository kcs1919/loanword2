import React, { useState } from 'react';
import { playThaiPronunciation } from '../services/geminiService';

interface AudioPlayerProps {
  text: string;
  autoPlay?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ text, autoPlay = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePlay = async () => {
    if (isPlaying) return;
    
    setIsPlaying(true);
    setError(null);
    
    try {
      await playThaiPronunciation(text);
    } catch (err) {
      setError("오디오 재생 실패");
      console.error(err);
    } finally {
      // Small timeout to reset the visual "playing" state since we don't track exact end of audio stream here
      setTimeout(() => setIsPlaying(false), 2000);
    }
  };

  // Effect to autoplay if needed, but usually browsers block auto audio without interaction
  // So we stick to manual click mostly, or call this after a user action.
  
  return (
    <div className="flex flex-col items-center">
      <button
        onClick={handlePlay}
        disabled={isPlaying}
        className={`
          flex items-center justify-center w-24 h-24 rounded-full shadow-lg transition-all transform hover:scale-105 active:scale-95
          ${isPlaying ? 'bg-indigo-100 text-indigo-600 animate-pulse ring-4 ring-indigo-200' : 'bg-white text-indigo-600 hover:bg-indigo-50'}
        `}
        aria-label="Listen to pronunciation"
      >
        {isPlaying ? (
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
          </svg>
        )}
      </button>
      <span className="mt-4 text-sm font-medium text-gray-500">
        {isPlaying ? '재생 중...' : '듣기'}
      </span>
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  );
};