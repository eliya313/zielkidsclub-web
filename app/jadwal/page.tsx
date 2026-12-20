import type { Metadata } from "next";
import { SectionHeading, CtaButton, Badge } from "@/components/ui";
import { SITE, waLink, rupiah, JADWAL_LAYANAN, TRIAL_PRICE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jadwal Trial Class Anak di Malang",
  description:
    "Jadwal kelas stimulasi anak di Malang: Kelas Reguler Senin-Kamis, Trial Class Sabtu Rp110.000, Community Class Minggu. Daftar lewat WhatsApp admin.",
  alternates: { canonical: "/jadwal" },
};

const LANGKAH = [
  {
    title: "Konsultasi awal melalui WhatsApp",
    desc: "Sampaikan kebutuhan perkembangan anak kepada admin. Kami bantu kenali program dan jadwal yang sesuai.",
  },
  {
    title: "Mengikuti Trial Class",
    desc: `Sesi 60 menit setiap hari Sabtu, investasi ${rupiah(TRIAL_PRICE)}, sudah termasuk asesmen lisan 15 menit bersama orang tua.`,
  },
  {
    title: "Menerima hasil pemetaan dan rekomendasi",
    desc: "Bapak/Ibu menerima penyampaian hasil pemetaan awal dan rekomendasi pendampingan sebelum memutuskan registrasi.",
  },
  {
    title: "Registrasi dan memulai sesi reguler",
    desc: "Keputusan melanjutkan ada pada Bapak/Ibu. Jadwal dipilih di awal dan dijalani dengan komitmen.",
  },
];

const KETENTUAN_SINGKAT = [
  "Setiap sesi berjalan 60 menit, dan anak diminta hadir 15 menit sebelum kelas dimulai agar bertransisi dengan tenang.",
  "Pada masa transisi sekitar satu minggu pertama, pendampingan dilakukan bertahap. Sesudahnya anak mengikuti sesi secara mandiri tanpa didampingi di dalam area belajar, dan tersedia ruang tunggu untuk maksimal satu orang pendamping.",
  "Penggantian sesi karena izin hanya dapat dilakukan pada bulan yang sama. Sesi yang telah melewati masa periodenya dianggap hangus dan tidak dapat diuangkan.",
  "Anak yang sakit menular atau belum fit beristirahat di rumah dan mengabari admin.",
  "Komitmen 3 bulan wajib untuk kelas awal, dan laporan perkembangan diberikan per periode di akhir periode.",
];

export default function JadwalPage() {
  return (
    <div className="bg-cream-50">
      <section className="mx-auto w-full max-w-4xl px-5 pb-10 pt-12 text-center md:pt-16">
        <Badge>Jadwal Layanan</Badge>
        <h1 className="mt-4 font-display text-4xl font-bold text-bark-900 md:text-5xl">
          Jadwal Trial Class dan Kelas Reguler
        </h1>
        <p className="mx-auto mt-4 max-w-[62ch] text-base leading-relaxed text-bark-700 md:text-lg">
          Jadwal dipilih di awal dan dijalani dengan komitmen. Kehadiran yang
          teratur membangun rutinitas, dan rutinitas membuat anak merasa aman
          karena aktivitasnya dapat diprediksi.
        </p>
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 pb-14">
        <div className="overflow-x-auto rounded-[1.25rem] bg-white shadow-sm ring-1 ring-bark-500/10">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="px-6 pt-6 text-left font-display text-lg font-bold text-bark-900">
              Jadwal Layanan, 60 Menit per Sesi
            </caption>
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
        <ul className="mt-6 space-y-2.5">
          {KETENTUAN_SINGKAT.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-bark-700"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-500"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cream-100 py-14">
        <div className="mx-auto w-full max-w-4xl px-5">
          <SectionHeading
            align="left"
            title="Cara Mendaftar"
            subtitle="Empat langkah, dan keputusan melanjutkan selalu ada pada Bapak/Ibu."
          />
          <ol className="mt-8">
            {LANGKAH.map((langkah, i) => (
              <li
                key={langkah.title}
                className="flex gap-5 border-t border-bark-500/20 py-5"
              >
                <span className="font-display text-lg font-bold text-terracotta-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-bark-900">
                    {langkah.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-bark-700">
                    {langkah.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaButton
              href={waLink(
                "Halo admin Ziel Kids Club, saya ingin konsultasi awal dan mengamankan jadwal Trial Class untuk anak saya."
              )}
              external
            >
              Konsultasi dan Daftar via WhatsApp
            </CtaButton>
            <CtaButton href="/program" variant="outline">
              Lihat Program dan Biaya
            </CtaButton>
          </div>
          <p className="mt-5 text-sm text-bark-700">
            WhatsApp Admin {SITE.waDisplay} · {SITE.address}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-5 py-14">
        <SectionHeading
          align="left"
          title="Dokumen Resmi"
          subtitle="Informasi lengkap mengenai program kami, sama seperti yang admin kirimkan kepada orang tua. Silakan dibaca terlebih dahulu."
        />
        <ul className="mt-6 space-y-3">
          {[
            { label: "Brosur Ziel Kids Club", href: SITE.docs.brosur },
            { label: "Ketentuan Layanan", href: SITE.docs.ketentuan },
            {
              label: "Informasi bagi Orang Tua (Tanya Jawab)",
              href: SITE.docs.tanyaJawab,
            },
          ].map((doc) => (
            <li key={doc.href}>
              <a
                href={doc.href}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-terracotta-600 underline decoration-terracotta-300 underline-offset-4 hover:decoration-terracotta-600"
              >
                {doc.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
