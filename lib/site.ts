// Data resmi Ziel Kids Club.
// Sumber: Brosur Program 2026-2027, Ketentuan Layanan, dan Informasi bagi
// Orang Tua (Tanya Jawab) — dokumen resmi yang dikirim admin ke orang tua,
// versi 27 November 2026. Ubah di sini bila dokumen resmi berubah.

export const SITE = {
  name: "Ziel Kids Club",
  tagline: "Child Development Center",
  motto: "Understanding Children. Strengthening Families.",
  mottoId: "Memahami Anak. Menguatkan Keluarga.",
  city: "Malang",
  address:
    "Jl. Karanglo Indah Blok A No.26, Balearjosari, Kec. Blimbing, Kota Malang, Jawa Timur 65126",
  waAdmin: "6285117623313",
  waDisplay: "+62 851-1762-3313",
  instagram: "https://instagram.com/zielkidsclub",
  threads: "https://threads.com/@zielkidsclub",
  yayasan: "Yayasan Tunas Pelita Cakrawala Insani",
  docs: {
    brosur: "https://is.gd/BrosurZKC",
    ketentuan: "https://is.gd/KetentuanZKC",
    tanyaJawab: "https://is.gd/TanyaJawabZKC",
  },
} as const;

export const waLink = (text: string) =>
  `https://wa.me/${SITE.waAdmin}?text=${encodeURIComponent(text)}`;

/** Format rupiah gaya dokumen resmi: Rp400.000 */
export const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

// ---------- 9 Aspek Perkembangan (resmi) ----------
export const ASPEK_PERKEMBANGAN = [
  {
    name: "Moral and Values",
    desc: "Karakter yang tumbuh lewat kebiasaan baik dalam keseharian.",
  },
  {
    name: "Physical and Motor",
    desc: "Kekuatan, koordinasi, dan keterampilan gerak kasar maupun halus.",
  },
  {
    name: "Cognitive",
    desc: "Kemampuan berpikir, memahami, dan memecahkan masalah.",
  },
  {
    name: "Language and Communication",
    desc: "Memahami pesan dan menyampaikan kebutuhan serta gagasan.",
  },
  {
    name: "Social and Emotional",
    desc: "Berinteraksi dengan orang lain dan mengelola perasaan.",
  },
  {
    name: "Adaptive Skills and Independence",
    desc: "Terampil mengurus diri dalam aktivitas harian sesuai usia.",
  },
  {
    name: "Sensory Processing and Self-Regulation",
    desc: "Mengolah rangsang dan menenangkan diri.",
  },
  {
    name: "Creativity and Play",
    desc: "Berimajinasi dan belajar lewat eksplorasi.",
  },
  {
    name: "Executive Function and School Readiness",
    desc: "Atensi dan pengendalian diri untuk mengikuti pembelajaran.",
  },
] as const;

// ---------- Program dan biaya (resmi) ----------
export const TRIAL_PRICE = 110_000; // termasuk asesmen lisan 15 menit
export const REGISTRATION_FEE = 100_000; // satu kali, mulai 1 Desember 2026

export interface ProgramPaket {
  name: string;
  journey: string;
  journeyDesc: string;
  perWeek: number;
  sessions: number;
  hargaSpesial: number; // per bulan
  hargaNormal: number; // Trial + Registration Fee + Harga Spesial bulan pertama
  palingHemat3Bulan: number; // 3 bulan dibayar langsung, hemat 10%
  badge?: string;
  manfaat: string[];
  ritme: string;
}

export const PROGRAM_PAKET: ProgramPaket[] = [
  {
    name: "Foundation",
    journey: "Foundation Journey, Membangun Fondasi",
    journeyDesc:
      "Program awal yang berjalan mengikuti rencana pendampingan individual anak, dengan komitmen 3 bulan untuk kelas awal.",
    perWeek: 1,
    sessions: 4,
    hargaSpesial: 400_000,
    hargaNormal: 610_000,
    palingHemat3Bulan: 1_080_000,
    manfaat: [
      "Pemetaan kebutuhan perkembangan dan IDP",
      "Fondasi Physical and Motor serta Sensory Processing and Self-Regulation",
      "Laporan per periode (Foundation Report)",
    ],
    ritme:
      "4x sesi per periode. Ritme stimulasi terjaga dan perkembangan anak terpantau dari periode ke periode.",
  },
  {
    name: "Growth",
    journey: "Growth Journey, Menguatkan Fondasi",
    journeyDesc:
      "Fondasi Physical and Motor serta Sensory Processing and Self-Regulation dikuatkan secara bertahap, dan tahap ini paling direkomendasikan. Orang tua dilibatkan sebagai mitra pendampingan melalui Parent Insight.",
    perWeek: 2,
    sessions: 8,
    hargaSpesial: 700_000,
    hargaNormal: 910_000,
    palingHemat3Bulan: 1_890_000,
    badge: "Paling Direkomendasikan",
    manfaat: [
      "Seluruh manfaat Foundation dan Parent Insight",
      "Pendampingan individual dan rekomendasi stimulasi di rumah",
      "Laporan per periode (Progress Report)",
    ],
    ritme:
      "8x sesi per periode. Stimulasi lebih konsisten sehingga kemajuan anak terpantau lebih rapat.",
  },
  {
    name: "Advanced",
    journey: "Advanced Journey, Memantau dan Mengoptimalkan",
    journeyDesc:
      "Perkembangan anak dipantau secara berkala, dan pendampingan disesuaikan dengan hasil pemantauan.",
    perWeek: 3,
    sessions: 12,
    hargaSpesial: 940_000,
    hargaNormal: 1_150_000,
    palingHemat3Bulan: 2_538_000,
    manfaat: [
      "Seluruh manfaat Growth",
      "Pengembangan Executive Function and School Readiness",
      "Laporan per periode (Development Graph), stimulasi alam dan komunitas",
    ],
    ritme:
      "12x sesi per periode. Pendampingan lebih intensif untuk target perkembangan yang sedang dikejar.",
  },
  {
    name: "Signature",
    journey: "Signature Journey, Menggali Potensi Anak",
    journeyDesc:
      "Pendampingan individual jangka panjang yang paling lengkap, dengan pemetaan profil kekuatan dan potensi anak dalam 9 Aspek Perkembangan.",
    perWeek: 4,
    sessions: 16,
    hargaSpesial: 1_200_000,
    hargaNormal: 1_410_000,
    palingHemat3Bulan: 3_240_000,
    badge: "Paling Lengkap",
    manfaat: [
      "Seluruh manfaat Advanced dan pemetaan gaya belajar",
      "Profil kekuatan dan peta pendampingan jangka panjang",
      "Laporan menyeluruh dan gratis Discovery Class di SAM",
    ],
    ritme:
      "16x sesi per periode. Pendampingan paling intensif dengan pemantauan paling rapat, sesuai untuk kebutuhan pendampingan yang lebih spesifik.",
  },
];

// ---------- Jadwal layanan (resmi, 60 menit per sesi) ----------
export const JADWAL_LAYANAN = [
  {
    program: "Kelas Reguler Preschool, 3 - 6 tahun",
    hari: "Senin - Kamis",
    waktu: "Sesi 1, 08.30 - 09.30",
  },
  {
    program: "Kelas Reguler Baby Toddler, 6 - 36 bulan",
    hari: "Senin - Kamis",
    waktu: "Sesi 2, 10.30 - 11.30",
  },
  {
    program: "Trial Class",
    hari: "Sabtu",
    waktu: "Preschool 08.30 - 09.30, Baby Toddler 10.30 - 11.30",
  },
  {
    program: "Community Class",
    hari: "Minggu",
    waktu: "Preschool 08.30 - 09.30, Baby Toddler 10.30 - 11.30",
  },
  {
    program: "Private Class by request",
    hari: "Disesuaikan",
    waktu: "Mengikuti kebutuhan anak dan keluarga",
  },
  {
    program: "Special Needs by request",
    hari: "Disesuaikan",
    waktu: "Mengikuti kebutuhan anak dan keluarga",
  },
] as const;

export const ARTICLE_COVERS: Record<string, { src: string; alt: string }> = {
  "memahami-tantrum-anak": {
    src: "/illustrations/ilus-09.jpg",
    alt: "Ilustrasi keluarga bermain riang bersama di taman",
  },
  "stimulasi-motorik-kasar": {
    src: "/illustrations/ilus-07.jpg",
    alt: "Ilustrasi balita menuang air ke gelas dalam aktivitas practical life",
  },
  "prinsip-observe-first": {
    src: "/illustrations/ilus-02.jpg",
    alt: "Ilustrasi para pendidik melakukan aktivitas practical life Montessori",
  },
};

export const EVENT_CATEGORIES = [
  { slug: "popup", label: "Pop Up Class / Playdate" },
  { slug: "talkshow", label: "Talkshow Parenting" },
  { slug: "workshop", label: "Workshop Montessori" },
  { slug: "training", label: "Pelatihan Guru" },
] as const;

export const ARTICLE_CATEGORIES = [
  { slug: "parenting", label: "Parenting" },
  { slug: "tumbuh-kembang", label: "Tumbuh Kembang" },
  { slug: "montessori", label: "Montessori" },
  { slug: "early-childhood", label: "Early Childhood" },
] as const;

// Ranah observasi internal untuk portal guru/orang tua (data contoh demo).
// Untuk tampilan publik gunakan ASPEK_PERKEMBANGAN di atas.
export const OBSERVATION_DOMAINS = [
  { key: "gross_motor", label: "Motorik Kasar" },
  { key: "fine_motor", label: "Motorik Halus & Koordinasi" },
  { key: "sensory", label: "Sensory Processing" },
  { key: "attention", label: "Atensi / Konsentrasi" },
  { key: "language", label: "Bahasa & Komunikasi" },
  { key: "socio_emotional", label: "Sosial-Emosional" },
  { key: "independence", label: "Kemandirian / Practical Life" },
  { key: "executive_function", label: "Executive Function" },
  { key: "adaptive", label: "Adaptive Behavior" },
] as const;

/**
 * Ulasan Google asli dari listing "Ziel Kids Club - kelas stimulasi anak"
 * di Google Maps, dikutip verbatim. Diambil 20 Desember 2026:
 * rating 5,0 dari 55 ulasan, seluruhnya bintang 5.
 * Perbarui berkala dari listing aslinya; jangan mengubah kata-kata pengulas.
 */
export const GOOGLE_REVIEWS = {
  rating: "5,0",
  total: 55,
  url: "https://www.google.com/maps/place/Ziel+Kids+Club+-+kelas+stimulasi+anak/@-7.9150992,112.6446332,17z/data=!4m8!3m7!1s0x2dd62bb0bb8b1f09:0xd45c3ced9785229c!8m2!3d-7.9150992!4d112.6446332!9m1!1b1!16s%2Fg%2F11mkbggqqm",
  items: [
    {
      name: "Fitri Prity",
      when: "3 bulan lalu",
      text: "Tempatnya nyaman, bersih, dan tertata dengan baik. Fasilitasnya juga sangat mendukung aktivitas anak, sehingga membuat anak-anak betah. Yang paling penting, suasananya terasa hangat dan aman untuk bermain serta belajar. Terima kasih sudah memberikan pengalaman yang menyenangkan untuk anak kami, semoga semakin sukses kedepannya 🥰",
    },
    {
      name: "Rahmad Wibowo",
      when: "sebulan lalu",
      text: "Sudah beberapa kali ikut pop up classnya ziel membuat anak jadi semakin berani berinteraksi dengan teman-teman sebayanya. Kegiatan selalu seru dan penuh makna.",
    },
    {
      name: "Jelita Virliana",
      when: "5 bulan lalu",
      text: "Baby class yg nyaman sejauh ini dari tempat lain yg pernah ku coba. Anak saya menunjukan perkembangan yg baik, terimakasih ziel 🥰",
    },
    {
      name: "lavica vioveta",
      when: "3 bulan lalu",
      text: "baru cobain popup class nya kemarin, tertarik join ziel kids club karena temanya color & natural. Kegiatan seruseru, miss nya ramah, tempat nyaman ✨",
    },
  ],
} as const;
