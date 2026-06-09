export const CONFIG = {
  // Identitas pasangan
  namaWanita:             "Nadia Safira",
  namaPria:               "Rizky Aditya Putra",
  namaLengkapWanita:      "Nadia Safira, S.Pd.",
  namaLengkapPria:        "Rizky Aditya Putra, S.T.",
  namaOrangTuaWanita:     "Bpk. H. Suharto & Ibu Hj. Retno Wulandari",
  namaOrangTuaPria:       "Bpk. Hendra Kusuma & Ibu Sri Wahyuni",

  // Tanggal & waktu
  tanggalAkad:            new Date("2024-10-12T09:00:00+07:00"),
  tanggalResepsi:         new Date("2024-10-12T11:00:00+07:00"),
  hariTanggalDisplay:     "Sabtu, 12 Oktober 2024",

  // Lokasi akad
  namaTempatAkad:         "Masjid Al-Ikhlas",
  alamatAkad:             "Jl. Sudirman No. 12, Kebayoran Baru, Jakarta Selatan",
  jamAkad:                "09.00 – 10.00 WIB",
  mapsAkad:               "https://maps.google.com/?q=-6.2297,106.8236",

  // Lokasi resepsi
  namaTempatResepsi:      "Gedung Serbaguna Puri Indah",
  alamatResepsi:          "Jl. Puri Indah Raya Blok L2, Jakarta Barat",
  jamResepsi:             "11.00 – 14.00 WIB",
  mapsResepsi:            "https://maps.google.com/?q=-6.1751,106.7296",

  // Rekening digital
  rekening: [
    { bank: "BCA",  noRek: "1234567890", atasNama: "Nadia Safira" },
    { bank: "BRI",  noRek: "0987654321", atasNama: "Rizky Aditya Putra" },
  ],
  qrisImageUrl:           "", // isi URL gambar QRIS jika ada

  // Media
  musikUrl:               "/Ed Sheeran - Perfect.mp3", // URL file mp3/ogg lagu latar
  coverImageUrl:          "", // URL foto cover (opsional)

  // Galeri foto
  fotoGaleri: [
    // { url: "https://...", caption: "Pertama Bertemu" },
    // Tambah foto di sini, biarkan kosong [] untuk placeholder
  ] as { url: string; caption: string }[],

  // Timeline cerita
  timeline: [
    { tahun: "2019", judul: "Pertama Bertemu",   cerita: "Pertemuan tak terduga di sebuah acara kampus yang mengubah segalanya." },
    { tahun: "2020", judul: "Mulai Bersama",     cerita: "Dengan bismillah, kami memulai perjalanan baru bersama." },
    { tahun: "2023", judul: "Lamaran",           cerita: "Momen sakral yang disaksikan keluarga dan orang-orang terkasih." },
    { tahun: "2024", judul: "Hari Pernikahan",   cerita: "Hari paling indah — menyempurnakan separuh agama." },
  ],

  // Admin dashboard
  adminPassword:          "admin2024",

  // SEO / OG
  siteUrl:                "https://undangan.vercel.app",
  ogImageUrl:             "", // URL gambar preview WhatsApp/sosmed
} as const;
