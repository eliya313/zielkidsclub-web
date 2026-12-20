import type { Metadata } from "next";
import { SectionHeading, CtaButton, Badge } from "@/components/ui";
import {
  SITE,
  waLink,
  rupiah,
  PROGRAM_PAKET,
  TRIAL_PRICE,
  REGISTRATION_FEE,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Harga Kelas Stimulasi Anak",
  description:
    "Harga kelas stimulasi anak di Malang mulai Rp400.000 per bulan. Paling Hemat 3 Bulan hemat 10 persen, Trial Class Rp110.000 termasuk asesmen lisan 15 menit.",
  alternates: { canonical: "/promo" },
};

export default function HalamanPromo() {
  return (
    <div className="bg-cream-50">
      <section className="px-5 pb-10 pt-12 md:pt-16">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            title="Harga Spesial dan Paling Hemat"
            subtitle="Biaya program Ziel Kids Club transparan. Bapak/Ibu membayar Harga Spesial setiap bulan, dan ada pilihan Paling Hemat 3 Bulan untuk komitmen kelas awal."
          />
        </div>
      </section>

      <section className="px-5 pb-12" aria-label="Penjelasan harga">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
          <article className="reveal rounded-[1.25rem] bg-white p-7 shadow-sm ring-1 ring-bark-500/10">
            <Badge>Harga Spesial</Badge>
            <h2 className="mt-4 font-display text-xl font-bold text-bark-900">
              Mulai {rupiah(400_000)} per bulan
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-bark-700">
              Harga Spesial adalah biaya program per bulan sesuai paket yang
              dipilih, dari Foundation sampai Signature. Nilai per sesinya
              mulai Rp75.000. Bulan berikutnya setelah bulan pertama,
              Bapak/Ibu hanya membayar Harga Spesial ini.
            </p>
          </article>
          <article className="reveal rounded-[1.25rem] bg-sage-600 p-7 text-white shadow-sm">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-cream-50">
              Paling Hemat 3 Bulan
            </span>
            <h2 className="mt-4 font-display text-xl font-bold">
              Hemat 10 persen
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-sage-100">
              Biaya program 3 bulan yang dibayar langsung sudah termasuk
              hemat 10 persen. Pilihan ini selaras dengan komitmen 3 bulan
              wajib untuk kelas awal, dan tidak berlaku untuk Trial serta
              Registration Fee.
            </p>
          </article>
          <article className="reveal rounded-[1.25rem] bg-white p-7 shadow-sm ring-1 ring-bark-500/10">
            <Badge>Mulai dari Trial</Badge>
            <h2 className="mt-4 font-display text-xl font-bold text-bark-900">
              Trial Class {rupiah(TRIAL_PRICE)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-bark-700">
              Trial Class 60 menit setiap hari Sabtu sudah termasuk asesmen
              lisan 15 menit bersama orang tua, bukan biaya tambahan.
              Registration Fee {rupiah(REGISTRATION_FEE)} dibayar satu kali
              mulai 1 Desember 2026, mencakup administrasi dan berkas
              perkembangan anak.
            </p>
          </article>
        </div>
      </section>

      <section className="px-5 pb-12" aria-label="Ringkasan biaya">
        <div className="mx-auto max-w-5xl overflow-x-auto rounded-[1.25rem] bg-white shadow-sm ring-1 ring-bark-500/10">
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
                    {paket.badge && (
                      <span className="ml-2 align-middle">
                        <Badge>{paket.badge}</Badge>
                      </span>
                    )}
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
          <p className="px-6 pb-6 pt-2 text-sm leading-relaxed text-bark-700">
            Harga Normal adalah Trial {rupiah(TRIAL_PRICE)} ditambah
            Registration Fee {rupiah(REGISTRATION_FEE)} ditambah Harga
            Spesial bulan pertama.
          </p>
        </div>
      </section>

      <section className="px-5 pb-16 md:pb-20" aria-label="Pendaftaran kelas">
        <div className="mx-auto max-w-5xl rounded-3xl bg-sage-800 px-6 py-10 md:py-12">
          <SectionHeading
            title="Mulai dari Trial Class"
            subtitle="Konsultasi awal melalui WhatsApp, ikuti Trial Class, terima hasil pemetaan dan rekomendasi pendampingan, lalu registrasi bila sesuai."
            dark
          />
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaButton
              href={waLink(
                "Halo admin Ziel Kids Club, saya ingin konsultasi awal dan mengamankan jadwal Trial Class untuk anak saya."
              )}
              external
            >
              Konsultasi via WhatsApp
            </CtaButton>
            <CtaButton href="/jadwal" variant="outline">
              Lihat Jadwal dan Cara Daftar
            </CtaButton>
          </div>
          <p className="mt-4 text-center text-xs text-cream-200">
            WhatsApp Admin {SITE.waDisplay} · Ketentuan lengkap ada di halaman
            Syarat dan Ketentuan.
          </p>
        </div>
      </section>
    </div>
  );
}
