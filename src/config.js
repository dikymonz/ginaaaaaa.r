// ============================================================================
// KONFIGURASI SELEBRASI "SHE SAID YES" — UBAH DATA DI SINI
// ============================================================================

export const CELEBRATION_CONFIG = {
  // Tanggal resmi jadian (bisa disesuaikan, format: YYYY-MM-DDTHH:mm:ss)
  officialDateISO: "2026-12-01T00:00:00",
  officialDateDisplay: "1 Desember 2026",

  // Label & Judul Utama
  badgeText: "Official • Chapter One",
  scriptTitle: "The Beginning of Us",
  headline: "She Said Yes.",

  // Bait sastra elegan & matang
  poemLines: [
    "Dari sekian banyak kemungkinan yang pernah singgah,",
    "akhirnya tanya itu menemukan jawabannya yang paling indah.",
    "Terima kasih telah memilih untuk melangkah bersama.",
  ],

  // Kartu kenangan / janji kecil
  highlights: [
    {
      label: "Status",
      value: "Officially Together",
    },
    {
      label: "Dimulai Sejak",
      value: "1 Desember 2026",
    },
    {
      label: "Soundtrack Kita",
      value: "The Most Beautiful Thing",
    },
  ],

  // Lagu Bruno Major - The Most Beautiful Thing
  songTitle: "The Most Beautiful Thing",
  songArtist: "Bruno Major",
  audioSrc: "/music/the-most-beautiful-thing.mp3",
  fallbackSongDurationSeconds: 235,

  // Tombol WhatsApp opsional untuk kirim pesan manis setelah jadian
  whatsappNumber: "6283129416643",
  whatsappMessage:
    "Terima kasih sudah menerima dan memilih untuk berjalan bersama. ❤️✨",
};
