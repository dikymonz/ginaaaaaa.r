import React, { useState, useRef, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Music, Feather, ExternalLink, Disc3, MailOpen } from 'lucide-react';
import { CONFESSION_CONFIG } from './config';
import { romanticPlayer } from './utils/audioPlayer';
import FloatingHearts from './components/FloatingHearts';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [noDodgeCount, setNoDodgeCount] = useState(0);
  const [noPos, setNoPos] = useState(null);
  const [usingFallbackAudio, setUsingFallbackAudio] = useState(false);
  const [songProgress, setSongProgress] = useState({
    ready: false,
    currentTime: 0,
    duration: 0,
    remaining: Infinity,
  });

  const noBtnRef = useRef(null);
  const hasRedirectedRef = useRef(false);

  const buildWhatsappUrl = useCallback(() => {
    const cleanNumber = CONFESSION_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
    const encodedText = encodeURIComponent(CONFESSION_CONFIG.whatsappMessage);
    return `https://wa.me/${cleanNumber}?text=${encodedText}`;
  }, []);

  const dodgeNoButton = useCallback(
    (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }

      const btn = noBtnRef.current;
      const btnWidth = btn ? btn.offsetWidth : 130;
      const btnHeight = btn ? btn.offsetHeight : 48;

      const padding = 24;
      const maxX = Math.max(padding, window.innerWidth - btnWidth - padding);
      const maxY = Math.max(padding, window.innerHeight - btnHeight - padding);

      let nextX = Math.floor(Math.random() * (maxX - padding + 1)) + padding;
      let nextY = Math.floor(Math.random() * (maxY - padding + 1)) + padding;

      if (noPos) {
        const dist = Math.hypot(nextX - noPos.x, nextY - noPos.y);
        if (dist < 120) {
          nextX = nextX > window.innerWidth / 2 ? padding + 18 : maxX - 18;
          nextY = nextY > window.innerHeight / 2 ? padding + 28 : maxY - 28;
        }
      }

      setNoPos({ x: nextX, y: nextY });
      setNoDodgeCount((prev) => prev + 1);
    },
    [noPos]
  );

  const handleAccept = async () => {
    if (accepted) return;
    setAccepted(true);

    await romanticPlayer.playSong(
      CONFESSION_CONFIG.audioSrc,
      CONFESSION_CONFIG.fallbackSongDurationSeconds,
      () => {
        setUsingFallbackAudio(true);
      }
    );

    const colors = ['#f43f64', '#fb718b', '#fda4b4', '#c89d54', '#fff1f3'];
    confetti({
      particleCount: 85,
      spread: 80,
      origin: { y: 0.6 },
      colors,
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.65 },
        colors,
      });
    }, 350);
  };

  // Pantau progres lagu: redirect otomatis 12 detik (>= 10 detik) sebelum lagu habis
  useEffect(() => {
    if (!accepted) return;

    const interval = setInterval(() => {
      const progress = romanticPlayer.getProgress();
      setSongProgress(progress);

      if (
        progress.ready &&
        progress.remaining <= CONFESSION_CONFIG.redirectBeforeEndSeconds &&
        !hasRedirectedRef.current
      ) {
        hasRedirectedRef.current = true;
        clearInterval(interval);
        window.location.href = buildWhatsappUrl();
      }
    }, 250);

    return () => clearInterval(interval);
  }, [accepted, buildWhatsappUrl]);

  useEffect(() => {
    return () => romanticPlayer.stop();
  }, []);

  const currentNoText =
    CONFESSION_CONFIG.noTaunts[noDodgeCount % CONFESSION_CONFIG.noTaunts.length];

  const noScale = Math.max(0.76, 1 - noDodgeCount * 0.025);
  const yesScale = Math.min(1.2, 1 + noDodgeCount * 0.025);

  // Hitung sisa waktu menuju titik redirect (12 detik sebelum lagu berakhir)
  const secondsUntilRedirect = songProgress.ready
    ? Math.max(0, Math.ceil(songProgress.remaining - CONFESSION_CONFIG.redirectBeforeEndSeconds))
    : null;

  const progressPercent =
    songProgress.ready && songProgress.duration > 0
      ? Math.min(100, (songProgress.currentTime / songProgress.duration) * 100)
      : 0;

  return (
    <main className="relative min-h-screen w-full romantic-aurora flex items-center justify-center p-4 sm:p-6 overflow-hidden select-none">
      <FloatingHearts intense={accepted} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-rose-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 w-96 h-96 rounded-full bg-amber-200/35 blur-3xl"
      />

      {/* TAHAP 1: SAMPUL PESAN */}
      {!opened && !accepted && (
        <section
          onClick={() => setOpened(true)}
          className="relative z-10 w-full max-w-md poetic-card rounded-[2rem] px-7 py-12 sm:px-11 sm:py-14 text-center cursor-pointer group hover:scale-[1.01] transition-all duration-500 animate-reveal"
        >
          <div className="flex items-center justify-center gap-3 text-amber-600/70 mb-6">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-rose-300" />
            <Feather className="w-4 h-4 text-rose-500" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-rose-300" />
          </div>

          <p className="font-script text-3xl sm:text-4xl text-rose-500 mb-2">
            {CONFESSION_CONFIG.coverScript}
          </p>

          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-rose-950 leading-snug mb-4">
            {CONFESSION_CONFIG.coverTitle}
          </h1>

          <p className="font-serif italic text-base sm:text-lg text-rose-800/80 leading-relaxed mb-8">
            {CONFESSION_CONFIG.coverQuote}
          </p>

          <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-rose-500 via-rose-600 to-rose-800 p-1 shadow-xl shadow-rose-600/25 group-hover:shadow-rose-600/40 transition-all duration-300 animate-pulse-soft">
            <div className="w-full h-full rounded-full border border-rose-200/50 flex flex-col items-center justify-center text-white">
              <MailOpen className="w-6 h-6 mb-0.5" />
              <span className="text-[10px] tracking-widest uppercase font-medium">Buka</span>
            </div>
          </div>

          <p className="mt-5 text-xs tracking-[0.18em] uppercase text-rose-500/80 font-medium">
            {CONFESSION_CONFIG.coverActionText}
          </p>
        </section>
      )}

      {/* TAHAP 2: BAIT SASTRA & PERTANYAAN UTAMA */}
      {opened && !accepted && (
        <section className="relative z-10 w-full max-w-lg poetic-card rounded-[2rem] px-6 py-9 sm:px-11 sm:py-12 text-center animate-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-rose-100/75 border border-rose-200/80 text-rose-700 text-xs font-medium tracking-wide mb-5">
            <Feather className="w-3.5 h-3.5 text-rose-500" />
            <span>{CONFESSION_CONFIG.salutation}</span>
          </div>

          <div className="space-y-1.5 mb-7 px-1">
            {CONFESSION_CONFIG.poemLines.map((line, index) => (
              <p
                key={index}
                className="font-serif italic text-base sm:text-lg text-rose-900/85 leading-relaxed"
              >
                {line}
              </p>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 my-6">
            <span className="h-px w-14 bg-gradient-to-r from-transparent via-rose-300 to-amber-300/70" />
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent via-rose-300 to-amber-300/70" />
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold gold-shimmer-text tracking-tight leading-tight mb-3">
            {CONFESSION_CONFIG.headline}
          </h1>

          <p className="font-serif text-base sm:text-lg text-rose-800/80 max-w-sm mx-auto mb-8 leading-relaxed">
            {CONFESSION_CONFIG.poeticSubtext}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 min-h-[60px]">
            <button
              type="button"
              onClick={handleAccept}
              style={{ transform: `scale(${yesScale})` }}
              className="relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-rose-600 to-rose-700 text-white font-semibold text-base shadow-xl shadow-rose-600/25 hover:shadow-rose-600/40 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>{CONFESSION_CONFIG.yesText}</span>
            </button>

            {noPos === null && (
              <button
                ref={noBtnRef}
                type="button"
                onMouseEnter={dodgeNoButton}
                onTouchStart={dodgeNoButton}
                onClick={dodgeNoButton}
                className="px-6 py-3.5 rounded-full bg-white/90 hover:bg-white text-rose-700 border border-rose-200 font-medium text-sm shadow-sm transition-all duration-200 cursor-pointer"
              >
                {currentNoText}
              </button>
            )}
          </div>

          {noDodgeCount > 0 && (
            <p className="mt-6 font-serif italic text-sm text-rose-600/90">
              {noDodgeCount >= 5
                ? CONFESSION_CONFIG.dodgeHintPersistent
                : CONFESSION_CONFIG.dodgeHintInitial}
            </p>
          )}
        </section>
      )}

      {/* TAHAP 3: LAGU BRUNO MAJOR & REDIRECT 12 DETIK SEBELUM LAGU HABIS */}
      {accepted && (
        <section className="relative z-10 w-full max-w-lg poetic-card rounded-[2rem] px-6 py-10 sm:px-11 sm:py-12 text-center animate-reveal">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-rose-950 text-rose-50 text-xs font-medium shadow-md mb-6">
            <Disc3 className="w-4 h-4 text-rose-300 animate-spin-slow" />
            <span className="truncate max-w-[240px]">
              {CONFESSION_CONFIG.songTitle} — {CONFESSION_CONFIG.songArtist}
            </span>
            <Music className="w-3.5 h-3.5 text-amber-300" />
          </div>

          <p className="font-script text-3xl sm:text-4xl text-rose-500 mb-1">
            {CONFESSION_CONFIG.celebrationScript}
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-950 mb-4 leading-snug">
            {CONFESSION_CONFIG.celebrationTitle}
          </h2>

          <p className="font-serif italic text-base sm:text-lg text-rose-900/80 leading-relaxed mb-7">
            “{CONFESSION_CONFIG.celebrationPoem}”
          </p>

          {/* Progress Bar Lagu & Hitung Mundur Menuju 12 Detik Sebelum Lagu Berakhir */}
          <div className="bg-rose-50/90 border border-rose-200/80 rounded-2xl p-4 mb-6 text-left">
            <div className="flex items-center justify-between text-xs text-rose-700 font-medium mb-2">
              <span>{formatTime(songProgress.currentTime)}</span>
              <span>
                {secondsUntilRedirect !== null
                  ? `Menuju WhatsApp dalam ${formatTime(secondsUntilRedirect)}`
                  : 'Memuat durasi lagu...'}
              </span>
              <span>{formatTime(songProgress.duration)}</span>
            </div>

            <div className="w-full h-2 rounded-full bg-rose-200/70 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="mt-2.5 text-[11px] text-rose-600/85 text-center">
              Otomatis diarahkan ke WhatsApp {CONFESSION_CONFIG.redirectBeforeEndSeconds} detik sebelum lagu berakhir.
            </p>
          </div>

          <a
            href={buildWhatsappUrl()}
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-500/25 hover:brightness-105 transition-all"
          >
            <span>Kirim Jawaban ke WhatsApp Sekarang</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          {usingFallbackAudio && (
            <p className="mt-4 text-[11px] text-rose-500/80">
              *Memutar melodi pengiring (taruh file MP3 Bruno Major di{' '}
              <code className="bg-rose-100 px-1 rounded">public/music/</code> untuk lagu aslinya).
            </p>
          )}
        </section>
      )}

      {/* Tombol "Tidak" melayang acak */}
      {opened && !accepted && noPos !== null && (
        <button
          ref={noBtnRef}
          type="button"
          onMouseEnter={dodgeNoButton}
          onTouchStart={dodgeNoButton}
          onClick={dodgeNoButton}
          style={{
            position: 'fixed',
            left: `${noPos.x}px`,
            top: `${noPos.y}px`,
            transform: `scale(${noScale})`,
            transition:
              'left 0.22s cubic-bezier(0.22, 1, 0.36, 1), top 0.22s cubic-bezier(0.22, 1, 0.36, 1), transform 0.2s ease',
            zIndex: 50,
          }}
          className="px-6 py-3 rounded-full bg-white/95 text-rose-700 border border-rose-200 font-medium text-sm shadow-lg shadow-rose-900/10 cursor-pointer whitespace-nowrap"
        >
          {currentNoText}
        </button>
      )}
    </main>
  );
}
