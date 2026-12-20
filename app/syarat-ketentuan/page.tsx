import type { Metadata } from "next";
import { SITE, rupiah, PROGRAM_PAKET, TRIAL_PRICE, REGISTRATION_FEE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Ketentuan Layanan Ziel Kids Club: komitmen kelas awal, periode program dan biaya, Trial Class, izin dan penggantian jadwal, pendampingan selama sesi, laporan perkembangan, dan rujukan klinis.",
};

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Komitmen kelas awal",
    body: [
      "Komitmen 3 bulan wajib untuk kelas awal. Pendaftaran pertama tidak dapat diambil hanya 1 bulan.",
    ],
  },
  {
    title: "2. Periode program dan biaya",
    body: [
      `Program berjalan dan dibayar per periode 1 bulan, sesuai jadwal yang dipilih saat registrasi. Foundation (1x per minggu, 4 sesi) Harga Spesial ${rupiah(PROGRAM_PAKET[0].hargaSpesial)}, Growth (2x per minggu, 8 sesi) ${rupiah(PROGRAM_PAKET[1].hargaSpesial)}, Advanced (3x per minggu, 12 sesi) ${rupiah(PROGRAM_PAKET[2].hargaSpesial)}, dan Signature (4x per minggu, 16 sesi) ${rupiah(PROGRAM_PAKET[3].hargaSpesial)} per bulan.`,
      `Harga Normal adalah Trial ${rupiah(TRIAL_PRICE)} ditambah Registration Fee ${rupiah(REGISTRATION_FEE)} ditambah Harga Spesial bulan pertama. Paling Hemat 3 Bulan adalah biaya program 3 bulan yang dibayar langsung dan sudah termasuk hemat 10 persen, tidak berlaku untuk Trial dan Registration Fee.`,
    ],
  },
  {
    title: "3. Izin dan penggantian jadwal",
    body: [
      "Penggantian sesi karena izin hanya dapat dilakukan pada bulan yang sama. Setiap periode berlaku satu bulan, dan sesi yang telah melewati masa periodenya dianggap hangus. Sesi yang tidak digunakan tidak dapat diuangkan.",
      "Orang tua diimbau mengatur izin seperlunya dan tidak terlalu lama. Anak usia dini membangun rasa aman dari rutinitas yang dapat diprediksi, dan dari rasa aman itu regulasi diri, fokus, dan kemandiriannya bertumbuh melalui pengulangan yang konsisten. Jeda yang panjang membuat anak perlu beradaptasi kembali dan mengulang fondasi yang sedang dibangun, sehingga kemajuannya lebih sulit terpantau dan dilanjutkan dengan baik.",
    ],
  },
  {
    title: "4. Biaya pendaftaran",
    body: [
      `Registration Fee ${rupiah(REGISTRATION_FEE)}, dibayar satu kali, berlaku mulai 1 Desember 2026, mencakup administrasi dan berkas perkembangan anak.`,
    ],
  },
  {
    title: "5. Trial Class",
    body: [
      `Trial Class atau Development Session ${rupiah(TRIAL_PRICE)}, dibayar sebelum sesi dilaksanakan. Trial Class berjalan 60 menit dan sudah termasuk asesmen lisan 15 menit bersama orang tua, yaitu penyampaian hasil observasi dan pemetaan awal anak secara lisan. Asesmen lisan ini termasuk dalam biaya Trial ${rupiah(TRIAL_PRICE)}, bukan biaya tambahan.`,
    ],
  },
  {
    title: "6. Kehadiran dan ketepatan waktu",
    body: [
      "Anak diminta hadir 15 menit sebelum kelas dimulai, dan setiap sesi berjalan 60 menit. Waktu awal ini memberi anak kesempatan bertransisi dengan tenang, mengenal kembali lingkungan dan pendampingnya, dan menenangkan diri sebelum kegiatan dimulai.",
      "Ini terutama penting bagi anak bertipe pengamat atau observer, yang belajar dengan mengamati lebih dulu dari tepi sebelum berani bergabung, karena waktu mengamati inilah yang membangun rasa aman dan kesiapannya. Anak yang datang terburu-buru atau terlambat memulai dalam keadaan belum tenang, sehingga sebagian waktu sesinya habis untuk beradaptasi dan fondasi yang sedang dibangun tidak berlanjut dengan utuh.",
    ],
  },
  {
    title: "7. Pendampingan selama sesi",
    body: [
      "Sesudah masa transisi selesai, anak mengikuti sesi secara mandiri tanpa didampingi di dalam area belajar. Bapak/Ibu kami persilakan mengantar dan menjemput anak tepat waktu, dan apabila berkenan menunggu, tersedia ruang tunggu untuk maksimal satu orang pendamping.",
      "Ketentuan ini membantu anak membangun rasa aman dan kemandiriannya bersama pendamping dan lingkungannya, sebab kehadiran orang tua di dalam area belajar membuat fokus anak terbagi dan proses adaptasinya berjalan lebih panjang.",
    ],
  },
  {
    title: "8. Kesehatan anak",
    body: [
      "Anak yang sakit menular atau belum fit beristirahat di rumah dan mengabari admin. Sesi pengganti mengikuti kebijakan dan ketersediaan admin.",
    ],
  },
  {
    title: "9. Perubahan jadwal oleh ZKC",
    body: [
      "Informasi perubahan jadwal atau kegiatan disampaikan kepada orang tua melalui admin.",
    ],
  },
  {
    title: "10. Data dan foto anak",
    body: [
      "Data, foto, dan dokumentasi kegiatan anak hanya digunakan seizin orang tua.",
    ],
  },
  {
    title: "11. Pemetaan kebutuhan perkembangan",
    body: [
      "Hasil pemetaan dan laporan ZKC adalah pemetaan kebutuhan dan rekomendasi stimulasi, bukan diagnosis klinis.",
    ],
  },
  {
    title: "12. Rekomendasi jalur program",
    body: [
      "Berdasarkan pemetaan, Trial Class, atau Discovery SAM, ZKC dapat merekomendasikan jalur yang paling sesuai, termasuk memulai di ZKC bila anak belum siap mengikuti SAM atau melanjutkan ke SAM bila sudah siap. Ini rekomendasi profesional, bukan penilaian lulus atau gagal dan bukan diagnosis. Keputusan akhir ada pada orang tua.",
    ],
  },
  {
    title: "13. Laporan perkembangan per periode",
    body: [
      "Laporan hanya diberikan per periode sesuai paket 4x, 8x, 12x, atau 16x sesi, di akhir periode berjalan, bukan setiap sesi dan bukan di tengah periode. Parent Insight dan catatan singkat tetap berjalan seperti biasa.",
    ],
  },
  {
    title: "14. Rujukan klinis",
    body: [
      "Bila ditemukan red flag atau regresi (kemunduran kemampuan yang sebelumnya sudah dikuasai), ZKC menyampaikan kepada orang tua sejak awal dan merujuk anak kepada psikolog klinis mitra dengan surat rujukan. Diagnosis tetap kewenangan psikolog klinis.",
    ],
  },
  {
    title: "Sertifikat program",
    body: [
      "Sertifikat diberikan setelah anak tuntas 6 bulan dan 12 bulan program.",
    ],
  },
];

export default function SyaratKetentuan() {
  return (
    <main className="bg-cream-50">
      <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-600">
          Syarat dan Ketentuan
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-bark-900 md:text-4xl">
          Ketentuan Layanan Ziel Kids Club
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-bark-700 md:text-base">
          Ketentuan ini menjadi kesepakatan antara {SITE.name} dan orang tua
          peserta program. {SITE.name} adalah kelas stimulasi terstruktur
          berbasis play based learning. Mohon dibaca sebelum registrasi, agar
          perjalanan anak berjalan tenang dan jelas sejak awal.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-bark-700">
          {SITE.address} · WhatsApp {SITE.waDisplay} · Instagram
          @zielkidsclub
        </p>
        <div className="mt-10 space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-xl font-bold text-bark-900">
                {s.title}
              </h2>
              {s.body.map((p, i) => (
                <p
                  key={i}
                  className="mt-3 text-sm leading-relaxed text-bark-700 md:text-base"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
        <p className="mt-10 border-t border-bark-500/20 pt-6 text-sm leading-relaxed text-bark-800">
          Dengan melakukan pendaftaran dan pembayaran, orang tua dianggap
          telah membaca, memahami, dan menyetujui seluruh ketentuan dalam
          dokumen ini. Dokumen resmi Ketentuan Layanan juga dapat diunduh di{" "}
          <a
            href={SITE.docs.ketentuan}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-terracotta-600 underline decoration-terracotta-300 underline-offset-4 hover:decoration-terracotta-600"
          >
            is.gd/KetentuanZKC
          </a>
          .
        </p>
        <p className="mt-4 font-display text-sm italic text-bark-700">
          {SITE.motto}
        </p>
      </div>
    </main>
  );
}
