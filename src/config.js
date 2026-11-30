// ============================================================================
// KONFIGURASI SASTRA ELEGAN & TIMING LAGU — UBAH DATA DI SINI
// ============================================================================

export const CONFESSION_CONFIG = {
  // Tahap 1: Sampul
  coverScript: "Sepucuk Pesan",
  coverTitle: "Ada satu hal yang ingin kusampaikan dengan jujur.",
  coverQuote:
    "“Tidak tergesa, tidak pula berlebihan—hanya sebuah tanya yang tumbuh dari rasa yang paling tenang.”",
  coverActionText: "Buka Pesan",

  // Tahap 2: Bait Sastra & Pertanyaan Utama
  salutation: "Untukmu",

  poemLines: [
    "Di antara hari-hari yang berjalan begitu cepat,",
    "kehadiranmu selalu memberi ruang yang teduh.",
    "Sederhana, namun cukup untuk membuatku ingin menetap lebih lama.",
  ],

  headline: "Will you be mine?",

  poeticSubtext: "Maukah kamu melangkah bersama, mulai hari ini?",

  // Teks Tombol
  yesText: "Iya, aku mau",
  noText: "Tidak",

  // Teks saat tombol "Tidak" menghindar (elegan, tenang, tidak berlebihan)
  noTaunts: [
    "Tidak",
    "Sepertinya pilihan itu sedang menepi",
    "Coba pertimbangkan sekali lagi",
    "Tombol ini enggan dipilih",
    "Masih ada satu pilihan di sebelahnya",
    "Barangkali hatimu berkata lain",
    "Pilihan ini tidak tersedia hari ini",
    "Tinggal satu langkah menuju 'Iya'"
  ],

  dodgeHintInitial: "Sepertinya tombol itu tidak ingin dipilih.",
  dodgeHintPersistent: "Tidak ada jalan lain selain menekan 'Iya'.",

  // Nomor WhatsApp tujuan (083129416643 -> format internasional 6283129416643)
  whatsappNumber: "6283129416643",

  // Pesan WhatsApp yang matang, puitis, dan tulus (tidak berlebihan)
  whatsappMessage:
    "Iya, aku mau jadi pacarmu.\n\n" +
    "Terima kasih sudah menyampaikannya dengan cara yang indah. " +
    "Mari kita jalani hari-hari ke depan bersama.",

  // Tahap 3: Selebrasi & Narasi Menunggu Lagu
  celebrationScript: "Awal Cerita",
  celebrationTitle: "Terima kasih sudah memilih untuk bersama.",
  celebrationPoem:
    "Logika pun dibuat tak berdaya oleh senyum sederhana," +
    "bahkan bumi pun lupa cara berotasi ketika senyummu berseri",

  // Redirect ke WhatsApp 12 detik sebelum lagu habis (minimal 10 detik sebelum lagu selesai)
  redirectBeforeEndSeconds: 12,

  // Durasi fallback (detik) jika file MP3 belum ditaruh di public/music/
  // Bruno Major - The Most Beautiful Thing berdurasi ~235 detik (3 menit 55 detik)
  fallbackSongDurationSeconds: 235,

  // Lagu Bruno Major - The Most Beautiful Thing
  songTitle: "The Most Beautiful Thing",
  songArtist: "Bruno Major",
  audioSrc: "/music/the-most-beautiful-thing.mp3",
};
