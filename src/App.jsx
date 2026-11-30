import React, { useState, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { CONFIG } from './config';
import { audioPlayer } from './utils/audioPlayer';

function formatClock(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState({
    ready: false,
    currentTime: 0,
    duration: 0,
  });

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      const p = audioPlayer.getProgress();
      setProgress(p);
      if (p.ready && p.remaining <= 0.25) {
        audioPlayer.stop();
        setIsPlaying(false);
      }
    }, 250);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    return () => audioPlayer.stop();
  }, []);

  const handleTogglePlay = async () => {
    if (isPlaying) {
      audioPlayer.stop();
      setIsPlaying(false);
      return;
    }

    await audioPlayer.play(
      CONFIG.audioSrc,
      CONFIG.volume,
      CONFIG.fallbackDurationSeconds
    );
    setIsPlaying(true);
  };

  const percent =
    progress.ready && progress.duration > 0
      ? Math.min(100, (progress.currentTime / progress.duration) * 100)
      : 0;

  return (
    <main className="min-h-screen w-full bg-black text-white flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm flex flex-col items-center text-center space-y-8">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          {CONFIG.headline}
        </h1>

        <div className="w-full rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-left">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {CONFIG.songTitle}
              </p>
              <p className="text-xs text-neutral-400 truncate">
                {CONFIG.songArtist}
              </p>
            </div>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="h-10 w-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-neutral-200 transition-colors shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-black" />
              ) : (
                <Play className="w-4 h-4 fill-black ml-0.5" />
              )}
            </button>
          </div>

          <div className="mt-3.5 space-y-1.5">
            <div className="h-1 w-full rounded-full bg-neutral-800 overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
              <span>{formatClock(progress.currentTime)}</span>
              <span>{formatClock(progress.duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
