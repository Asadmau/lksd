/**
 * ============================================================================
 * DATA PAPAN PERMAINAN & BANK SOAL IPS NUSANTARA (SD KELAS 4 & 5)
 * ============================================================================
 * Guru atau pengembang dapat dengan mudah menambah, mengubah, atau menyesuaikan
 * pertanyaan, tantangan aktivitas, serta aturan petak di bawah ini.
 *
 * Panduan Singkat Mengedit:
 * 1. Untuk mengubah soal: Edit teks pada `question`, `options` (3 pilihan A/B/C),
 *    `correctIndex` (0 = A, 1 = B, 2 = C), dan `explanation`.
 * 2. Untuk menambah soal baru: Tambahkan objek baru ke dalam array `questionBank`.
 * 3. Untuk mengubah jenis petak papan: Edit array `boardTiles` (total 24 petak).
 * ============================================================================
 */

export type TopicCategory =
  | 'semua'
  | 'budaya'
  | 'ekonomi'
  | 'sejarah';

export type TileType =
  | 'START'
  | 'KUIS'
  | 'TANTANGAN'
  | 'TANGGA'
  | 'ULAR'
  | 'FINISH';

export interface QuizQuestion {
  id: string;
  topic: Exclude<TopicCategory, 'semua'>;
  grade: 'Kelas 4' | 'Kelas 5';
  question: string;
  options: [string, string, string]; // Pilihan A, B, C
  correctIndex: 0 | 1 | 2;           // 0 = A, 1 = B, 2 = C
  explanation: string;
}

export interface ChallengeActivity {
  id: string;
  topic: Exclude<TopicCategory, 'semua'>;
  title: string;
  instruction: string;
  durationSeconds: number;
  points: number;
}

export interface BoardTile {
  id: number;            // Nomor kotak 1 sampai 24
  type: TileType;        // Jenis kotak
  name: string;          // Nama tempat/wilayah Nusantara di kotak
  regionHint: string;    // Konteks daerah/tema singkat
  jumpTo?: number;       // Nomor kotak tujuan jika TANGGA (naik) atau ULAR (turun)
  jumpMessage?: string;  // Pesan edukatif saat naik tangga atau turun ular
  bonusPoints?: number;  // Poin bonus langsung jika ada
  defaultQuizId?: string;
  defaultChallengeId?: string;
}

export interface PawnOption {
  id: string;
  emoji: string;
  label: string;
  colorHex: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  ringClass: string;
}

export const TOPIC_LABELS: Record<TopicCategory, { title: string; subtitle: string }> = {
  semua: {
    title: 'Semua Topik Nusantara',
    subtitle: 'Campuran Budaya, Ekonomi, dan Sejarah (Kelas 4–5)',
  },
  budaya: {
    title: 'Keberagaman Budaya',
    subtitle: 'Rumah adat, tarian, alat musik, dan suku bangsa Indonesia',
  },
  ekonomi: {
    title: 'Kegiatan Ekonomi',
    subtitle: 'Produksi, distribusi, konsumsi, koperasi, dan mata pencaharian',
  },
  sejarah: {
    title: 'Peninggalan Sejarah',
    subtitle: 'Kerajaan Nusantara, candi, prasasti, dan tokoh pahlawan',
  },
};

export const PAWN_OPTIONS: PawnOption[] = [
  {
    id: 'garuda',
    emoji: '🦅',
    label: 'Garuda',
    colorHex: '#DC2626',
    bgClass: 'bg-red-600',
    borderClass: 'border-red-600',
    textClass: 'text-red-700',
    ringClass: 'ring-red-300',
  },
  {
    id: 'komodo',
    emoji: '🦎',
    label: 'Komodo',
    colorHex: '#059669',
    bgClass: 'bg-emerald-600',
    borderClass: 'border-emerald-600',
    textClass: 'text-emerald-700',
    ringClass: 'ring-emerald-300',
  },
  {
    id: 'pinisi',
    emoji: '⛵',
    label: 'Pinisi',
    colorHex: '#0284C7',
    bgClass: 'bg-sky-600',
    borderClass: 'border-sky-600',
    textClass: 'text-sky-700',
    ringClass: 'ring-sky-300',
  },
  {
    id: 'rafflesia',
    emoji: '🌺',
    label: 'Rafflesia',
    colorHex: '#D97706',
    bgClass: 'bg-amber-600',
    borderClass: 'border-amber-600',
    textClass: 'text-amber-700',
    ringClass: 'ring-amber-300',
  },
  {
    id: 'harimau',
    emoji: '🐯',
    label: 'Harimau',
    colorHex: '#EA580C',
    bgClass: 'bg-orange-600',
    borderClass: 'border-orange-600',
    textClass: 'text-orange-700',
    ringClass: 'ring-orange-300',
  },
  {
    id: 'gajah',
    emoji: '🐘',
    label: 'Gajah',
    colorHex: '#4F46E5',
    bgClass: 'bg-indigo-600',
    borderClass: 'border-indigo-600',
    textClass: 'text-indigo-700',
    ringClass: 'ring-indigo-300',
  },
];

/**
 * ============================================================================
 * BANK SOAL IPS SD (24 SOAL KURIKULUM MERDEKA KELAS 4 & 5)
 * ============================================================================
 */
export const questionBank: QuizQuestion[] = [
  // --- TOPIK 1: KEBERAGAMAN BUDAYA INDONESIA (8 Soal) ---
  {
    id: 'b1',
    topic: 'budaya',
    grade: 'Kelas 4',
    question: 'Rumah adat "Rumah Gadang" yang memiliki atap melengkung runcing seperti tanduk kerbau berasal dari provinsi mana?',
    options: ['Sumatera Barat', 'Kalimantan Barat', 'Sulawesi Utara'],
    correctIndex: 0,
    explanation: 'Rumah Gadang adalah rumah adat Suku Minangkabau di Provinsi Sumatera Barat.',
  },
  {
    id: 'b2',
    topic: 'budaya',
    grade: 'Kelas 4',
    question: 'Alat musik tradisional Angklung dari Jawa Barat dibuat dari bahan bambu. Bagaimana cara memainkannya?',
    options: ['Ditiup lubang atasnya', 'Dipetik senarnya', 'Digoyangkan dengan tangan'],
    correctIndex: 2,
    explanation: 'Angklung menghasilkan bunyi merdu saat tabung bambunya digoyangkan dan sudah diakui dunia oleh UNESCO.',
  },
  {
    id: 'b3',
    topic: 'budaya',
    grade: 'Kelas 4',
    question: 'Tari Saman yang terkenal dengan gerakan tepuk tangan cepat dan sangat kompak berasal dari daerah mana?',
    options: ['Bali', 'Aceh', 'Papua'],
    correctIndex: 1,
    explanation: 'Tari Saman berasal dari Suku Gayo di Provinsi Aceh dan dikenal sebagai "Tarian Seribu Tangan".',
  },
  {
    id: 'b4',
    topic: 'budaya',
    grade: 'Kelas 4',
    question: 'Kain tenun tradisional bernama "Ulos" biasanya digunakan dalam upacara adat oleh suku bangsa apa?',
    options: ['Suku Batak', 'Suku Dayak', 'Suku Asmat'],
    correctIndex: 0,
    explanation: 'Ulos adalah kain tenun khas Suku Batak di Sumatera Utara yang melambangkan kasih sayang dan kehangatan.',
  },
  {
    id: 'b5',
    topic: 'budaya',
    grade: 'Kelas 5',
    question: 'Alat musik petik "Sasando" yang berbunyi merdu dengan wadah daun lontar berasal dari Provinsi mana?',
    options: ['Maluku', 'Nusa Tenggara Timur', 'Gorontalo'],
    correctIndex: 1,
    explanation: 'Sasando adalah alat musik tradisional dari Pulau Rote, Provinsi Nusa Tenggara Timur (NTT).',
  },
  {
    id: 'b6',
    topic: 'budaya',
    grade: 'Kelas 4',
    question: 'Rumah adat "Tongkonan" dengan bentuk atap seperti perahu merupakan rumah adat masyarakat suku apa?',
    options: ['Suku Toraja', 'Suku Sasak', 'Suku Banjar'],
    correctIndex: 0,
    explanation: 'Tongkonan adalah rumah adat Suku Toraja yang berada di pegunungan Sulawesi Selatan.',
  },
  {
    id: 'b7',
    topic: 'budaya',
    grade: 'Kelas 5',
    question: 'Semboyan "Bhinneka Tunggal Ika" pada lambang Garuda Pancasila memiliki arti apa?',
    options: [
      'Bersatu kita teguh, bercerai kita runtuh',
      'Berbeda-beda tetapi tetap satu jua',
      'Maju terus pantang menyerah',
    ],
    correctIndex: 1,
    explanation: 'Bhinneka Tunggal Ika berarti walau budaya, suku, dan bahasa kita beragam, kita tetap satu bangsa Indonesia.',
  },
  {
    id: 'b8',
    topic: 'budaya',
    grade: 'Kelas 5',
    question: 'Tari Kecak yang dilakukan oleh puluhan penari laki-laki sambil menyerukan "cak-cak-cak" berasal dari daerah mana?',
    options: ['Yogyakarta', 'Bali', 'Lombok'],
    correctIndex: 1,
    explanation: 'Tari Kecak adalah tarian pertunjukan terkenal dari Pulau Bali yang menceritakan kisah Ramayana.',
  },

  // --- TOPIK 2: KEGIATAN EKONOMI NUSANTARA (8 Soal) ---
  {
    id: 'e1',
    topic: 'ekonomi',
    grade: 'Kelas 4',
    question: 'Kegiatan menghasilkan barang atau jasa untuk memenuhi kebutuhan manusia disebut kegiatan apa?',
    options: ['Produksi', 'Distribusi', 'Konsumsi'],
    correctIndex: 0,
    explanation: 'Produksi adalah kegiatan menciptakan atau menambah nilai guna barang dan jasa. Pelakunya disebut produsen.',
  },
  {
    id: 'e2',
    topic: 'ekonomi',
    grade: 'Kelas 4',
    question: 'Sopir truk yang mengantarkan sayur-sayuran dari kebun petani ke pasar kota sedang melakukan kegiatan apa?',
    options: ['Konsumsi', 'Distribusi', 'Produksi'],
    correctIndex: 1,
    explanation: 'Distribusi adalah kegiatan menyalurkan barang dari produsen agar sampai ke tangan pembeli atau konsumen.',
  },
  {
    id: 'e3',
    topic: 'ekonomi',
    grade: 'Kelas 4',
    question: 'Sebagian besar penduduk yang tinggal di daerah pantai atau pesisir bekerja sebagai apa?',
    options: ['Pembuat teh dan apel', 'Nelayan dan petani garam', 'Penambang batu bara'],
    correctIndex: 1,
    explanation: 'Sumber daya laut yang melimpah membuat masyarakat pesisir banyak bekerja sebagai nelayan, petambak, dan petani garam.',
  },
  {
    id: 'e4',
    topic: 'ekonomi',
    grade: 'Kelas 4',
    question: 'Di dataran tinggi yang berudara sejuk seperti Puncak atau Dieng, tanaman perkebunan apa yang cocok ditanam?',
    options: ['Teh, kopi, dan sayuran', 'Kelapa dan bakau', 'Padi sawah pasang surut'],
    correctIndex: 0,
    explanation: 'Daerah dataran tinggi berhawa dingin sangat subur untuk tanaman teh, kopi, stroberi, dan aneka sayuran.',
  },
  {
    id: 'e5',
    topic: 'ekonomi',
    grade: 'Kelas 5',
    question: 'Usaha ekonomi bersama yang berlandaskan asas kekeluargaan dan gotong royong disebut apa?',
    options: ['Koperasi', 'Firma', 'Perusahaan Perseorangan'],
    correctIndex: 0,
    explanation: 'Koperasi bertujuan menyejahterakan anggotanya dengan asas kekeluargaan. Bapak Koperasi Indonesia adalah Drs. Mohammad Hatta.',
  },
  {
    id: 'e6',
    topic: 'ekonomi',
    grade: 'Kelas 4',
    question: 'Manakah di bawah ini yang termasuk contoh kegiatan ekonomi di bidang JASA?',
    options: ['Pabrik sepatu olahraga', 'Petani menanam jagung', 'Dokter memeriksa pasien'],
    correctIndex: 2,
    explanation: 'Usaha jasa memberikan pelayanan keahlian kepada orang lain, seperti dokter, guru, sopir, dan penjahit.',
  },
  {
    id: 'e7',
    topic: 'ekonomi',
    grade: 'Kelas 5',
    question: 'Saat siswa membeli buku tulis di koperasi sekolah lalu menggunakannya untuk belajar, siswa bertindak sebagai apa?',
    options: ['Produsen', 'Konsumen', 'Distributor'],
    correctIndex: 1,
    explanation: 'Orang yang memakai atau menghabiskan nilai guna barang dan jasa disebut konsumen.',
  },
  {
    id: 'e8',
    topic: 'ekonomi',
    grade: 'Kelas 5',
    question: 'Mengapa perdagangan antarpulau di Indonesia sangat penting dilakukan?',
    options: [
      'Agar semua pulau hanya menjual barang yang sama',
      'Untuk memenuhi kebutuhan barang yang tidak dihasilkan di daerah sendiri',
      'Supaya harga barang menjadi sulit ditemukan',
    ],
    correctIndex: 1,
    explanation: 'Setiap pulau memiliki kekayaan alam berbeda. Perdagangan antarpulau membuat kebutuhan masyarakat di seluruh Indonesia terpenuhi.',
  },

  // --- TOPIK 3: PENINGGALAN SEJARAH NUSANTARA (8 Soal) ---
  {
    id: 's1',
    topic: 'sejarah',
    grade: 'Kelas 4',
    question: 'Candi Borobudur di Magelang, Jawa Tengah merupakan peninggalan sejarah megah yang bercorak agama apa?',
    options: ['Buddha', 'Hindu', 'Islam'],
    correctIndex: 0,
    explanation: 'Candi Borobudur dibangun pada masa Dinasti Syailendra dan merupakan candi Buddha terbesar di dunia.',
  },
  {
    id: 's2',
    topic: 'sejarah',
    grade: 'Kelas 4',
    question: 'Kerajaan Hindu tertua di Indonesia yang meninggalkan Prasasti Yupa di Kalimantan Timur adalah kerajaan apa?',
    options: ['Kerajaan Majapahit', 'Kerajaan Kutai', 'Kerajaan Sriwijaya'],
    correctIndex: 1,
    explanation: 'Kerajaan Kutai Martadipura di Kalimantan Timur adalah kerajaan Hindu tertua di Nusantara dengan raja terkenal Mulawarman.',
  },
  {
    id: 's3',
    topic: 'sejarah',
    grade: 'Kelas 4',
    question: 'Patih Gajah Mada mengucapkan Sumpah Palapa untuk mempersatukan Nusantara pada masa Kerajaan apa?',
    options: ['Kerajaan Majapahit', 'Kerajaan Tarumanegara', 'Kerajaan Singasari'],
    correctIndex: 0,
    explanation: 'Mahapatih Gajah Mada mengabdi di Kerajaan Majapahit dan berhasil membawa Majapahit ke masa kejayaan bersama Raja Hayam Wuruk.',
  },
  {
    id: 's4',
    topic: 'sejarah',
    grade: 'Kelas 4',
    question: 'Kerajaan Sriwijaya di Sumatera Selatan terkenal di seluruh Asia sebagai kerajaan apa?',
    options: [
      'Kerajaan maritim yang kuat dengan armada laut besar',
      'Kerajaan pembuat kereta api pertama',
      'Kerajaan di puncak gunung es',
    ],
    correctIndex: 0,
    explanation: 'Kerajaan Sriwijaya menguasai jalur perdagangan laut Nusantara serta menjadi pusat pembelajaran agama Buddha.',
  },
  {
    id: 's5',
    topic: 'sejarah',
    grade: 'Kelas 5',
    question: 'Kerajaan bercorak Islam pertama di Indonesia yang berdiri di wilayah Aceh adalah kerajaan apa?',
    options: ['Kerajaan Demak', 'Kerajaan Samudra Pasai', 'Kerajaan Gowa-Tallo'],
    correctIndex: 1,
    explanation: 'Kerajaan Samudra Pasai berdiri sekitar abad ke-13 di Aceh dengan raja pertamanya Sultan Malik Al-Saleh.',
  },
  {
    id: 's6',
    topic: 'sejarah',
    grade: 'Kelas 4',
    question: 'Kompleks Candi Prambanan di perbatasan Yogyakarta dan Jawa Tengah merupakan peninggalan bercorak agama apa?',
    options: ['Hindu', 'Buddha', 'Konghucu'],
    correctIndex: 0,
    explanation: 'Candi Prambanan adalah candi Hindu terbesar di Indonesia yang didedikasikan untuk Trimurti (Brahma, Wisnu, Siwa).',
  },
  {
    id: 's7',
    topic: 'sejarah',
    grade: 'Kelas 5',
    question: 'Siapakah tokoh pahlawan nasional yang dikenal sebagai Bapak Pendidikan Nasional dan pendiri Taman Siswa?',
    options: ['Pangeran Diponegoro', 'Ki Hajar Dewantara', 'Kapitan Pattimura'],
    correctIndex: 1,
    explanation: 'Ki Hajar Dewantara mendirikan Taman Siswa dan mewariskan semboyan "Tut Wuri Handayani". Hari lahirnya diperingati sebagai Hari Pendidikan Nasional.',
  },
  {
    id: 's8',
    topic: 'sejarah',
    grade: 'Kelas 5',
    question: 'Perahu layar tradisional berkayu kokoh warisan pelaut tangguh Bugis-Makassar bernama perahu apa?',
    options: ['Perahu Kora-Kora', 'Kapal Pinisi', 'Perahu Jukung'],
    correctIndex: 1,
    explanation: 'Kapal Pinisi adalah warisan budaya maritim dari Sulawesi Selatan yang telah menjelajah lautan dunia sejak berabad-abad lalu.',
  },
];

/**
 * ============================================================================
 * BANK TANTANGAN / AKTIVITAS LANGSUNG DI KELAS (4+ AKTIVITAS)
 * ============================================================================
 */
export const challengeBank: ChallengeActivity[] = [
  {
    id: 'c1',
    topic: 'ekonomi',
    title: 'Detektif Ekonomi Sekolah',
    instruction: 'Sebutkan 2 contoh kegiatan ekonomi yang ada di sekitar sekolahmu dalam 15 detik!',
    durationSeconds: 15,
    points: 15,
  },
  {
    id: 'c2',
    topic: 'budaya',
    title: 'Jelajah Budaya Nusantara',
    instruction: 'Sebutkan 3 nama tarian daerah atau rumah adat di Indonesia bersama kelompokmu dalam 15 detik!',
    durationSeconds: 15,
    points: 15,
  },
  {
    id: 'c3',
    topic: 'sejarah',
    title: 'Jejak Sejarah Bangsa',
    instruction: 'Sebutkan 2 nama pahlawan nasional atau peninggalan sejarah (candi/kerajaan) di Indonesia dalam 15 detik!',
    durationSeconds: 15,
    points: 15,
  },
  {
    id: 'c4',
    topic: 'budaya',
    title: 'Aksi Kompak Nusantara',
    instruction: 'Peragakan 1 gerakan tarian daerah atau nyanyikan 1 baris lagu daerah Indonesia bersama-sama dalam 15 detik!',
    durationSeconds: 15,
    points: 15,
  },
  {
    id: 'c5',
    topic: 'ekonomi',
    title: 'Profesi di Daerahku',
    instruction: 'Sebutkan 3 jenis pekerjaan bidang jasa yang sering kalian temui di sekitar rumah dalam 15 detik!',
    durationSeconds: 15,
    points: 15,
  },
];

/**
 * ============================================================================
 * KONFIGURASI 24 KOTAK PAPAN PERMAINAN (POLA ULAR TANGGA BERKELOK)
 * ============================================================================
 * Petak 1 berada di kiri bawah (START), berkelok ke kanan -> naik -> kiri -> naik -> kanan -> FINISH di petak 24 (kiri atas).
 */
export const boardTiles: BoardTile[] = [
  {
    id: 1,
    type: 'START',
    name: 'Pelabuhan Sunda Kelapa',
    regionHint: 'Titik Mulai Petualangan',
  },
  {
    id: 2,
    type: 'KUIS',
    name: 'Ranah Minang',
    regionHint: 'Sumatera Barat',
    defaultQuizId: 'b1',
  },
  {
    id: 3,
    type: 'KUIS',
    name: 'Pasar Terapung',
    regionHint: 'Kalimantan Selatan',
    defaultQuizId: 'e1',
  },
  {
    id: 4,
    type: 'TANGGA',
    name: 'Angin Muson Timur',
    regionHint: 'Jalur Pelayaran Pinisi',
    jumpTo: 9,
    bonusPoints: 5,
    jumpMessage: 'Angin Muson Timur mendorong kapal Pinisi melaju cepat! Kelompokmu melompat naik ke Petak 9 dan mendapat +5 Poin Bonus!',
  },
  {
    id: 5,
    type: 'TANTANGAN',
    name: 'Aksi Ekonomi Kelas',
    regionHint: 'Aktivitas Kelompok · 15 Detik',
    defaultChallengeId: 'c1',
  },
  {
    id: 6,
    type: 'KUIS',
    name: 'Candi Borobudur',
    regionHint: 'Jawa Tengah',
    defaultQuizId: 's1',
  },
  {
    id: 7,
    type: 'KUIS',
    name: 'Danau Toba',
    regionHint: 'Sumatera Utara',
    defaultQuizId: 'b4',
  },
  {
    id: 8,
    type: 'KUIS',
    name: 'Kebun Teh Dieng',
    regionHint: 'Dataran Tinggi',
    defaultQuizId: 'e4',
  },
  {
    id: 9,
    type: 'KUIS',
    name: 'Kerajaan Kutai',
    regionHint: 'Kalimantan Timur',
    defaultQuizId: 's2',
  },
  {
    id: 10,
    type: 'KUIS',
    name: 'Tanah Priangan',
    regionHint: 'Jawa Barat',
    defaultQuizId: 'b2',
  },
  {
    id: 11,
    type: 'TANTANGAN',
    name: 'Panggung Budaya',
    regionHint: 'Aktivitas Kelompok · 15 Detik',
    defaultChallengeId: 'c2',
  },
  {
    id: 12,
    type: 'ULAR',
    name: 'Ombak Selat Sunda',
    regionHint: 'Zona Hati-Hati',
    jumpTo: 7,
    jumpMessage: 'Gelombang pasang di Selat Sunda! Demi keselamatan pelayaran, kapal berputar balik ke Petak 7.',
  },
  {
    id: 13,
    type: 'KUIS',
    name: 'Pesisir Pantura',
    regionHint: 'Ekonomi Maritim',
    defaultQuizId: 'e3',
  },
  {
    id: 14,
    type: 'TANGGA',
    name: 'Jembatan Nusantara',
    regionHint: 'Semangat Gotong Royong',
    jumpTo: 19,
    bonusPoints: 5,
    jumpMessage: 'Hebat! Semangat gotong royong mempercepat perjalananmu melewati jembatan menuju Petak 19 (+5 Poin Bonus)!',
  },
  {
    id: 15,
    type: 'KUIS',
    name: 'Trowulan Majapahit',
    regionHint: 'Jawa Timur',
    defaultQuizId: 's3',
  },
  {
    id: 16,
    type: 'TANTANGAN',
    name: 'Tantangan Sejarah',
    regionHint: 'Aktivitas Kelompok · 15 Detik',
    defaultChallengeId: 'c3',
  },
  {
    id: 17,
    type: 'KUIS',
    name: 'Pulau Rote',
    regionHint: 'Nusa Tenggara Timur',
    defaultQuizId: 'b5',
  },
  {
    id: 18,
    type: 'KUIS',
    name: 'Koperasi Sejahtera',
    regionHint: 'Ekonomi Kerakyatan',
    defaultQuizId: 'e5',
  },
  {
    id: 19,
    type: 'KUIS',
    name: 'Serambi Mekkah',
    regionHint: 'Aceh Darussalam',
    defaultQuizId: 'b3',
  },
  {
    id: 20,
    type: 'KUIS',
    name: 'Sungai Musi',
    regionHint: 'Sumatera Selatan',
    defaultQuizId: 's4',
  },
  {
    id: 21,
    type: 'TANTANGAN',
    name: 'Gelora Seni Daerah',
    regionHint: 'Aktivitas Kelompok · 15 Detik',
    defaultChallengeId: 'c4',
  },
  {
    id: 22,
    type: 'ULAR',
    name: 'Kabut Gunung Merapi',
    regionHint: 'Zona Hati-Hati',
    jumpTo: 17,
    jumpMessage: 'Kabut tebal menyelimuti jalur pegunungan! Kelompokmu beristirahat aman dan mundur ke Petak 17.',
  },
  {
    id: 23,
    type: 'KUIS',
    name: 'Taman Siswa',
    regionHint: 'Yogyakarta',
    defaultQuizId: 's7',
  },
  {
    id: 24,
    type: 'FINISH',
    name: 'Puncak Kejayaan Nusantara',
    regionHint: 'Garis Akhir (+15 Poin Finis)',
    bonusPoints: 15,
  },
];
