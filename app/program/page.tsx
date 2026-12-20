import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading, CtaButton, Badge } from "@/components/ui";
import {
  SITE,
  waLink,
  rupiah,
  ASPEK_PERKEMBANGAN,
  PROGRAM_PAKET,
  JADWAL_LAYANAN,
  TRIAL_PRICE,
  REGISTRATION_FEE,
} from "@/lib/site";
import PackagePicker from "./package-picker";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Program Kelas Stimulasi Anak",
  description:
    "Program kelas stimulasi anak di Malang usia 6 bulan sampai 6 tahun: Trial Class Rp110.000, Foundation, Growth, Advanced, Signature. Lihat biaya dan jadwalnya.",
  alternates: { canonical: "/program" },
};

const FORMAT_KELAS = [
  {
    title: "Private Class",
    desc: "Pendampingan individual penuh, mengikuti profil perkembangan anak.",
  },
  {
    title: "Small Class",
    desc: "Kelompok kecil dengan jumlah peserta terbatas dan target pendampingan individual untuk setiap anak.",
  },
  {
    title: "Community Class",
    desc: "Kelas komunitas setiap hari Minggu untuk melatih keterampilan sosial anak.",
  },
];

export default function ProgramPage() {
  const faqs = [
    {
      q: "Ziel Kids Club itu sekolah, daycare, atau tempat terapi?",
      a: "ZKC adalah Child Development Center untuk anak usia 6 bulan sampai 6 tahun, yang mendampingi pengoptimalan perkembangan anak melalui kelas stimulasi terstruktur berbasis play based learning yang disusun individual dari hasil pemetaan kebutuhan perkembangan anak.",
    },
    {
      q: "Apa itu pemetaan kebutuhan perkembangan dan IDP?",
      a: "Pemetaan adalah observasi terstruktur untuk memahami profil perkembangan anak dalam 9 Aspek Perkembangan. Hasilnya disusun menjadi IDP atau Individual Development Plan, yaitu rencana pendampingan individual anak.",
    },
    {
      q: "Berapa durasi satu sesi? Apakah orang tua mendampingi di dalam kelas?",
      a: "Satu sesi reguler berdurasi 60 menit. Trial Class berdurasi 60 menit ditambah asesmen lisan 15 menit bersama orang tua, sudah termasuk dalam biaya Trial Rp110.000. Pada masa transisi sekitar satu minggu pertama, pendampingan dilakukan bertahap. Sesudahnya, sesi berlangsung tanpa pendamping di dalam area belajar dan orang tua menunggu di ruang tunggu maksimal 1 orang, agar anak membangun rasa aman dan hubungan percaya dengan pendampingnya.",
    },
    {
      q: "Kenapa kelas awal wajib 3 bulan?",
      a: "Perkembangan anak berlangsung bertahap dan memerlukan stimulasi yang konsisten, sehingga periode 3 bulan memberi waktu yang memadai untuk observasi, pendampingan, dan evaluasi. Biaya dapat dibayar per bulan atau Paling Hemat 3 Bulan dengan hemat 10 persen.",
    },
    {
      q: "Kapan laporan perkembangan dan sertifikat diberikan?",
      a: "Laporan diberikan per periode di akhir periode, sesuai jumlah sesi pada paket yang diambil (4, 8, 12, atau 16 sesi), dan tidak diberikan pada setiap sesi. Parent Insight dan catatan singkat tetap berjalan seperti biasa. Sertifikat diberikan setelah anak menyelesaikan 6 bulan dan 12 bulan program.",
    },
    {
      q: "Anak saya mengalami keterlambatan bicara, kesulitan atensi, atau kebutuhan perkembangan khusus. Apakah bisa mengikuti program?",
      a: "Bisa. ZKC terbuka untuk anak dengan beragam profil perkembangan, dan program disusun individual setelah pemetaan kebutuhan perkembangan. Bila ditemukan red flag atau indikator risiko perkembangan, temuan disampaikan kepada Bapak/Ibu dan anak dirujuk kepada psikolog klinis mitra, karena diagnosis adalah kewenangan psikolog klinis, bukan ZKC.",
    },
    {
      q: "Apakah ada worksheet dan calistung?",
      a: "Bukan fokus utama di ZKC. Kesiapan literasi dan numerasi awal dibangun dari fondasi perkembangan yang kuat, dan membaca, menulis, dan berhitung berkembang sebagai hasilnya.",
    },
    {
      q: "Bolehkah sesi diganti bila anak izin?",
      a: "Penggantian sesi karena izin hanya dapat dilakukan pada bulan yang sama. Setiap periode berlaku satu bulan, dan sesi yang telah melewati masa periodenya dianggap hangus serta tidak dapat diuangkan. Anak yang sakit beristirahat di rumah sampai pulih dan Bapak/Ibu mengabari admin.",
    },
    {
      q: "Bagaimana cara mendaftar?",
      a: "Empat langkah, yaitu konsultasi awal melalui WhatsApp, mengikuti Trial Class, menerima penyampaian hasil pemetaan dan rekomendasi pendampingan, lalu registrasi dan memulai sesi reguler. Keputusan melanjutkan ada pada Bapak/Ibu.",
    },
  ];

  const programSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Program Kelas Stimulasi Anak Ziel Kids Club Malang",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Service",
          name: "Trial Class Ziel Kids Club",
          description:
            "Sesi 60 menit setiap Sabtu untuk anak usia 6 bulan sampai 6 tahun, termasuk asesmen lisan 15 menit bersama orang tua.",
          provider: { "@type": "ChildCare", name: "Ziel Kids Club" },
          areaServed: "Malang",
          offers: {
            "@type": "Offer",
            price: TRIAL_PRICE,
            priceCurrency: "IDR",
            url: "https://zielkidsclub.com/jadwal",
          },
        },
      },
      ...PROGRAM_PAKET.map((p, i) => ({
        "@type": "ListItem",
        position: i + 2,
        item: {
          "@type": "Service",
          name: `Program ${p.name} Ziel Kids Club`,
          description: `${p.journey}. ${p.perWeek}x per minggu, ${p.sessions} sesi per periode untuk anak usia 6 bulan sampai 6 tahun di Malang.`,
          provider: { "@type": "ChildCare", name: "Ziel Kids Club" },
          areaServed: "Malang",
          offers: {
            "@type": "Offer",
            price: p.hargaSpesial,
            priceCurrency: "IDR",
            url: "https://zielkidsclub.com/program",
          },
        },
      })),
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="bg-cream-50">
      {/* 1. Header halaman */}
      <section className="mx-auto max-w-4xl px-5 pb-12 pt-14 text-center md:pt-20">
        <Badge>Program Journey</Badge>
        <h1 className="mt-4 font-display text-4xl font-bold text-bark-900 md:text-5xl">
          Program Kelas Stimulasi Anak
        </h1>
        <p className="mx-auto mt-4 max-w-[65ch] text-base leading-relaxed text-bark-700 md:text-lg">
          Hasil pemetaan menjadi dasar perjalanan anak. Lima tahapan
          pendampingan berikut berjalan bertahap sesuai kebutuhan
          perkembangan dan ritme setiap anak, dimulai dari rasa aman, lalu
          berangsur menuju kemandirian.
        </p>
      </section>

      {/* 2. Tahapan pendampingan */}
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <div className="relative overflow-hidden rounded-[1.25rem] shadow-sm ring-1 ring-bark-500/10">
          <Image
            src="/illustrations/ilus-09.jpg"
            alt="Anak-anak bermain bersama dengan riang di kelas Ziel Kids Club"
            width={1200}
            height={600}
            className="h-56 w-full object-cover md:h-72"
          />
        </div>
        <ol className="mt-10">
          <li className="flex gap-5 border-t border-bark-500/20 py-6 md:gap-8">
            <span className="font-display text-lg font-bold text-terracotta-500">
              01
            </span>
            <div className="flex-1">
              <h2 className="font-display text-xl font-bold text-bark-900 md:text-2xl">
                Trial Class, Mengenal dan Terhubung
              </h2>
              <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-bark-700 md:text-base">
                Sesi 60 menit setiap hari Sabtu untuk mengenal anak dan
                adaptasinya terhadap lingkungan. Sudah termasuk asesmen lisan
                15 menit bersama orang tua mengenai hasil observasi dan
                pemetaan awal anak. Investasi {rupiah(TRIAL_PRICE)}, dibayar
                sebelum sesi dilaksanakan.
              </p>
            </div>
          </li>
          {PROGRAM_PAKET.map((paket, i) => (
            <li
              key={paket.name}
              className="flex gap-5 border-t border-bark-500/20 py-6 md:gap-8"
            >
              <span className="font-display text-lg font-bold text-terracotta-500">
                {String(i + 2).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h2 className="font-display text-xl font-bold text-bark-900 md:text-2xl">
                  {paket.journey}
                  {paket.badge && (
                    <span className="ml-3 align-middle">
                      <Badge>{paket.badge}</Badge>
                    </span>
                  )}
                </h2>
                <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-bark-700 md:text-base">
                  {paket.journeyDesc}
                </p>
                <p className="mt-2 text-sm font-semibold text-bark-800">
                  {paket.perWeek}x per minggu, {paket.sessions} sesi per
                  periode. Harga Spesial {rupiah(paket.hargaSpesial)} per
                  bulan.
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-sm leading-relaxed text-bark-700">
          Kenaikan tahap bukan target yang dikejar, melainkan hasil dari
          fondasi yang sudah kuat. Setiap anak melangkah mengikuti kesiapan
          dan ritme perkembangannya.
        </p>
      </section>

      {/* 3. Investasi program */}
      <section className="bg-sage-50 py-14">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            align="left"
            title="Investasi Program"
            subtitle="Investasi pada fondasi perkembangan anak sejak dini. Biayanya transparan dan nilai per sesinya mulai Rp75.000. Program berjalan dan dibayar per periode 1 bulan, sesuai jadwal yang dipilih saat registrasi."
          />
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-bark-500/15 md:p-8">
            <PackagePicker />
          </div>

          <div className="mt-8 overflow-x-auto rounded-[1.25rem] bg-white shadow-sm ring-1 ring-bark-500/10">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="px-6 pt-6 text-left font-display text-lg font-bold text-bark-900">
                Ringkasan Biaya
              </caption>
              <thead>
                <tr className="border-b border-bark-500/15 text-xs uppercase tracking-wide text-bark-700">
                  <th scope="col" className="px-6 py-4 font-bold">Program</th>
                  <th scope="col" className="px-6 py-4 font-bold">Sesi</th>
                  <th scope="col" className="px-6 py-4 font-bold">Harga Spesial</th>
                  <th scope="col" className="px-6 py-4 font-bold">Harga Normal</th>
                  <th scope="col" className="px-6 py-4 font-bold">Paling Hemat 3 Bulan</th>
                </tr>
              </thead>
              <tbody>
                {PROGRAM_PAKET.map((paket) => (
                  <tr
                    key={paket.name}
                    className="border-b border-bark-500/10 last:border-b-0"
                  >
                    <th scope="row" className="px-6 py-4 font-display text-base font-bold text-bark-900">
                      {paket.name}
                    </th>
                    <td className="px-6 py-4 text-bark-700">
                      {paket.perWeek}x per minggu, {paket.sessions} sesi
                    </td>
                    <td className="px-6 py-4 font-bold text-terracotta-600">
                      {rupiah(paket.hargaSpesial)}
                    </td>
                    <td className="px-6 py-4 text-bark-800">
                      {rupiah(paket.hargaNormal)}
                    </td>
                    <td className="px-6 py-4 font-bold text-sage-700">
                      {rupiah(paket.palingHemat3Bulan)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="space-y-2 px-6 pb-6 pt-2 text-sm leading-relaxed text-bark-700">
              <p>
                Harga Normal adalah Trial {rupiah(TRIAL_PRICE)} ditambah
                Registration Fee {rupiah(REGISTRATION_FEE)} ditambah Harga
                Spesial bulan pertama. Bulan berikutnya, Bapak/Ibu hanya
                membayar Harga Spesial sesuai program yang dipilih.
              </p>
              <p>
                Paling Hemat 3 Bulan adalah biaya program 3 bulan yang
                dibayar langsung dan sudah termasuk hemat 10 persen, tidak
                berlaku untuk Trial dan Registration Fee.
              </p>
              <p>
                Registration Fee {rupiah(REGISTRATION_FEE)} dibayar satu
                kali, berlaku mulai 1 Desember 2026, mencakup administrasi
                dan berkas perkembangan anak. Trial Class sudah termasuk
                asesmen lisan 15 menit bersama orang tua.
              </p>
              <p className="font-semibold text-bark-800">
                Komitmen 3 bulan wajib untuk kelas awal. Laporan hanya per
                periode, di akhir periode. Sertifikat diberikan setelah anak
                tuntas 6 bulan dan 12 bulan program.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Format kelas */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <SectionHeading
          align="left"
          title="Format Kelas"
          subtitle="Lingkungan tenang, terstruktur, dan arah pendampingan jelas, dengan jumlah peserta terbatas."
        />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FORMAT_KELAS.map((f) => (
            <article
              key={f.title}
              className="reveal rounded-[1.25rem] bg-white p-7 shadow-sm ring-1 ring-bark-500/10"
            >
              <h3 className="font-display text-xl font-bold text-bark-900">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-bark-700">
                {f.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Jadwal layanan */}
      <section className="bg-cream-100 py-14">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            align="left"
            title="Jadwal Layanan"
            subtitle="Setiap sesi berjalan 60 menit. Jadwal dipilih di awal dan dijalani dengan komitmen, karena kehadiran yang teratur membangun rutinitas, dan rutinitas membuat anak merasa aman."
          />
          <div className="mt-8 overflow-x-auto rounded-[1.25rem] bg-white shadow-sm ring-1 ring-bark-500/10">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-bark-500/15 text-xs uppercase tracking-wide text-bark-700">
                  <th scope="col" className="px-6 py-4 font-bold">Program</th>
                  <th scope="col" className="px-6 py-4 font-bold">Hari</th>
                  <th scope="col" className="px-6 py-4 font-bold">Waktu</th>
                </tr>
              </thead>
              <tbody>
                {JADWAL_LAYANAN.map((j) => (
                  <tr
                    key={j.program}
                    className="border-b border-bark-500/10 last:border-b-0"
                  >
                    <th scope="row" className="px-6 py-4 font-semibold text-bark-900">
                      {j.program}
                    </th>
                    <td className="px-6 py-4 text-bark-700">{j.hari}</td>
                    <td className="px-6 py-4 text-bark-700">{j.waktu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-bark-700">
            Anak diminta hadir 15 menit sebelum kelas dimulai agar bertransisi
            dengan tenang, mengenal kembali lingkungan dan pendampingnya, dan
            menenangkan diri sebelum kegiatan dimulai.
          </p>
        </div>
      </section>

      {/* 6. 9 Aspek Perkembangan */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <SectionHeading
          align="left"
          title="9 Aspek Perkembangan"
          subtitle="Pemetaan kebutuhan perkembangan membaca anak secara utuh. Kesembilannya saling terhubung, dan seluruh tanda dibaca sebagai informasi mengenai kebutuhan perkembangan anak, bukan sebagai label."
        />
        <ol className="mt-10 grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {ASPEK_PERKEMBANGAN.map((aspek, i) => (
            <li
              key={aspek.name}
              className="flex gap-4 border-t border-bark-500/20 py-5"
            >
              <span className="font-display text-base font-bold text-terracotta-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-bark-900">
                  {aspek.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-bark-700">
                  {aspek.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 7. ZKC dan SAM */}
      <section className="bg-bark-900 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            dark
            align="left"
            title="Dua Jalur Pendampingan, Satu Tujuan Perkembangan"
            subtitle="Ziel Kids Club mendampingi perkembangan anak secara individual dalam 9 Aspek Perkembangan, berpijak pada filosofi dan prinsip Montessori. Sekolah Alam Montessori (SAM) adalah jalur pendidikan Montessori autentik untuk tahap berikutnya. Keduanya saling melengkapi, dan pilihan awal mengikuti kebutuhan dan kesiapan anak saat ini."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            <article className="reveal rounded-[1.25rem] bg-bark-800 p-7 ring-1 ring-cream-50/10 md:p-8">
              <h3 className="font-display text-xl font-bold text-cream-50">
                Ziel Kids Club
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-200">
                Pendampingan terstruktur khas Ziel Kids Club berbasis play
                based learning, gerak, dan pengalaman nyata yang menguatkan
                pemrosesan sensori dan regulasi diri anak, dirancang
                individual bagi setiap anak dari hasil pemetaan kebutuhan
                perkembangannya. Yang dibangun adalah sembilan aspek
                perkembangan anak, dari motorik dan sensori sampai executive
                function dan kesiapan sekolah.
              </p>
            </article>
            <article className="reveal rounded-[1.25rem] bg-bark-800 p-7 ring-1 ring-cream-50/10 md:p-8">
              <h3 className="font-display text-xl font-bold text-cream-50">
                Sekolah Alam Montessori (SAM)
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-200">
                Montessori autentik dengan aparatus asli, work cycle, dan
                lingkungan yang disiapkan. Yang dibangun adalah lima area
                Montessori, yaitu Practical Life, Sensorial, Language,
                Mathematics, dan Culture, didukung alam, gerak, dan kehidupan
                Islami sehari-hari.
              </p>
            </article>
          </div>
          <p className="mt-8 max-w-[72ch] text-sm leading-relaxed text-cream-200">
            Bila kesiapan perkembangan anak belum mendukung untuk mengikuti
            SAM, anak memulai di ZKC untuk menguatkan kesiapannya, lalu
            diarahkan ke SAM bila kesiapan sudah mendukung. Anak yang
            melanjutkan dari ZKC ke SAM mendapatkan Discovery Class tanpa
            biaya. Ini rekomendasi pendampingan, bukan kegagalan, dan Trial
            serta Discovery bukan tes kelulusan. Keputusan akhir ada pada
            orang tua.
          </p>
        </div>
      </section>

      <JsonLd data={programSchema} />
      <JsonLd data={faqSchema} />

      {/* 8. FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-14">
        <SectionHeading
          align="left"
          title="Informasi bagi Orang Tua"
          subtitle="Jawaban atas pertanyaan yang sering disampaikan orang tua mengenai program dan pendampingan anak di Ziel Kids Club."
        />
        <div className="mt-8 space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-[1.25rem] bg-white p-5 shadow-sm ring-1 ring-bark-500/10"
            >
              <summary className="cursor-pointer font-bold text-bark-900 marker:text-terracotta-600">
                {f.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-bark-700">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 9. CTA penutup */}
      <section className="mx-auto max-w-4xl px-5 py-16 text-center">
        <SectionHeading
          title="Mulai dari Trial Class, Bapak/Ibu"
          subtitle={`Konsultasikan kebutuhan perkembangan anak terlebih dahulu, lalu ikuti Trial Class ${rupiah(TRIAL_PRICE)}. Bapak/Ibu menerima hasil pemetaan awal dan rekomendasi program sebelum memutuskan registrasi.`}
        />
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaButton
            href={waLink(
              "Halo admin Ziel Kids Club, saya ingin konsultasi dan mengamankan jadwal Trial Class untuk anak saya."
            )}
            external
          >
            Amankan Jadwal Trial Class
          </CtaButton>
          <CtaButton href="/jadwal" variant="outline">
            Lihat Jadwal dan Cara Daftar
          </CtaButton>
        </div>
        <p className="mt-6 text-sm text-bark-700">
          WhatsApp Admin {SITE.waDisplay} · {SITE.address}
        </p>
      </section>
    </div>
  );
}
