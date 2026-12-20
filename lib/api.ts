// Kontrak data frontend.
// Event, sesi kelas, dan promo SENGAJA dikosongkan: tidak ada data contoh
// yang ditampilkan ke publik. Isi dari database (Supabase) setelah backend
// aktif kembali, atau dari data event asli yang sudah pasti jadwalnya.
// Pendaftaran berjalan lewat WhatsApp admin sesuai alur resmi
// (konsultasi, Trial Class, pemetaan, registrasi).

export type EventCategory = "popup" | "talkshow" | "workshop" | "training";
export type EventStatus = "upcoming" | "ongoing" | "completed" | "cancelled";

export interface AgeSession {
  id: string;
  label: string;
  ageRange: string;
  startTime: string;
  endTime: string;
}

export interface ZkcEvent {
  id: string;
  name: string;
  category: EventCategory;
  date: string; // YYYY-MM-DD
  startTime: string;
  endTime: string;
  location: string;
  priceIdr: number; // 0 = gratis
  quota?: number;
  participants?: number;
  description: string;
  flyerUrl?: string;
  status: EventStatus;
  ageSessions: AgeSession[];
}

export interface ClassSession {
  id: string;
  program: "trial" | "regular" | "private";
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  quota: number;
  ageGroup?: string;
}

export interface Article {
  slug: string;
  title: string;
  category: "parenting" | "tumbuh-kembang" | "montessori" | "early-childhood";
  excerpt: string;
  body: string[];
  publishedAt: string;
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  validUntil?: string;
}

export interface RegistrationInput {
  childName: string;
  birthDate: string;
  parentName: string;
  parentPhone: string;
  notes?: string;
  kind: "trial" | "regular" | "event";
  sessionId?: string;
  eventId?: string;
  packageSessions?: number;
}

// ---------- DATA ----------
// Kosong sampai ada event asli terjadwal. Jangan isi data contoh di sini,
// halaman publik akan menampilkannya seolah nyata.
const EVENTS: ZkcEvent[] = [];

const CLASS_SESSIONS: ClassSession[] = [];

const ARTICLES: Article[] = [
  {
    slug: "memahami-tantrum-anak",
    title: "Memahami Tantrum: Perilaku Anak adalah Informasi",
    category: "parenting",
    excerpt: "Tantrum bukan kenakalan. Pelajari cara membaca sinyalnya dengan tenang.",
    body: [
      "Perilaku anak adalah informasi. Di balik setiap perilaku ada komunikasi yang belum tersampaikan, yaitu kebutuhan, rasa tidak nyaman, atau kesulitan yang belum mampu anak ungkapkan dengan kata.",
      "Anak usia dini belum memiliki regulasi emosi yang matang. Tugas orang dewasa adalah membaca informasi itu lebih dahulu, lalu membantu anak menyampaikan kebutuhannya dengan cara yang lebih tepat.",
      "Langkah praktis: turunkan posisi sejajar anak, akui perasaannya dengan kata sederhana, tawarkan pilihan terbatas, dan beri waktu. Anak yang menangis saat berpisah pun wajar, karena menangis adalah cara anak menyampaikan rasa tidak nyamannya, bukan tanda anak tidak cocok atau gagal.",
    ],
    publishedAt: "2026-10-05",
  },
  {
    slug: "stimulasi-motorik-kasar",
    title: "5 Ide Stimulasi Motorik Kasar di Rumah",
    category: "tumbuh-kembang",
    excerpt: "Gerak adalah fondasi fokus. Ide sederhana yang bisa dilakukan di ruang tamu.",
    body: [
      "Gerak adalah fondasi belajar. Tubuh yang kuat menopang fokus, bahasa, dan kesiapan anak, dan fokus adalah keterampilan yang dibangun bertahap melalui gerak, bermain, dan pengalaman nyata yang berulang.",
      "Coba di rumah: merangkak di terowongan kardus, melempar bola ke keranjang, berjalan di garis, memanjat dan melompat dengan aman, serta menari mengikuti musik.",
    ],
    publishedAt: "2026-09-28",
  },
  {
    slug: "prinsip-observe-first",
    title: "Observe First: Prinsip Kami Sebelum Merespons Anak",
    category: "montessori",
    excerpt: "Mengapa kami memahami anak lebih dulu sebelum menuntunnya bertumbuh.",
    body: [
      "Prinsip Ziel Kids Club: Observe First. Understand Before Responding. Inilah cara kami mendampingi setiap anak, memahami lebih dulu, lalu menuntunnya bertumbuh dengan tenang dan percaya diri.",
      "Pemetaan kebutuhan perkembangan membaca anak secara utuh dalam 9 Aspek Perkembangan, dari Moral and Values sampai Executive Function and School Readiness. Hasilnya disusun menjadi IDP atau Individual Development Plan, rencana pendampingan individual anak.",
      "Tiga pegangan kami: Regulate Before Academics, anak yang tenang dan teratur lebih siap belajar. Connecting Before Correcting, hubungan dan rasa aman dibangun lebih dulu sebelum perilaku diarahkan. Foundation Before Acceleration, fondasi perkembangan dikuatkan lebih dulu sebelum anak melaju ke tahap berikutnya.",
    ],
    publishedAt: "2026-09-20",
  },
  {
    slug: "screen-time-anak-usia-dini",
    title: "Screen Time untuk Anak Usia Dini: Panduan Tenang",
    category: "early-childhood",
    excerpt: "Bukan soal melarang total, tapi soal porsi dan pendampingan.",
    body: [
      "Anak belajar paling baik lewat play based learning, gerak, dan pengalaman nyata yang sesuai dengan tahap perkembangannya.",
      "Jika menggunakan gawai: pilih konten berkualitas, dampingi dan ajak berdialog, batasi durasi, dan hindari saat makan serta menjelang tidur.",
    ],
    publishedAt: "2026-09-12",
  },
];

const PROMOS: Promo[] = [];

// ---------- IMPLEMENTASI ----------
export async function getEvents(): Promise<ZkcEvent[]> {
  return EVENTS;
}
export async function getUpcomingEvents(): Promise<ZkcEvent[]> {
  const all = await getEvents();
  return all.filter((e) => e.status === "upcoming").sort((a, b) => a.date.localeCompare(b.date));
}
export async function getClassSessions(): Promise<ClassSession[]> {
  return CLASS_SESSIONS;
}
export async function getArticles(): Promise<Article[]> {
  return ARTICLES;
}
export async function getArticle(slug: string): Promise<Article | undefined> {
  return ARTICLES.find((a) => a.slug === slug);
}
export async function getPromos(): Promise<Promo[]> {
  return PROMOS;
}

// Pendaftaran dan pengajuan kerjasama TIDAK diproses di situs ini.
// Alur resmi: konsultasi dan registrasi lewat WhatsApp admin.
// Fungsi ini dipertahankan agar komponen lama gagal secara jujur,
// bukan berpura-pura berhasil.
export async function submitRegistration(
  _input: RegistrationInput
): Promise<{ id: string }> {
  throw new Error("Pendaftaran dilakukan lewat WhatsApp admin.");
}
export async function submitPartnership(_input: {
  name: string; institution: string; kind: string; phone: string; message: string;
}): Promise<{ id: string }> {
  throw new Error("Pengajuan kerjasama dilakukan lewat WhatsApp admin.");
}
