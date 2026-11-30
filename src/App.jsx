import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  Heart,
  Music,
  Sparkles,
  Disc3,
  Play,
  Pause,
  CalendarHeart,
  MessageCircleHeart,
} from 'lucide-react';
import { CELEBRATION_CONFIG } from './config';
import { romanticPlayer } from './utils/audioPlayer';
import FloatingHearts from './components/FloatingHearts';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getElapsedTime(startISO) {
  const start = new Date(startISO).getTime();
  const now = Date.now();
  const diff = Math.max(0, Math.floor((now - start) / 1000));

  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = diff % 60;

  return { days, hours, minutes, seconds };
}

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingFallbackAudio, setUsingFallbackAudio] = useState(false);
  const [elapsed, setElapsed] = useState(() =>
    getElapsedTime(CELEBRATION_CONFIG.officialDateISO)
  );
  const [songProgress, setSongProgress] = useState({
    ready: false,
    currentTime: 0,
    duration: 0,
  });

  const fireCelebrationConfetti = useCallback(() => {
    const colors = ['#f43f64', '#fb718b', '#fda4b4', '#c89d54', '#fff1f3'];
    confetti({
      particleCount: 90,
      spread: 85,
      origin: { y: 0.58 },
      colors,
    });

    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.65 },
        colors,
      });
    }, 300);
  }, []);

  // Konfeti otomatis saat halaman dibuka
  useEffect(() => {
    const timer = setTimeout(() => {
      fireCelebrationConfetti();
    }, 450);

    return () => {
      clearTimeout(timer);
      romanticPlayer.stop();
    };
  }, [fireCelebrationConfetti]);

  // Update live timer kebersamaan setiap detik
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(getElapsedTime(CELEBRATION_CONFIG.officialDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Pantau progres lagu saat sedang diputar
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const progress = romanticPlayer.getProgress();
      setSongProgress(progress);

      if (progress.ready && progress.remaining <= 0.3) {
        romanticPlayer.stop();
        setIsPlaying(false);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const toggleMusic = async () => {
    if (isPlaying) {
      romanticPlayer.stop();
      setIsPlaying(false);
      return;
    }

    await romanticPlayer.playSong(
      CELEBRATION_CONFIG.audioSrc,
      CELEBRATION_CONFIG.fallbackSongDurationSeconds,
      () => setUsingFallbackAudio(true)
    );
    setIsPlaying(true);
    fireCelebrationConfetti();
  };

  const buildWhatsappUrl = () => {
    const cleanNumber = CELEBRATION_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
    const encodedText = encodeURIComponent(CELEBRATION_CONFIG.whatsappMessage);
    return `https://wa.me/${cleanNumber}?text=${encodedText}`;
  };

  const progressPercent =
    songProgress.ready && songProgress.duration > 0
      ? Math.min(100, (songProgress.currentTime / songProgress.duration) * 100)
      : 0;

  return (
    <main className="relative min-h-screen w-full romantic-aurora flex items-center justify-center p-4 sm:p-6 overflow-y-auto select-none">
      <FloatingHearts intense={true} />

      {/* Cahaya ambient dekoratif */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-28 -left-24 w-96 h-96 rounded-full bg-rose-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-28 -right-24 w-96 h-96 rounded-full bg-amber-200/40 blur-3xl"
      />

      <section className="relative z-10 w-full max-w-xl poetic-card rounded-[2.25rem] px-6 py-9 sm:px-12 sm:py-12 text-center animate-reveal my-4">
        {/* Badge Status */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950 text-rose-50 text-xs font-medium tracking-wider uppercase shadow-md mb-6">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>{CELEBRATION_CONFIG.badgeText}</span>
        </div>

        {/* Ikon Hati Utama (Klik untuk konfeti ulang) */}
        <button
          type="button"
          onClick={fireCelebrationConfetti}
          title="Rayakan lagi"
          className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 via-rose-600 to-amber-500 p-0.5 shadow-xl shadow-rose-500/25 hover:scale-105 active:scale-95 transition-transform cursor-pointer block"
        >
          <div className="w-full h-full rounded-[14px] bg-white/95 flex items-center justify-center">
            <Heart className="w-8 h-8 text-rose-600 fill-rose-600 animate-pulse-soft" />
          </div>
        </button>

        {/* Subjudul Script */}
        <p className="font-script text-3xl sm:text-4xl text-rose-500 mb-1">
          {CELEBRATION_CONFIG.scriptTitle}
        </p>

        {/* Judul Utama: She Said Yes. */}
        <h1 className="font-serif text-5xl sm:text-6xl font-bold gold-shimmer-text tracking-tight leading-tight mb-4">
          {CELEBRATION_CONFIG.headline}
        </h1>

        {/* Bait Sastra */}
        <div className="space-y-1.5 max-w-md mx-auto mb-7">
          {CELEBRATION_CONFIG.poemLines.map((line, idx) => (
            <p
              key={idx}
              className="font-serif italic text-base sm:text-lg text-rose-900/85 leading-relaxed"
            >
              {line}
            </p>
          ))}
        </div>

        {/* Pemisah Ornamen */}
        <div className="flex items-center justify-center gap-3 my-6">
          <span className="h-px w-16 bg-gradient-to-r from-transparent via-rose-300 to-amber-300/80" />
          <CalendarHeart className="w-4 h-4 text-rose-500" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent via-rose-300 to-amber-300/80" />
        </div>

        {/* Live Counter Kebersamaan */}
        <div className="mb-7">
          <p className="text-[11px] uppercase tracking-[0.2em] text-rose-500 font-semibold mb-3">
            Resmi Bersama Sejak {CELEBRATION_CONFIG.officialDateDisplay}
          </p>
          <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-sm mx-auto">
            {[
              { value: elapsed.days, label: 'Hari' },
              { value: String(elapsed.hours).padStart(2, '0'), label: 'Jam' },
              { value: String(elapsed.minutes).padStart(2, '0'), label: 'Menit' },
              { value: String(elapsed.seconds).padStart(2, '0'), label: 'Detik' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/80 border border-rose-200/80 py-2.5 px-2 shadow-sm"
              >
                <div className="font-serif text-2xl sm:text-3xl font-bold text-rose-950">
                  {item.value}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-rose-500 font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kartu Pemutar Lagu Bruno Major */}
        <div className="rounded-2xl bg-rose-950 text-rose-50 p-4 sm:p-5 mb-6 shadow-lg shadow-rose-950/15 text-left">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-rose-900/90 border border-rose-700/60 flex items-center justify-center shrink-0">
                <Disc3
                  className={`w-6 h-6 text-amber-300 ${
                    isPlaying ? 'animate-spin-slow' : ''
                  }`}
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-rose-300 uppercase tracking-wider font-medium flex items-center gap-1.5">
                  <Music className="w-3 h-3 text-amber-300" />
                  <span>Our Song</span>
                </p>
                <p className="font-serif text-lg font-semibold text-white truncate">
                  {CELEBRATION_CONFIG.songTitle}
                </p>
                <p className="text-xs text-rose-200/80 truncate">
                  {CELEBRATION_CONFIG.songArtist}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleMusic}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white text-xs font-semibold shadow-md hover:brightness-110 active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-white" />
                  <span>Jeda</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Putar</span>
                </>
              )}
            </button>
          </div>

          {isPlaying && (
            <div className="mt-3.5 pt-3 border-t border-rose-800/70">
              <div className="w-full h-1.5 rounded-full bg-rose-900 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-400 to-amber-300 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-rose-300/80 mt-1.5">
                <span>{formatTime(songProgress.currentTime)}</span>
                <span>{formatTime(songProgress.duration)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Aksi Bawah: Konfeti & Kirim Pesan */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={fireCelebrationConfetti}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-rose-50 text-rose-800 border border-rose-200 font-medium text-sm shadow-sm transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Rayakan Lagi</span>
          </button>

          <a
            href={buildWhatsappUrl()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 via-rose-600 to-rose-700 text-white font-semibold text-sm shadow-lg shadow-rose-600/25 hover:brightness-105 transition-all"
          >
            <MessageCircleHeart className="w-4 h-4" />
            <span>Kirim Pesan Manis</span>
          </a>
        </div>

        {usingFallbackAudio && (
          <p className="mt-4 text-[11px] text-rose-500/80">
            *Memutar melodi pengiring (taruh file MP3 Bruno Major di{' '}
            <code className="bg-rose-100 px-1 rounded">public/music/</code> untuk lagu aslinya).
          </p>
        )}
      </section>
    </main>
  );
}
